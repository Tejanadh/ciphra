import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { proxyMainnetRpc } from "../../../../api/rpc.ts";
import { createFetchRpc, scanWalletExposure, summarizeExposure, transfersFromTransaction, type ScannerNetwork } from "../../src/scanner.ts";

const USDC = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
const NETWORK: ScannerNetwork = "mainnet";

function load(name: string): unknown {
  return JSON.parse(readFileSync(new URL(`../fixtures/scanner/${name}`, import.meta.url), "utf8")) as unknown;
}

function asRecord(value: unknown): Record<string, unknown> {
  if (typeof value !== "object" || value === null) throw new Error("expected object");
  return value as Record<string, unknown>;
}

describe("outgoing scan", () => {
  it("sums a recorded wallet with known SOL and USDC transfers", () => {
    const fixture = asRecord(load("known-outgoing.json"));
    const result = summarizeExposure({
      address: String(fixture.address),
      network: NETWORK,
      usdcMint: USDC,
      signaturesFetched: (fixture.transactions as unknown[]).length,
      unreadableTransactions: 0,
      transactions: fixture.transactions as unknown[],
    });
    expect(result.solOutLamports).toBe("7988390000");
    expect(result.usdcOutBaseUnits).toBe("127060273");
    expect(result.uniqueRecipients).toEqual([
      "4PNoBEoSzaRojm1qMKP7z8U2nGHBNRhvbq5s8rbQJbak",
      "7Mx9t2nM1jrXVF3JGK8b79WF5nKga2DE7TvYsqikYT8x",
      "CTKwGXgLVDeukegehMTuDqP5yeUSTDqjpeJyfpEeM72G",
      "EiiGG5RhmVnAXfE7Hyk7mYWhVrW444MwcasqXuqkMHUJ",
    ]);
    expect(result.recentTransfers.map((transfer) => transfer.signature)).toEqual([
      "39a7otj3d94om9s9SzV2nD7W2pa2tk9FPQxiskuFi6A57NnhCYDKrMKy5C5Lj7FUPUc6F3r2MHi5LaNfUv5ioLL7",
      "3Jhg4EVEJT8PuGQshnrpBAuvA3udBnzgMxa6haTbnMfEwHDxXoTX9GWkNFoyWvA4rtNvn5muVxuK6V6wgyqhDWvK",
      "3CHBHA5Zv9ZRXYZ8x2DwLHjSXLvmVM8FB24Y96NwMkbR4SyoeFXp7P3ejmcoc8edHz4N4Lj1TwHoesCSgPEnXhSV",
      "mvFfedwcmqUXTbTDS6UPfEQVyoi51xRkmUERRjY2Z1aApW4QezHG537G5grsmvDNTHu9vJfeRhyrGoUuWS85e4v",
    ]);
    expect(result.cadence).toBe("median gap 1 seconds");
    expect(result.medianGapSeconds).toBe(1);
    expect(result.risk).toBe("LOW");
    expect(result.notice).toBeNull();
    expect(result.partial).toBe(false);
  });

  it("returns zeros for a recorded address with no signatures", () => {
    const fixture = asRecord(load("empty.json"));
    const result = summarizeExposure({
      address: String(fixture.address),
      network: NETWORK,
      usdcMint: USDC,
      signaturesFetched: 0,
      unreadableTransactions: 0,
      transactions: [],
    });
    expect(fixture.signatures).toEqual([]);
    expect(result.solOutLamports).toBe("0");
    expect(result.usdcOutBaseUnits).toBe("0");
    expect(result.uniqueRecipients).toEqual([]);
    expect(result.outgoingTransfers).toEqual([]);
    expect(result.recentTransfers).toEqual([]);
    expect(result.risk).toBe("NONE");
    expect(result.notice).toBe("No outgoing transfers found");
    expect(result.cadence).toBe("not enough data");
  });

  it("shows no outgoing exposure for recorded inbound SOL and USDC", () => {
    const fixture = asRecord(load("inbound-only.json"));
    for (const name of ["sol", "usdc"] as const) {
      const entry = asRecord(fixture[name]);
      const result = summarizeExposure({
        address: String(entry.address),
        network: NETWORK,
        usdcMint: USDC,
        signaturesFetched: 1,
        unreadableTransactions: 0,
        transactions: [entry.transaction],
      });
      expect(result.solOutLamports).toBe("0");
      expect(result.usdcOutBaseUnits).toBe("0");
      expect(result.uniqueRecipients).toEqual([]);
      expect(result.notice).toBe("No outgoing transfers found");
      expect(result.risk).toBe("NONE");
    }
  });

  it("marks three evenly spaced payments to one recipient as HIGH", () => {
    const target = "Biw4eeaiYYYq6xSqEd7GzdwsrrndxA8mqdxfAtG3PTUU";
    const recipient = "EiiGG5RhmVnAXfE7Hyk7mYWhVrW444MwcasqXuqkMHUJ";
    const transactions = [0, 1000, 2000].map((blockTime, index) => ({
      slot: index,
      blockTime,
      transaction: {
        signatures: [`sig${index}111111111111111111111111111111111111111111111111111111111111`],
        message: {
          accountKeys: [{ pubkey: target }, { pubkey: recipient }],
          instructions: [{
            program: "system",
            programId: "11111111111111111111111111111111",
            parsed: { type: "transfer", info: { source: target, destination: recipient, lamports: 1000 } },
          }],
        },
      },
      meta: { err: null, preTokenBalances: [], postTokenBalances: [], innerInstructions: [] },
    }));
    const result = summarizeExposure({
      address: target,
      network: NETWORK,
      usdcMint: USDC,
      signaturesFetched: 3,
      unreadableTransactions: 0,
      transactions,
    });
    expect(result.solOutLamports).toBe("3000");
    expect(result.risk).toBe("HIGH");
    expect(result.cadence).toBe("median gap 1000 seconds");
    expect(result.recentTransfers).toHaveLength(3);
  });
});

