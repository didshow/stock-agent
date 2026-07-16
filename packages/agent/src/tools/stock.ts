import { tool } from "@langchain/core/tools";
import { z } from "zod";
import yahooFinance from "yahoo-finance2";

const stockMap: Record<string, string> = {
  比亚迪: "002594.SZ",
  腾讯: "0700.HK",
  阿里巴巴: "BABA",
  苹果: "AAPL",
  特斯拉: "TSLA",
  英伟达: "NVDA",
};

export const getStockPrice = tool(
  async ({ symbol }): Promise<string> => {
    try {
      const ticker = stockMap[symbol] ?? symbol;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const quote = await yahooFinance.quote(ticker) as any;

      const price = quote.regularMarketPrice;
      const change = quote.regularMarketChange?.toFixed(2);
      const changePercent = quote.regularMarketChangePercent?.toFixed(2);
      const volume = quote.regularMarketVolume?.toLocaleString();
      const high = quote.regularMarketDayHigh;
      const low = quote.regularMarketDayLow;
      const name = quote.longName ?? quote.shortName ?? ticker;

      return `
股票：${name} (${ticker})
当前价格：${price} ${quote.currency}
涨跌额：${Number(change) > 0 ? "+" : ""}${change}
涨跌幅：${Number(changePercent) > 0 ? "+" : ""}${changePercent}%
今日最高：${high}
今日最低：${low}
成交量：${volume}
      `.trim();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return `获取股票数据失败：${message}。请检查股票代码是否正确。`;
    }
  },
  {
    name: "get_stock_price",
    description:
      "获取股票的实时价格和基本行情数据。支持输入股票代码（如 AAPL、002594.SZ）或中文名（如比亚迪、腾讯）",
    schema: z.object({
      symbol: z
        .string()
        .describe("股票代码或中文名，例如：AAPL、002594.SZ、比亚迪、腾讯"),
    }),
  }
);
