/**
 * stock.ts 用例文档
 */

import yahooFinance from "../lib/yahooFinance";
import { getStockPrice } from "./stock";

const fakeQuote = {
  longName: "BYD Company Limited",
  shortName: "BYD",
  regularMarketPrice: 25.6,
  regularMarketChange: 0.8,
  regularMarketChangePercent: 3.23,
  regularMarketDayHigh: 26.0,
  regularMarketDayLow: 24.9,
  regularMarketVolume: 12345678,
  currency: "HKD",
};

let quoteSpy: jest.SpyInstance;

beforeEach(() => {
  quoteSpy = jest.spyOn(yahooFinance, "quote").mockResolvedValue(fakeQuote as never);
});
afterEach(() => jest.restoreAllMocks());

describe("get_stock_price Tool", () => {
  describe("输入方式", () => {
    test("用例1：中文名「比亚迪」→ 映射为 002594.SZ", async () => {
      const result = await getStockPrice.invoke({ symbol: "比亚迪" });
      expect(quoteSpy).toHaveBeenCalledWith("002594.SZ");
      expect(result).toContain("BYD Company Limited");
    });

    test("用例2：中文名「腾讯」→ 映射为 0700.HK", async () => {
      await getStockPrice.invoke({ symbol: "腾讯" });
      expect(quoteSpy).toHaveBeenCalledWith("0700.HK");
    });

    test("用例3：直接输入美股代码 AAPL", async () => {
      await getStockPrice.invoke({ symbol: "AAPL" });
      expect(quoteSpy).toHaveBeenCalledWith("AAPL");
    });

    test("用例4：直接输入A股代码 002594.SZ", async () => {
      await getStockPrice.invoke({ symbol: "002594.SZ" });
      expect(quoteSpy).toHaveBeenCalledWith("002594.SZ");
    });

    test("用例5：直接输入港股代码 0700.HK", async () => {
      await getStockPrice.invoke({ symbol: "0700.HK" });
      expect(quoteSpy).toHaveBeenCalledWith("0700.HK");
    });
  });

  describe("返回数据", () => {
    test("用例6：包含股价", async () => {
      const result = await getStockPrice.invoke({ symbol: "AAPL" });
      expect(result).toContain("25.6");
    });

    test("用例7：包含涨跌幅", async () => {
      const result = await getStockPrice.invoke({ symbol: "AAPL" });
      expect(result).toContain("3.23%");
    });

    test("用例8：包含今日最高最低价", async () => {
      const result = await getStockPrice.invoke({ symbol: "AAPL" });
      expect(result).toContain("26");
      expect(result).toContain("24.9");
    });

    test("用例9：下跌时显示负号", async () => {
      quoteSpy.mockResolvedValue({
        ...fakeQuote,
        regularMarketChange: -1.2,
        regularMarketChangePercent: -4.5,
      });
      const result = await getStockPrice.invoke({ symbol: "AAPL" });
      expect(result).toContain("-1.20");
      expect(result).toContain("-4.50%");
    });
  });

  describe("异常处理", () => {
    test("用例10：无效代码 → 返回错误提示而非抛出异常", async () => {
      quoteSpy.mockRejectedValue(new Error("No data found"));
      const result = await getStockPrice.invoke({ symbol: "INVALID" });
      expect(result).toContain("获取股票数据失败");
      expect(result).toContain("No data found");
    });

    test("用例11：网络错误 → 返回错误提示而非抛出异常", async () => {
      quoteSpy.mockRejectedValue(new Error("Network timeout"));
      const result = await getStockPrice.invoke({ symbol: "AAPL" });
      expect(result).toContain("获取股票数据失败");
    });
  });
});