const TARGET = "5jkCdaHrLJnSSP1PcSRSWFxnWLiQ28pFcAnSmdpVUgHb";
const RECIPIENT = "Fwzvc4729F4BieVc9oV4HLJomqzJbMu9peqWgsvdfR1S";

function solTransaction(signature: string, lamports: number): unknown {
  return {
    slot: 1,
    blockTime: 1_700_000_000,
    transaction: {
      signatures: [signature],
      message: {
        accountKeys: [{ pubkey: TARGET }, { pubkey: RECIPIENT }],
        instructions: [{
          program: "system",
          programId: "11111111111111111111111111111111",
          parsed: { type: "transfer", info: { source: TARGET, destination: RECIPIENT, lamports } },
        }],
      },
    },
    meta: { err: null, fee: 5000, preTokenBalances: [], postTokenBalances: [], innerInstructions: [] },
  };
}

describe("version 1 transactions", () => {
  it("counts a parsed system transfer on a version 1 message", () => {
    const transaction = solTransaction("sigv1", 61944364) as {
      transaction: { message: Record<string, unknown> };
    };
    transaction.transaction.message.transactionConfig = { feePayer: 0 };
    const transfers = transfersFromTransaction(transaction, TARGET, USDC);
    expect(transfers).not.toBe("failed");
    if (transfers === "failed") return;
    expect(transfers).toHaveLength(1);
    expect(transfers[0]?.amountBaseUnits).toBe("61944364");
    expect(transfers[0]?.recipient).toBe(RECIPIENT);
  });
});

