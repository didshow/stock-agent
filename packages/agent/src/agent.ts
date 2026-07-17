import { ChatGroq } from "@langchain/groq";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { MemorySaver } from "@langchain/langgraph";
import { getStockPrice } from "./tools/stock";
import { getFinancials } from "./tools/financials";
import { getNews } from "./tools/news";
import { t } from "./i18n";

export function createStockAgent() {
  const model = new ChatGroq({
    model: "llama-3.3-70b-versatile",
    temperature: 0,
  });

  return createReactAgent({
    llm: model,
    tools: [getStockPrice, getFinancials, getNews],
    stateModifier: t.systemPrompt,
    checkpointSaver: new MemorySaver(),
  });
}
