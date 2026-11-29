/// <reference lib="webworker" />

/**
 * Compiles the Poseidon hasher off the page thread.
 * The page instantiates the module so the SDK can keep hashing synchronously.
 */
self.onmessage = (event: MessageEvent<string>) => {
  const url = event.data;
  void WebAssembly.compileStreaming(fetch(url)).then(
    (module) => {
      self.postMessage(module);
    },
    (error: unknown) => {
      const message = error instanceof Error ? error.message : String(error);
      self.postMessage({ error: message });
    },
  );
};
