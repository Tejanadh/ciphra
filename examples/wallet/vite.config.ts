import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin, type ViteDevServer } from "vite";
import { proxyMainnetRpc } from "../../api/rpc.js";

const require = createRequire(import.meta.url);

// @lightprotocol/hasher.rs loads these with `new URL("<name>.wasm", import.meta.url)`.
// The files live in the package dist, not beside the bundled module, so Vite leaves
// the URL unchanged and the browser asks for `/assets/<name>.wasm`.
function copyHasherWasm(): Plugin {
  const files = ["light_wasm_hasher_bg.wasm", "hasher_wasm_simd_bg.wasm"];
  return {
    name: "copy-light-hasher-wasm",
    apply: "build",
    generateBundle() {
      const pkgJson = require.resolve("@lightprotocol/hasher.rs/package.json");
      const dist = resolve(dirname(pkgJson), "dist");
      for (const file of files) {
        this.emitFile({
          type: "asset",
          fileName: `assets/${file}`,
          source: readFileSync(resolve(dist, file)),
        });
      }
    },
  };
}

function readRequestBody(req: NodeJS.ReadableStream): Promise<string> {
  return new Promise((resolveBody, reject) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer | string) => chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk));
    req.on("end", () => resolveBody(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

// The browser calls this same-origin path. The mainnet URL stays in the server process.
function mainnetRpcProxy(): Plugin {
  const attach = (middlewares: ViteDevServer["middlewares"]) => {
    middlewares.use(async (req, res, next) => {
      const path = (req.url ?? "").split("?")[0];
      if (path !== "/api/rpc") {
        next();
        return;
      }
      if (req.method !== "POST") {
        res.statusCode = 405;
        res.setHeader("content-type", "application/json");
        res.end(JSON.stringify({ error: "POST only." }));
        return;
      }
      try {
        const raw = await readRequestBody(req);
        const response = await proxyMainnetRpc(raw === "" ? null : JSON.parse(raw) as unknown);
        res.statusCode = response.status;
        res.setHeader("content-type", "application/json");
        res.end(Buffer.from(await response.arrayBuffer()));
      } catch {
        res.statusCode = 400;
        res.setHeader("content-type", "application/json");
        res.end(JSON.stringify({ error: "Expected JSON." }));
      }
    });
  };
  return {
    name: "mainnet-rpc-proxy",
    configureServer(server) { attach(server.middlewares); },
    configurePreviewServer(server) { attach(server.middlewares); },
  };
}

// Threaded proving shares memory between workers, which needs cross-origin isolation.
const isolationHeaders = {
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Embedder-Policy": "require-corp",
};

export default defineConfig(({ mode }) => {
  // Empty prefix loads MAINNET_RPC_URL into this server process only.
  // Vite still exposes just VITE_ names to the browser bundle.
  const fileEnv = loadEnv(mode, process.cwd(), "");
  const mainnetRpc = fileEnv.MAINNET_RPC_URL?.trim() ?? "";
  if (mainnetRpc !== "" && (process.env.MAINNET_RPC_URL?.trim() ?? "") === "") {
    process.env.MAINNET_RPC_URL = mainnetRpc;
  }
  return {
    plugins: [react(), copyHasherWasm(), mainnetRpcProxy()],
    build: { target: "esnext" },
    worker: { format: "es" },
    server: { host: "127.0.0.1", port: 5179, strictPort: true, headers: isolationHeaders },
    preview: { host: "127.0.0.1", port: 5179, strictPort: true, headers: isolationHeaders },
  };
});
