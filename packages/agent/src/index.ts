import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

import readline from "readline";
import { createStockAgent } from "./agent";
import { t } from "./i18n";

export async function main(): Promise<void> {
  const agent = createStockAgent();

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log(`\n${t.startup}\n`);

  const ask = (): void => {
    rl.question(`${t.promptLabel}：`, async (input) => {
      const query = input.trim();

      if (!query) {
        ask();
        return;
      }

      if (query === "exit") {
        console.log(t.exit);
        rl.close();
        return;
      }

      try {
        const result = await agent.invoke({
          messages: [{ role: "user", content: query }],
        });
        const lastMessage = result.messages[result.messages.length - 1];
        console.log(`\n${t.assistantLabel}：${lastMessage.content}\n`);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.error(`错误：${message}\n`);
      }

      ask();
    });
  };

  ask();
}

if (require.main === module) {
  main().catch(console.error);
}
