import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

import readline from "readline";
import { createStockAgent } from "./agent";
import { t } from "./i18n";
import { logger } from "./lib/logger";

export async function main(): Promise<void> {
  const agent = createStockAgent();
  const threadId = `session-${Date.now()}`;

  logger.info("agent started", { threadId });

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log(`\n${t.startup}\n`);

  const ask = (): void => {
    try {
      rl.question(`${t.promptLabel}：`, async (input) => {
      const query = input.trim();

      if (!query) {
        ask();
        return;
      }

      if (query === "exit") {
        logger.info("agent stopped", { threadId });
        console.log(t.exit);
        rl.close();
        return;
      }

      try {
        logger.debug("user query", { threadId, query });
        const result = await agent.invoke(
          { messages: [{ role: "user", content: query }] },
          { configurable: { thread_id: threadId } }
        );
        const lastMessage = result.messages[result.messages.length - 1];
        console.log(`\n${t.assistantLabel}：${lastMessage.content}\n`);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        logger.error("agent invoke failed", { threadId, message });
        console.error(`错误：${message}\n`);
      }

      ask();
    });
    } catch (err: unknown) {
      if ((err as NodeJS.ErrnoException).code !== "ERR_USE_AFTER_CLOSE") throw err;
    }
  };

  ask();
}

if (require.main === module) {
  main().catch(console.error);
}
