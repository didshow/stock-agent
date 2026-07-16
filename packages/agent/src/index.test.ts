/**
 * index.ts 用例文档
 */

const mockInvoke = jest.fn();

jest.mock("./agent", () => ({
  createStockAgent: jest.fn().mockReturnValue({ invoke: mockInvoke }),
}));

jest.mock("dotenv/config", () => ({}));

import { main } from "./index";

describe("index.ts 入口", () => {
  let consoleSpy: jest.SpyInstance;

  beforeEach(() => {
    consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    mockInvoke.mockResolvedValue({
      messages: [
        { role: "assistant", content: "比亚迪当前股价为 25.6 HKD，今日上涨 3.2%" },
      ],
    });
  });

  afterEach(() => {
    consoleSpy.mockRestore();
    jest.clearAllMocks();
  });

  test("用例1：启动时分析「比亚迪」和「特斯拉」两只股票", async () => {
    await main();
    const calls = mockInvoke.mock.calls.map(
      (c: [{ messages: Array<{ content: string }> }]) => c[0].messages[0].content
    );
    expect(calls).toContain("帮我分析一下比亚迪的股票");
    expect(calls).toContain("特斯拉现在值得买入吗？");
  });

  test("用例2：每次查询前打印分隔线和问题", async () => {
    await main();
    const output = consoleSpy.mock.calls.map((c: unknown[]) => c[0]).join("\n");
    expect(output).toContain("比亚迪");
    expect(output).toContain("特斯拉");
  });

  test("用例3：打印 Agent 最终回复内容", async () => {
    await main();
    const output = consoleSpy.mock.calls.map((c: unknown[]) => c[0]).join("\n");
    expect(output).toContain("比亚迪当前股价为 25.6 HKD");
  });

  test("用例4：Agent 出错时，main() 抛出错误", async () => {
    mockInvoke.mockRejectedValue(new Error("API limit exceeded"));
    await expect(main()).rejects.toThrow("API limit exceeded");
  });
});
