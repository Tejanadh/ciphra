/**
 * Pool size for the prover worker.
 * Phones stay at 2 threads. Every other device uses the reported core count,
 * and never more than 4, so a weak laptop does not start a large Rayon pool.
 */
const MOBILE_USER_AGENT = /Android|iPhone|iPad|iPod|Mobile/i;

export function automaticProvingThreads(
  reported: number | undefined = globalThis.navigator?.hardwareConcurrency,
  userAgent: string | undefined = globalThis.navigator?.userAgent,
): number {
  if (userAgent !== undefined && MOBILE_USER_AGENT.test(userAgent)) return 2;
  const cores =
    reported === undefined || !Number.isFinite(reported) || reported < 1 ? 2 : Math.floor(reported);
  return Math.min(cores, 4);
}
