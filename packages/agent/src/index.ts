import "dotenv/config";
import { createStockAgent } from "./agent";

export async function main(): Promise<void> {
  const agent = createStockAgent();

  const queries = [
    "帮我分析一下比亚迪的股票",
    "特斯拉现在值得买入吗？",
  ];

  for (const query of queries) {
    console.log(`\n${"=".repeat(50)}`);
    console.log(`用户：${query}`);
    console.log("=".repeat(50));

    const result = await agent.invoke({
      messages: [{ role: "user", content: query }],
    });

    const lastMessage = result.messages[result.messages.length - 1];
    console.log(`\n助手：${lastMessage.content}`);
  }
}

if (require.main === module) {
  main().catch(console.error);
}