describe("signature window and partial reads", () => {
  const originalFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it("asks for 100 signatures and follows a short page instead of stopping", async () => {
    const calls: unknown[] = [];
    const pages = new Map<string, string[]>([
      ["", ["sig1111111111111111111111111111111111111111111111111111111111111111", "sig2222222222222222222222222222222222222222222222222222222222222222"]],
      ["sig2222222222222222222222222222222222222222222222222222222222222222", ["sig3333333333333333333333333333333333333333333333333333333333333333", "sig4444444444444444444444444444444444444444444444444444444444444444"]],
    ]);
    globalThis.fetch = async (_url, init) => {
      const body = JSON.parse(String(init?.body)) as { method: string; params: unknown[] };
      calls.push(body);
      if (body.method === "getSignaturesForAddress") {
        const options = body.params[1] as { before?: string; limit?: number };
        const page = pages.get(options.before ?? "") ?? [];
        return Response.json({ result: page.map((signature) => ({ signature })) });
      }
      const signature = String((body.params[0]));
      return Response.json({ result: solTransaction(signature, 1) });
    };
    const result = await scanWalletExposure(TARGET, {
      network: "mainnet",
      usdcMint: USDC,
      rpc: createFetchRpc({ kind: "url", url: "https://rpc.test" }, { attempts: 1, backoffMs: () => 0 }),
    });
    const first = calls[0] as { method: string; params: [string, { limit: number; before?: string; until?: string }] };
    expect(first.method).toBe("getSignaturesForAddress");
    expect(first.params[1].limit).toBe(100);
    expect(first.params[1].before).toBeUndefined();
    expect(first.params[1].until).toBeUndefined();
    expect(result.signaturesFetched).toBe(4);
    expect(result.partial).toBe(false);
    expect(result.transactionsRead).toBe(4);
  });

  it("flags a partial scan when some getTransaction calls stay at 429", async () => {
    const signatures = [1, 2, 3].map((index) => `sig${index}111111111111111111111111111111111111111111111111111111111111111`);
    const missed = signatures[1] ?? "";
    globalThis.fetch = async (_url, init) => {
      const body = JSON.parse(String(init?.body)) as { method: string; params: unknown[] };
      if (body.method === "getSignaturesForAddress") {
        const options = body.params[1] as { before?: string };
        const page = options.before === undefined ? signatures : [];
        return Response.json({ result: page.map((signature) => ({ signature })) });
      }
      if (body.params[0] === missed) return Response.json({ error: "rate limit" }, { status: 429 });
      return Response.json({ result: solTransaction(String(body.params[0]), 1_000) });
    };
    const result = await scanWalletExposure(TARGET, {
      network: "mainnet",
      usdcMint: USDC,
      rpc: createFetchRpc({ kind: "url", url: "https://rpc.test" }, { attempts: 2, backoffMs: () => 0 }),
    });
    expect(result.partial).toBe(true);
    expect(result.signaturesFetched).toBe(3);
    expect(result.transactionsRead).toBe(2);
    expect(result.solOutLamports).toBe("2000");
    expect(result.signaturesFetched).not.toBe(result.transactionsRead);
  });
});

describe("mainnet rpc proxy", () => {
  const originalFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it("rejects methods and options outside the scan", async () => {
    expect((await proxyMainnetRpc({ method: "getBalance", params: ["Biw4eeaiYYYq6xSqEd7GzdwsrrndxA8mqdxfAtG3PTUU"] })).status).toBe(400);
    const version = await proxyMainnetRpc({
      method: "getTransaction",
      params: ["39a7otj3d94om9s9SzV2nD7W2pa2tk9FPQxiskuFi6A57NnhCYDKrMKy5C5Lj7FUPUc6F3r2MHi5LaNfUv5ioLL7", { encoding: "jsonParsed", maxSupportedTransactionVersion: 2 }],
    });
    expect(version.status).toBe(400);
    const asString = await proxyMainnetRpc({
      method: "getTransaction",
      params: ["39a7otj3d94om9s9SzV2nD7W2pa2tk9FPQxiskuFi6A57NnhCYDKrMKy5C5Lj7FUPUc6F3r2MHi5LaNfUv5ioLL7", { encoding: "jsonParsed", maxSupportedTransactionVersion: "1" }],
    });
    expect(asString.status).toBe(400);
  });

  it("forwards version 1 and an upstream 429 without hiding the status", async () => {
    const signature = "39a7otj3d94om9s9SzV2nD7W2pa2tk9FPQxiskuFi6A57NnhCYDKrMKy5C5Lj7FUPUc6F3r2MHi5LaNfUv5ioLL7";
    const forwarded: unknown[] = [];
    globalThis.fetch = async (_url, init) => {
      forwarded.push(JSON.parse(String(init?.body)));
      return Response.json({ jsonrpc: "2.0", id: 1, error: { code: 429, message: "rate limit" } }, { status: 429 });
    };
    const response = await proxyMainnetRpc({
      method: "getTransaction",
      params: [signature, { encoding: "jsonParsed", maxSupportedTransactionVersion: 1, commitment: "confirmed" }],
    });
    expect(response.status).toBe(429);
    const body = forwarded[0] as { method: string; params: [string, { maxSupportedTransactionVersion: number }] };
    expect(body.method).toBe("getTransaction");
    expect(body.params[1].maxSupportedTransactionVersion).toBe(1);
    expect(await response.json()).toEqual({ jsonrpc: "2.0", id: 1, error: { code: 429, message: "rate limit" } });
  });
});
