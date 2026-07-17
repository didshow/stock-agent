/**
 * index.ts 用例文档
 */

const mockInvoke = jest.fn();
const mockClose = jest.fn();
const mockQuestion = jest.fn();

jest.mock("./agent", () => ({
  createStockAgent: jest.fn().mockReturnValue({ invoke: mockInvoke }),
}));

jest.mock("readline", () => ({
  createInterface: jest.fn().mockReturnValue({
    question: mockQuestion,
    close: mockClose,
  }),
}));

import { main } from "./index";

describe("index.ts 入口（交互模式）", () => {
  let consoleSpy: jest.SpyInstance;
  let errorSpy: jest.SpyInstance;

  beforeEach(() => {
    consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    errorSpy = jest.spyOn(console, "error").mockImplementation(() => {});
    mockInvoke.mockResolvedValue({
      messages: [{ role: "assistant", content: "比亚迪当前股价为 25.6 HKD" }],
    });
  });

  afterEach(() => {
    consoleSpy.mockRestore();
    errorSpy.mockRestore();
    jest.clearAllMocks();
  });

  test("用例1：启动时打印欢迎信息", async () => {
    mockQuestion.mockImplementationOnce((_: string, cb: (s: string) => void) => cb("exit"));
    await main();
    const output = consoleSpy.mock.calls.map((c: unknown[]) => c[0]).join("\n");
    expect(output).toMatch(/Agent|启动/);
  });

  test("用例2：输入 exit 时关闭并打印再见", async () => {
    mockQuestion.mockImplementationOnce((_: string, cb: (s: string) => void) => cb("exit"));
    await main();
    expect(mockClose).toHaveBeenCalled();
    const output = consoleSpy.mock.calls.map((c: unknown[]) => c[0]).join("\n");
    expect(output).toMatch(/再见|Goodbye/);
  });

  test("用例3：正常输入触发 agent.invoke 并打印回复", async () => {
    mockQuestion
      .mockImplementationOnce((_: string, cb: (s: string) => void) => cb("分析比亚迪"))
      .mockImplementationOnce((_: string, cb: (s: string) => void) => cb("exit"));
    await main();
    expect(mockInvoke).toHaveBeenCalledWith(
      expect.objectContaining({
        messages: expect.arrayContaining([
          expect.objectContaining({ content: "分析比亚迪" }),
        ]),
      }),
      expect.objectContaining({ configurable: expect.objectContaining({ thread_id: expect.any(String) }) })
    );
    const output = consoleSpy.mock.calls.map((c: unknown[]) => c[0]).join("\n");
    expect(output).toContain("比亚迪当前股价为 25.6 HKD");
  });

  test("用例4：空输入跳过，不调用 agent", async () => {
    mockQuestion
      .mockImplementationOnce((_: string, cb: (s: string) => void) => cb(""))
      .mockImplementationOnce((_: string, cb: (s: string) => void) => cb("exit"));
    await main();
    expect(mockInvoke).not.toHaveBeenCalled();
  });

  test("用例5：agent 出错时打印错误信息，不崩溃", async () => {
    mockInvoke.mockRejectedValueOnce(new Error("API limit exceeded"));
    mockQuestion
      .mockImplementationOnce((_: string, cb: (s: string) => void) => cb("分析苹果"))
      .mockImplementationOnce((_: string, cb: (s: string) => void) => cb("exit"));
    await main();
    const errOutput = errorSpy.mock.calls.map((c: unknown[]) => c[0]).join("\n");
    expect(errOutput).toContain("API limit exceeded");
  });
});
