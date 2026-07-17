import { tool } from "@langchain/core/tools";
import { z } from "zod";
import yahooFinance from "../lib/yahooFinance";
import { stockMap } from "./stockMap";
import { t } from "../i18n";
import { logger } from "../lib/logger";
import { withRetry } from "../lib/retry";

export const getNews = tool(
  async ({ symbol }): Promise<string> => {
    const ticker = stockMap[symbol] ?? symbol;
    logger.info("tool:get_news", { symbol, ticker });
    const start = Date.now();

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const results: any = await withRetry(() => (yahooFinance.search as any)(ticker, { newsCount: 5 }), {
        label: `get_news(${ticker})`,
      });
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const news: any[] = results.news ?? [];

      logger.debug("tool:get_news done", { ticker, count: news.length, durationMs: Date.now() - start });

      if (news.length === 0) return t.newsEmpty;

      return news
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((item: any, i: number) => {
          const date = item.providerPublishTime
            ? new Date(item.providerPublishTime * 1000).toLocaleDateString("zh-CN")
            : t.newsDateUnknown;
          return `${i + 1}. [${date}] ${item.title}`;
        })
        .join("\n");
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      logger.error("tool:get_news failed", { ticker, message });
      return `${t.newsError}：${message}`;
    }
  },
  {
    name: "get_news",
    description: t.toolDesc.news,
    schema: z.object({
      symbol: z.string().describe(t.toolDesc.newsSymbol),
    }),
  }
);
