import { tool } from "@langchain/core/tools";
import { z } from "zod";
import yahooFinance from "../lib/yahooFinance";
import { stockMap } from "./stockMap";
import { t } from "../i18n";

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
${t.stockLabel}：${name} (${ticker})
${t.priceLabel}：${price} ${quote.currency}
${t.changeLabel}：${Number(change) > 0 ? "+" : ""}${change}
${t.changePctLabel}：${Number(changePercent) > 0 ? "+" : ""}${changePercent}%
${t.highLabel}：${high}
${t.lowLabel}：${low}
${t.volumeLabel}：${volume}
      `.trim();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return `${t.stockError}：${message}。请检查股票代码是否正确。`;
    }
  },
  {
    name: "get_stock_price",
    description: t.toolDesc.stockPrice,
    schema: z.object({
      symbol: z.string().describe(t.toolDesc.stockPriceSymbol),
    }),
  }
);
