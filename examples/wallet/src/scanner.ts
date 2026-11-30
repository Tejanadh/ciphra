import { isAddress } from "@solana/kit";

export const SCAN_SIGNATURE_LIMIT = 100;
export const TX_BATCH_SIZE = 2;
export const PUBLIC_DEVNET_RPC = "https://api.devnet.solana.com";
export const MAINNET_USDC_MINT = "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v";
export const DEVNET_USDC_MINT = "4zMMC9srt5Ri5X14GAgXhaHii3GnPAEERYPJgZJDncDU";

const SYSTEM_PROGRAM = "11111111111111111111111111111111";
const TOKEN_PROGRAM = "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA";
const TOKEN_2022_PROGRAM = "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";

export type ScannerNetwork = "devnet" | "mainnet";
export type ScanAsset = "SOL" | "USDC";
export type ScanRisk = "NONE" | "LOW" | "HIGH";

export interface ScanTransfer {
  signature: string;
  slot: number;
  blockTime: number | null;
  asset: ScanAsset;
  amountBaseUnits: string;
  recipient: string | null;
}

export interface ExposureScanResult {
  address: string;
  network: ScannerNetwork;
  usdcMint: string;
  signaturesFetched: number;
  transactionsRead: number;
  failedTransactions: number;
  unreadableTransactions: number;
  /** True unless every fetched signature returned a transaction body. */
  partial: boolean;
  solOutLamports: string;
  usdcOutBaseUnits: string;
  uniqueRecipients: string[];
  outgoingTransfers: ScanTransfer[];
  recentTransfers: ScanTransfer[];
  cadence: string;
  medianGapSeconds: number | null;
  risk: ScanRisk;
  notice: string | null;
}

export interface RpcCaller {
  getSignatures(address: string, limit: number): Promise<unknown>;
  getTransaction(signature: string): Promise<unknown>;
}

interface RpcEnvelope {
  result?: unknown;
  error?: { message?: string } | string;
}

const TX_OPTIONS = {
  encoding: "jsonParsed",
  // Ceiling, not a filter. Legacy and version 0 still return. Version 1
  // transactions (live on mainnet) answer -32015 when this is 0.
  maxSupportedTransactionVersion: 1,
  commitment: "confirmed",
} as const;

export function formatBaseUnits(amount: string, decimals: number): string {
  const value = BigInt(amount);
  const negative = value < 0n;
  const absolute = negative ? -value : value;
  const scale = 10n ** BigInt(decimals);
  const whole = absolute / scale;
  const fraction = (absolute % scale).toString().padStart(decimals, "0").replace(/0+$/, "");
  const text = fraction.length === 0 ? whole.toString() : `${whole.toString()}.${fraction}`;
  return negative ? `-${text}` : text;
}

export function formatBlockTime(blockTime: number | null): string {
  if (blockTime === null) return "unknown time";
  return new Date(blockTime * 1000).toISOString().replace(".000Z", "Z");
}

export function solscanTxUrl(signature: string, network: ScannerNetwork): string {
  const base = `https://solscan.io/tx/${signature}`;
  return network === "devnet" ? `${base}?cluster=devnet` : base;
}

