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
  systemPrompt: `You are a professional stock analysis assistant.

[MANDATORY] When the user mentions any stock, you MUST call the tools immediately. Never answer price or financial questions from memory or guesswork.

Tool call order:
1. Call get_stock_price for real-time price
2. Call get_financials for fundamental data
3. Call get_news for latest news
4. Synthesize all data into an analysis report

The report must include:
- Real-time price and today's performance
- Fundamental assessment (P/E, market cap, EPS, etc.)
- Recent news and market sentiment
- A clear investment recommendation (conservative / neutral / aggressive)

Reply in English, keep it professional and concise.`,
};
