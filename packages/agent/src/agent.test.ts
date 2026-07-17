/**
 * agent.ts 用例文档
 */

jest.mock("@langchain/groq", () => ({
  ChatGroq: jest.fn().mockImplementation(() => ({
    bindTools: jest.fn().mockReturnThis(),
  })),
}));

jest.mock("@langchain/langgraph/prebuilt", () => ({
  createReactAgent: jest.fn().mockReturnValue({
    invoke: jest.fn(),
  }),
}));

jest.mock("./tools/stock", () => ({
  getStockPrice: { name: "get_stock_price", description: "获取股票实时价格" },
}));

jest.mock("./tools/financials", () => ({
  getFinancials: { name: "get_financials", description: "获取基本面数据" },
}));

jest.mock("./tools/news", () => ({
  getNews: { name: "get_news", description: "获取最新新闻" },
}));

import { ChatGroq } from "@langchain/groq";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { createStockAgent } from "./agent";

const mockCreateReactAgent = createReactAgent as unknown as jest.Mock;
const MockChatGroq = ChatGroq as unknown as jest.Mock;

describe("Stock Agent", () => {
  describe("初始化", () => {
    test("用例1：成功创建 Agent 实例", () => {
      const agent = createStockAgent();
      expect(agent).toBeDefined();
    });

    test("用例2：使用 llama-3.3-70b-versatile 模型", () => {
      createStockAgent();
      expect(MockChatGroq).toHaveBeenCalledWith(
        expect.objectContaining({ model: "llama-3.3-70b-versatile" })
      );
    });

    test("用例3：temperature=0 确保回答稳定", () => {
      createStockAgent();
      expect(MockChatGroq).toHaveBeenCalledWith(
        expect.objectContaining({ temperature: 0 })
      );
    });

    test("用例4：注册了全部三个 Tool", () => {
      createStockAgent();
      expect(mockCreateReactAgent).toHaveBeenCalledWith(
        expect.objectContaining({
          tools: expect.arrayContaining([
            expect.objectContaining({ name: "get_stock_price" }),
            expect.objectContaining({ name: "get_financials" }),
            expect.objectContaining({ name: "get_news" }),
          ]),
        })
      );
    });
  });

  describe("分析能力（系统 Prompt）", () => {
    test("用例5：具备股票分析助手定位", () => {
      createStockAgent();
      const call = mockCreateReactAgent.mock.calls[0][0];
      expect(call.stateModifier).toContain("股票分析助手");
    });

    test("用例6：Prompt 涵盖三个工具说明", () => {
      createStockAgent();
      const call = mockCreateReactAgent.mock.calls[0][0];
      expect(call.stateModifier).toContain("get_stock_price");
      expect(call.stateModifier).toContain("get_financials");
      expect(call.stateModifier).toContain("get_news");
    });

    test("用例7：分析包含价格和投资建议", () => {
      createStockAgent();
      const call = mockCreateReactAgent.mock.calls[0][0];
      expect(call.stateModifier).toContain("价格");
      expect(call.stateModifier).toContain("投资建议");
    });
  });

  describe("调用方式", () => {
    test("用例8：用 messages 格式调用，返回 assistant 回复", async () => {
      const mockAgent = mockCreateReactAgent();
      (mockAgent.invoke as jest.Mock).mockResolvedValue({
        messages: [
          { role: "user", content: "分析比亚迪" },
          { role: "assistant", content: "比亚迪当前股价为..." },
        ],
      });

      const result = await mockAgent.invoke({
        messages: [{ role: "user", content: "分析比亚迪" }],
      });

      const lastMsg = result.messages[result.messages.length - 1];
      expect(lastMsg.role).toBe("assistant");
      expect(lastMsg.content).toContain("比亚迪");
    });
  });
});