export function solscanAccountUrl(address: string, network: ScannerNetwork): string {
  const base = `https://solscan.io/account/${address}`;
  return network === "devnet" ? `${base}?cluster=devnet` : base;
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function toBig(value: unknown): bigint | null {
  if (typeof value === "bigint") return value;
  if (typeof value === "number" && Number.isSafeInteger(value)) return BigInt(value);
  if (typeof value === "string" && /^-?\d+$/.test(value)) return BigInt(value);
  return null;
}

function median(values: number[]): number {
  const sorted = [...values].sort((left, right) => left - right);
  const mid = Math.floor(sorted.length / 2);
  const upper = sorted[mid];
  if (upper === undefined) return 0;
  if (sorted.length % 2 === 1) return upper;
  const lower = sorted[mid - 1];
  return lower === undefined ? upper : (lower + upper) / 2;
}

function formatMedian(seconds: number): string {
  const rounded = Math.round(seconds * 1000) / 1000;
  return `median gap ${rounded} seconds`;
}

function accountPubkey(keys: unknown[], index: number): string | null {
  const key = keys[index];
  if (typeof key === "string") return key;
  const record = asRecord(key);
  return record !== null && typeof record.pubkey === "string" ? record.pubkey : null;
}

interface TokenOwner {
  mint: string | null;
  owner: string | null;
}

function tokenOwners(tx: Record<string, unknown>): Map<number, TokenOwner> {
  const meta = asRecord(tx.meta);
  const owners = new Map<number, TokenOwner>();
  const lists = [meta?.postTokenBalances, meta?.preTokenBalances];
  // Pre balances are applied second so they win when both exist.
  for (const list of lists) {
    if (!Array.isArray(list)) continue;
    for (const entry of list) {
      const row = asRecord(entry);
      if (row === null || typeof row.accountIndex !== "number") continue;
      const mint = typeof row.mint === "string" ? row.mint : null;
      const owner = typeof row.owner === "string" ? row.owner : null;
      owners.set(row.accountIndex, { mint, owner });
    }
  }
  return owners;
}

function ownerOf(keys: unknown[], owners: Map<number, TokenOwner>, pubkey: string): TokenOwner {
  for (let index = 0; index < keys.length; index += 1) {
    if (accountPubkey(keys, index) !== pubkey) continue;
    return owners.get(index) ?? { mint: null, owner: null };
  }
  return { mint: null, owner: null };
}

function instructionLists(tx: Record<string, unknown>): unknown[][] {
  const lists: unknown[][] = [];
  const message = asRecord(asRecord(tx.transaction)?.message);
  if (Array.isArray(message?.instructions)) lists.push(message.instructions);
  const meta = asRecord(tx.meta);
  if (Array.isArray(meta?.innerInstructions)) {
    for (const inner of meta.innerInstructions) {
      const instructions = asRecord(inner)?.instructions;
      if (Array.isArray(instructions)) lists.push(instructions);
    }
  }
  return lists;
}

function pushTransfer(
  transfers: ScanTransfer[],
  tx: Record<string, unknown>,
  asset: ScanAsset,
  amount: bigint,
  recipient: string | null,
): void {
  const signatures = asRecord(tx.transaction)?.signatures;
  const signature = Array.isArray(signatures) && typeof signatures[0] === "string" ? signatures[0] : "";
  if (signature === "" || amount <= 0n) return;
  transfers.push({
    signature,
    slot: typeof tx.slot === "number" ? tx.slot : 0,
    blockTime: typeof tx.blockTime === "number" ? tx.blockTime : null,
    asset,
    amountBaseUnits: amount.toString(),
    recipient,
  });
}

/** Outgoing SOL system transfers and USDC transfers whose source token account is owned by the target. */
export function transfersFromTransaction(transaction: unknown, target: string, usdcMint: string): ScanTransfer[] | "failed" {
  const tx = asRecord(transaction);
  if (tx === null) return [];
  const meta = asRecord(tx.meta);
  if (meta?.err != null) return "failed";
  const message = asRecord(asRecord(tx.transaction)?.message);
  const keys = Array.isArray(message?.accountKeys) ? message.accountKeys : [];
  const owners = tokenOwners(tx);
  const transfers: ScanTransfer[] = [];
  for (const list of instructionLists(tx)) {
    for (const instruction of list) {
      const ix = asRecord(instruction);
      const parsed = asRecord(ix?.parsed);
      const info = asRecord(parsed?.info);
      if (ix === null || parsed === null || info === null || typeof parsed.type !== "string") continue;
      const isSystem = ix.program === "system" || ix.programId === SYSTEM_PROGRAM;
      if (isSystem && parsed.type === "transfer" && info.source === target && typeof info.destination === "string" && info.destination !== target) {
        const lamports = toBig(info.lamports);
        if (lamports !== null) pushTransfer(transfers, tx, "SOL", lamports, info.destination);
        continue;
      }
      const isToken = ix.program === "spl-token" || ix.programId === TOKEN_PROGRAM || ix.programId === TOKEN_2022_PROGRAM;
      if (!isToken || (parsed.type !== "transfer" && parsed.type !== "transferChecked")) continue;
      if (typeof info.source !== "string") continue;
      const source = ownerOf(keys, owners, info.source);
      if (source.owner !== target) continue;
      const mint = typeof info.mint === "string" ? info.mint : source.mint;
      if (mint !== usdcMint) continue;
      const tokenAmount = asRecord(info.tokenAmount);
      const amount = toBig(info.amount ?? tokenAmount?.amount);
      if (amount === null) continue;
      const destination = typeof info.destination === "string" ? ownerOf(keys, owners, info.destination).owner : null;
      if (destination === target) continue;
      pushTransfer(transfers, tx, "USDC", amount, destination);
    }
  }
  return transfers;
}

function isRegularCadence(times: number[]): boolean {
  if (times.length < 3) return false;
  const sorted = [...times].sort((left, right) => left - right);
  const gaps: number[] = [];
  for (let index = 1; index < sorted.length; index += 1) {
    const current = sorted[index];
    const previous = sorted[index - 1];
    if (current === undefined || previous === undefined) return false;
    gaps.push(current - previous);
  }
  const gapMedian = median(gaps);
  if (gapMedian <= 0) return false;
  return gaps.every((gap) => gap >= gapMedian * 0.5 && gap <= gapMedian * 1.5);
}

export function summarizeExposure(input: {
  address: string;
  network: ScannerNetwork;
  usdcMint: string;
  signaturesFetched: number;
  unreadableTransactions: number;
  transactions: unknown[];
}): ExposureScanResult {
  const transfers: ScanTransfer[] = [];
  let failedTransactions = 0;
  for (const transaction of input.transactions) {
    const parsed = transfersFromTransaction(transaction, input.address, input.usdcMint);
    if (parsed === "failed") {
      failedTransactions += 1;
      continue;
    }
    transfers.push(...parsed);
  }
  let solOut = 0n;
  let usdcOut = 0n;
  const recipients = new Set<string>();
  const timesByRecipient = new Map<string, Array<number | null>>();
  for (const transfer of transfers) {
    if (transfer.asset === "SOL") solOut += BigInt(transfer.amountBaseUnits);
    else usdcOut += BigInt(transfer.amountBaseUnits);
    if (transfer.recipient === null) continue;
    recipients.add(transfer.recipient);
    const times = timesByRecipient.get(transfer.recipient) ?? [];
    times.push(transfer.blockTime);
    timesByRecipient.set(transfer.recipient, times);
  }
  const dated = transfers.flatMap((transfer) => (transfer.blockTime === null ? [] : [transfer.blockTime])).sort((left, right) => left - right);
  const gaps: number[] = [];
  for (let index = 1; index < dated.length; index += 1) {
    const current = dated[index];
    const previous = dated[index - 1];
    if (current !== undefined && previous !== undefined) gaps.push(current - previous);
  }
  const medianGapSeconds = gaps.length === 0 ? null : median(gaps);
  let risk: ScanRisk = transfers.length === 0 ? "NONE" : "LOW";
  if (risk === "LOW") {
    for (const times of timesByRecipient.values()) {
      if (times.length >= 3 && times.every((time): time is number => time !== null) && isRegularCadence(times)) {
        risk = "HIGH";
        break;
      }
    }
  }
  const outgoingTransfers = [...transfers].sort((left, right) => {
    const leftTime = left.blockTime ?? -1;
    const rightTime = right.blockTime ?? -1;
    if (leftTime !== rightTime) return rightTime - leftTime;
    if (left.slot !== right.slot) return right.slot - left.slot;
    if (left.signature === right.signature) return 0;
    return left.signature < right.signature ? 1 : -1;
  });
  const recentTransfers = outgoingTransfers.slice(0, 5);
  return {
    address: input.address,
    network: input.network,
    usdcMint: input.usdcMint,
    signaturesFetched: input.signaturesFetched,
    transactionsRead: input.transactions.length,
    failedTransactions,
    unreadableTransactions: input.unreadableTransactions,
    partial: input.unreadableTransactions > 0,
    solOutLamports: solOut.toString(),
    usdcOutBaseUnits: usdcOut.toString(),
    uniqueRecipients: [...recipients].sort(),
    outgoingTransfers,
    recentTransfers,
    cadence: medianGapSeconds === null ? "not enough data" : formatMedian(medianGapSeconds),
    medianGapSeconds,
    risk,
    notice: transfers.length === 0 ? "No outgoing transfers found" : null,
  };
}

export interface FetchRpcOptions {
  attempts?: number;
  backoffMs?: (attempt: number) => number;
}

const DEFAULT_RPC_ATTEMPTS = 6;

function defaultBackoffMs(attempt: number): number {
  return 500 * (2 ** attempt);
}

function envelopeError(envelope: RpcEnvelope): string | null {
  if (typeof envelope.error === "string") return envelope.error;
  const error = asRecord(envelope.error);
  return error === null ? null : (typeof error.message === "string" ? error.message : "RPC request failed.");
}

function isRateLimited(status: number, envelope: RpcEnvelope | null): boolean {
  if (status === 429 || status === 503 || status === 502) return true;
  const error = asRecord(envelope?.error);
  if (error === null) return false;
  if (error.code === 429 || error.code === -32005 || error.code === -32429) return true;
  return typeof error.message === "string" && /rate limit|too many requests/i.test(error.message);
}

function hasResult(envelope: RpcEnvelope): boolean {
  return Object.prototype.hasOwnProperty.call(envelope, "result");
}

async function postRpc(url: string, body: unknown, options: FetchRpcOptions): Promise<RpcEnvelope> {
  const attempts = options.attempts ?? DEFAULT_RPC_ATTEMPTS;
  const backoffMs = options.backoffMs ?? defaultBackoffMs;
  let lastStatus = 0;
  let lastEnvelope: RpcEnvelope | null = null;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    lastStatus = response.status;
    let payload: unknown;
    try {
      payload = JSON.parse(await response.text()) as unknown;
    } catch {
      if (attempt + 1 < attempts) {
        await new Promise((resolve) => setTimeout(resolve, backoffMs(attempt)));
        continue;
      }
      throw new Error(`RPC returned a non-JSON response (${response.status}).`);
    }
    const record = asRecord(payload);
    if (record === null) throw new Error(`RPC returned an unexpected response (${response.status}).`);
    lastEnvelope = record as RpcEnvelope;
    const missingResult = !hasResult(lastEnvelope) && envelopeError(lastEnvelope) === null;
    if (isRateLimited(response.status, lastEnvelope) || missingResult) {
      if (attempt + 1 < attempts) await new Promise((resolve) => setTimeout(resolve, backoffMs(attempt)));
      continue;
    }
    if (!response.ok) {
      const message = envelopeError(lastEnvelope) ?? `RPC request failed (${response.status}).`;
      throw new Error(message);
    }
    return lastEnvelope;
  }
  if (lastEnvelope !== null && (isRateLimited(lastStatus, lastEnvelope) || !hasResult(lastEnvelope))) return lastEnvelope;
  throw new Error(`RPC request failed (${lastStatus}).`);
}

