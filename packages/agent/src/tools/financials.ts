import { tool } from "@langchain/core/tools";
import { z } from "zod";
import yahooFinance from "../lib/yahooFinance";
import { stockMap } from "./stockMap";
import { t } from "../i18n";

export const getFinancials = tool(
  async ({ symbol }): Promise<string> => {
    try {
      const ticker = stockMap[symbol] ?? symbol;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const summary = await (yahooFinance.quoteSummary as any)(ticker, {
        modules: ["summaryDetail", "defaultKeyStatistics", "financialData"],
      });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const d: any = summary.summaryDetail ?? {};
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const k: any = summary.defaultKeyStatistics ?? {};
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const f: any = summary.financialData ?? {};

      const fmt = (v: number | undefined, decimals = 2) =>
        v === undefined ? "N/A" : v.toFixed(decimals);
      const fmtB = (v: number | undefined) =>
        v === undefined ? "N/A" : `${(v / 1e9).toFixed(2)}B`;
      const fmtPct = (v: number | undefined) =>
        v === undefined ? "N/A" : `${(v * 100).toFixed(2)}%`;

      return `
${t.financialsTitle}：
${t.marketCap}：${fmtB(d.marketCap)}
${t.pe}：${fmt(d.trailingPE)}
${t.pb}：${fmt(k.priceToBook)}
${t.eps}：${fmt(k.trailingEps)}
${t.week52High}：${fmt(d.fiftyTwoWeekHigh)}
${t.week52Low}：${fmt(d.fiftyTwoWeekLow)}
${t.dividendYield}：${fmtPct(d.dividendYield)}
${t.profitMargin}：${fmtPct(f.profitMargins)}
${t.revenueGrowth}：${fmtPct(f.revenueGrowth)}
${t.recommendation}：${f.recommendationKey ?? "N/A"}
      `.trim();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return `${t.financialsError}：${message}`;
    }
  },
  {
    name: "get_financials",
    description: t.toolDesc.financials,
    schema: z.object({
      symbol: z.string().describe(t.toolDesc.financialsSymbol),
    }),
  }
);
