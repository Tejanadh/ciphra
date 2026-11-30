const PUBLIC_MAINNET_RPC = "https://api.mainnet-beta.solana.com";
const BASE58 = /^[1-9A-HJ-NP-Za-km-z]{32,88}$/;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

/** Server-only. A VITE_ variable must never carry this URL when it contains a key. */
export function mainnetRpcUrl(): string {
  const configured = process.env["MAINNET_RPC_URL"]?.trim() ?? "";
  return configured === "" ? PUBLIC_MAINNET_RPC : configured;
}

function optionRecord(value: unknown): Record<string, unknown> | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function allowedCommitment(value: unknown): boolean {
  return value === undefined || value === "confirmed" || value === "finalized";
}

function validate(method: string, params: unknown): string | null {
  if (!Array.isArray(params)) return "params must be an array.";
  if (method === "getSignaturesForAddress") {
    const address = params[0];
    const options = optionRecord(params[1]);
    if (params.length !== 2 || typeof address !== "string" || !BASE58.test(address) || options === null) {
      return "getSignaturesForAddress expects an address and a limit.";
    }
    const keys = Object.keys(options);
    if (keys.some((key) => key !== "limit" && key !== "commitment" && key !== "before")) return "Unsupported signature options.";
    if (typeof options.limit !== "number" || !Number.isInteger(options.limit) || options.limit < 1 || options.limit > 100) {
      return "limit must be an integer from 1 to 100.";
    }
    if (options.before !== undefined && (typeof options.before !== "string" || !BASE58.test(options.before))) {
      return "before must be a signature.";
    }
    if (!allowedCommitment(options.commitment)) return "Unsupported commitment.";
    return null;
  }
  if (method === "getTransaction") {
    const signature = params[0];
    const options = optionRecord(params[1]);
    if (params.length !== 2 || typeof signature !== "string" || !BASE58.test(signature) || options === null) {
      return "getTransaction expects a signature and jsonParsed options.";
    }
    const keys = Object.keys(options);
    if (keys.some((key) => key !== "encoding" && key !== "maxSupportedTransactionVersion" && key !== "commitment")) {
      return "Unsupported transaction options.";
    }
    if (options.encoding !== "jsonParsed") return "encoding must be jsonParsed.";
    // 1 is a ceiling: the node still returns legacy and version 0. Version 0 alone
    // fails closed on a version 1 transaction with JSON-RPC -32015.
    if (options.maxSupportedTransactionVersion !== 0 && options.maxSupportedTransactionVersion !== 1) {
      return "maxSupportedTransactionVersion must be 0 or 1.";
    }
    if (!allowedCommitment(options.commitment)) return "Unsupported commitment.";
    return null;
  }
  return "Method is not allowed.";
}

export async function proxyMainnetRpc(body: unknown): Promise<Response> {
  const record = optionRecord(body);
  if (record === null || typeof record.method !== "string") return json({ error: "Expected a JSON-RPC method." }, 400);
  const problem = validate(record.method, record.params);
  if (problem !== null) return json({ error: problem }, 400);
  let upstream: Response;
  try {
    upstream = await fetch(mainnetRpcUrl(), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: record.method, params: record.params }),
    });
  } catch {
    return json({ error: "Mainnet RPC request failed." }, 502);
  }
  const text = await upstream.text();
  try {
    JSON.parse(text);
  } catch {
    return json({ error: "Mainnet RPC returned a non-JSON response." }, 502);
  }
  if (!upstream.ok) {
    if (upstream.status === 429 || upstream.status === 503) {
      return new Response(text, {
        status: upstream.status,
        headers: { "content-type": "application/json", "cache-control": "no-store" },
      });
    }
    return json({ error: "Mainnet RPC request failed." }, 502);
  }
  return new Response(text, {
    status: 200,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

export async function GET(): Promise<Response> {
  return json({ error: "POST only." }, 405);
}

export async function POST(request: Request): Promise<Response> {
  try {
    return await proxyMainnetRpc(await request.json() as unknown);
  } catch {
    return json({ error: "Expected JSON." }, 400);
  }
}