export function createFetchRpc(
  target: { kind: "url"; url: string } | { kind: "proxy"; url?: string },
  options: FetchRpcOptions = {},
): RpcCaller {
  const endpoint = target.kind === "proxy" ? (target.url ?? "/api/rpc") : target.url;
  const post = (method: string, params: unknown[]) => postRpc(
    endpoint,
    target.kind === "proxy" ? { method, params } : { jsonrpc: "2.0", id: 1, method, params },
    options,
  );
  return {
    async getSignatures(address, limit) {
      const collected: unknown[] = [];
      const seen = new Set<string>();
      let before: string | undefined;
      while (collected.length < limit) {
        const pageLimit = Math.min(SCAN_SIGNATURE_LIMIT, limit - collected.length);
        const config: Record<string, unknown> = { limit: pageLimit, commitment: "confirmed" };
        if (before !== undefined) config.before = before;
        const envelope = await post("getSignaturesForAddress", [address, config]);
        const message = envelopeError(envelope);
        if (message !== null || !Array.isArray(envelope.result)) throw new Error(message ?? "Signature list was not an array.");
        if (envelope.result.length === 0) break;
        let added = 0;
        for (const entry of envelope.result) {
          const signature = asRecord(entry)?.signature;
          if (typeof signature !== "string" || seen.has(signature)) continue;
          seen.add(signature);
          collected.push(entry);
          added += 1;
          if (collected.length >= limit) break;
        }
        const last = asRecord(envelope.result[envelope.result.length - 1]);
        const cursor = typeof last?.signature === "string" ? last.signature : undefined;
        // A short page is the end of history on a full node. A node that caps the
        // page below `limit` still returns the next page when asked with `before`.
        if (cursor === undefined || added === 0 || envelope.result.length >= pageLimit) break;
        const probe = await post("getSignaturesForAddress", [address, { limit: pageLimit, commitment: "confirmed", before: cursor }]);
        const probeMessage = envelopeError(probe);
        if (probeMessage !== null || !Array.isArray(probe.result) || probe.result.length === 0) break;
        before = cursor;
      }
      return collected.slice(0, limit);
    },
    async getTransaction(signature) {
      try {
        const envelope = await post("getTransaction", [signature, TX_OPTIONS]);
        const message = envelopeError(envelope);
        if (message !== null || !hasResult(envelope) || envelope.result == null) {
          return { unreadable: message ?? "Transaction was not returned." };
        }
        return envelope.result;
      } catch (error) {
        return { unreadable: error instanceof Error ? error.message : "Transaction was not returned." };
      }
    },
  };
}

