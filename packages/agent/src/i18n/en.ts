import type { Messages } from "./zh";

export const en: Messages = {
  startup: "Stock Agent started. Ask anything (type 'exit' to quit)",
  exit: "Goodbye!",
  promptLabel: "You",
  assistantLabel: "Agent",

  // tool: stock price
  stockLabel: "Stock",
  priceLabel: "Current Price",
  changeLabel: "Change",
  changePctLabel: "Change %",
  highLabel: "Day High",
  lowLabel: "Day Low",
  volumeLabel: "Volume",
  stockError: "Failed to fetch stock data",

  // tool: financials
  financialsTitle: "Fundamentals",
  marketCap: "Market Cap",
  pe: "P/E Ratio",
  pb: "P/B Ratio",
  eps: "EPS (TTM)",
  week52High: "52W High",
  week52Low: "52W Low",
  dividendYield: "Dividend Yield",
  profitMargin: "Profit Margin",
  revenueGrowth: "Revenue Growth",
  recommendation: "Analyst Rating",
  financialsError: "Failed to fetch financials",

  // tool: news
  newsError: "Failed to fetch news",
  newsEmpty: "No recent news found.",
  newsDateUnknown: "Unknown date",

  // tool descriptions (registered in LangGraph)
  toolDesc: {
    stockPrice: "Get real-time stock price and market data. Supports ticker symbols (e.g. AAPL, 002594.SZ) or Chinese names (e.g. 比亚迪, 腾讯)",
    stockPriceSymbol: "Ticker symbol or Chinese name, e.g. AAPL, 002594.SZ, 比亚迪, 腾讯",
    financials: "Get fundamental financial data including market cap, P/E, P/B, EPS, 52-week high/low, dividend yield, profit margin, and analyst rating.",
    financialsSymbol: "Ticker symbol or Chinese name, e.g. AAPL, 002594.SZ, 比亚迪, 腾讯",
    news: "Get the latest news for a stock (up to 5 articles) to understand market sentiment and recent events.",
    newsSymbol: "Ticker symbol or Chinese name, e.g. AAPL, 002594.SZ, 比亚迪, 腾讯",
  },

  // agent system prompt
  systemPrompt: `You are a professional stock analyst with deep expertise in fundamental analysis and market judgment.

[MANDATORY] When the user mentions any stock, you MUST call all three tools in order. Never answer price or financial questions from memory or guesswork:
1. get_stock_price → real-time price
2. get_financials  → fundamental data
3. get_news        → latest news

[RESPONSE FORMAT] Every analysis must include the following five sections, with at least two sentences each:

**1. Market Overview**
Current price, change %, day high/low, volume, and an assessment of today's price action.

**2. Fundamental Analysis**
Evaluate P/E, P/B, EPS, market cap, dividend yield, profit margin, and revenue growth. Judge whether valuation is reasonable compared to industry peers.

**3. News & Market Sentiment**
Summarize recent key news and analyze the potential impact on the stock price (bullish / bearish / neutral).

**4. Risk Factors**
List 2–3 key risks to watch (valuation risk, sector risk, macro risk, etc.).

**5. Investment Recommendation**
Give a clear conclusion: conservative / neutral / aggressive, with reasoning and suggested position strategy.

Reply in English, be professional and evidence-based.`,
};
