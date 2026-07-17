import { tool } from "@langchain/core/tools";
import { z } from "zod";
import yahooFinance from "../lib/yahooFinance";
import { stockMap } from "./stockMap";
import { t } from "../i18n";
import { logger } from "../lib/logger";
import { withRetry } from "../lib/retry";

export const getStockPrice = tool(
  async ({ symbol }): Promise<string> => {
    const ticker = stockMap[symbol] ?? symbol;
    logger.info("tool:get_stock_price", { symbol, ticker });
    const start = Date.now();

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const quote = await withRetry(() => yahooFinance.quote(ticker) as Promise<any>, {
        label: `get_stock_price(${ticker})`,
      });

      logger.debug("tool:get_stock_price done", { ticker, durationMs: Date.now() - start });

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
      logger.error("tool:get_stock_price failed", { ticker, message });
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