function isUnreadable(value: unknown): value is { unreadable: string } {
  const record = asRecord(value);
  return record !== null && typeof record.unreadable === "string" && Object.keys(record).length === 1;
}

export async function scanWalletExposure(
  targetAddress: string,
  options: { network: ScannerNetwork; usdcMint: string; rpc: RpcCaller },
): Promise<ExposureScanResult> {
  const address = targetAddress.trim();
  if (!isAddress(address)) throw new Error("Invalid Solana address.");
  const signatures = await options.rpc.getSignatures(address, SCAN_SIGNATURE_LIMIT);
  if (!Array.isArray(signatures)) throw new Error("Signature list was not an array.");
  const window = signatures.slice(0, SCAN_SIGNATURE_LIMIT);
  const signatureList = window.flatMap((entry) => {
    const signature = asRecord(entry)?.signature;
    return typeof signature === "string" ? [signature] : [];
  });
  const transactions: unknown[] = [];
  let unreadableTransactions = window.length - signatureList.length;
  for (let offset = 0; offset < signatureList.length; offset += TX_BATCH_SIZE) {
    const batch = signatureList.slice(offset, offset + TX_BATCH_SIZE);
    if (offset > 0) await new Promise((resolve) => setTimeout(resolve, 250));
    const results = await Promise.all(batch.map((signature) => options.rpc.getTransaction(signature)));
    for (const result of results) {
      if (result == null || isUnreadable(result)) unreadableTransactions += 1;
      else transactions.push(result);
    }
  }
  return summarizeExposure({
    address,
    network: options.network,
    usdcMint: options.usdcMint,
    signaturesFetched: window.length,
    unreadableTransactions,
    transactions,
  });
}
