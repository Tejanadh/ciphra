import assert from "node:assert/strict";
import { test } from "node:test";
import {
  address,
  compileTransaction,
  createNoopSigner,
  createTransactionMessage,
  getTransactionEncoder,
  pipe,
  setTransactionMessageFeePayerSigner,
  setTransactionMessageLifetimeUsingBlockhash,
  type Blockhash,
} from "@solana/kit";
import { connectBrowserWallet, disconnectBrowserWallet } from "../src/burner.ts";

const PUBKEY = "CochByMjwdvZTWVPK4GqV3po66TmnjLvBxsC3wexTHQ1";

function kitTransaction() {
  const signer = createNoopSigner(address(PUBKEY));
  const msg = pipe(
    createTransactionMessage({ version: 0 }),
    (tx) => setTransactionMessageFeePayerSigner(signer, tx),
    (tx) => setTransactionMessageLifetimeUsingBlockhash({ blockhash: "11111111111111111111111111111111" as Blockhash, lastValidBlockHeight: 1n }, tx),
  );
  return compileTransaction(msg);
}

test("partialSigner calls signTransaction and returns the signature dictionary", async () => {
  const signature = new Uint8Array(64);
  signature[0] = 9;
  let signMessageCalls = 0;
  let signTransactionCalls = 0;
  let sawSignMessageDuringTransactions = false;
  let received: { version?: unknown; serialize: (config?: { requireAllSignatures?: boolean; verifySignatures?: boolean }) => Uint8Array } | undefined;
  const previous = Object.getOwnPropertyDescriptor(globalThis, "window");
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      phantom: {
        solana: {
          isPhantom: true,
          connect: async () => ({ publicKey: { toString: () => PUBKEY } }),
          signMessage: async () => {
            signMessageCalls += 1;
            if (signTransactionCalls > 0) sawSignMessageDuringTransactions = true;
            const seed = new Uint8Array(64);
            seed[0] = 1;
            return { signature: seed };
          },
          signTransaction: async (transaction: { serialize: () => Uint8Array }) => {
            signTransactionCalls += 1;
            received = transaction;
            return {
              signatures: [signature],
              message: { staticAccountKeys: [{ toBase58: () => PUBKEY, toString: () => PUBKEY }] },
            };
          },
          disconnect: () => undefined,
        },
      },
    },
  });
  try {
    const connected = await connectBrowserWallet("phantom", "devnet");
    const messagesBefore = signMessageCalls;
    assert.equal(messagesBefore, 1);
    const tx = kitTransaction();
    const dictionaries = await connected.unlock.signer.signTransactions([tx as never]);
    assert.equal(signTransactionCalls, 1);
    assert.equal(signMessageCalls, messagesBefore);
    assert.equal(sawSignMessageDuringTransactions, false);
    assert.deepEqual(dictionaries, [{ [address(PUBKEY)]: signature }]);
    assert.ok(received);
    assert.equal(received.version, 0);
    assert.deepEqual(
      received.serialize({ requireAllSignatures: false, verifySignatures: false }),
      new Uint8Array(getTransactionEncoder().encode(tx as never)),
    );
  } finally {
    disconnectBrowserWallet("devnet");
    if (previous) Object.defineProperty(globalThis, "window", previous);
    else Reflect.deleteProperty(globalThis, "window");
  }
});
