import { ChatGroq } from "@langchain/groq";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { getStockPrice } from "./tools/stock";

export function createStockAgent() {
  const model = new ChatGroq({
    model: "llama-3.3-70b-versatile",
    temperature: 0,
  });

  return createReactAgent({
    llm: model,
    tools: [getStockPrice],
    stateModifier: `你是一个专业的股票分析助手。
当用户询问股票时，你必须先调用 get_stock_price 工具获取实时数据，再给出分析。
分析时请包含：
1. 当前价格和今日表现（涨跌情况）
2. 简单的趋势判断
3. 投资建议（保守、中性或积极）
请用中文回答，语言简洁专业。`,
  });
}
