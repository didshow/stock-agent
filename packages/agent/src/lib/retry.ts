import { logger } from "./logger";

export async function withRetry<T>(
  fn: () => Promise<T>,
  options: { maxAttempts?: number; baseDelayMs?: number; label?: string } = {}
): Promise<T> {
  const { maxAttempts = 3, baseDelayMs = 1000, label = "operation" } = options;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);

      if (attempt === maxAttempts) {
        logger.error(`${label} failed after ${maxAttempts} attempts`, { message });
        throw err;
      }

      const delayMs = baseDelayMs * 2 ** (attempt - 1);
      logger.warn(`${label} attempt ${attempt} failed, retrying in ${delayMs}ms`, { message });
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }

  throw new Error("unreachable");
}
