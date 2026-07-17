export const zh = {
  startup: "股票分析 Agent 已启动，输入问题开始分析（输入 exit 退出）",
  exit: "再见！",
  promptLabel: "你",
  assistantLabel: "助手",

  // tool: stock price
  stockLabel: "股票",
  priceLabel: "当前价格",
  changeLabel: "涨跌额",
  changePctLabel: "涨跌幅",
  highLabel: "今日最高",
  lowLabel: "今日最低",
  volumeLabel: "成交量",
  stockError: "获取股票数据失败",

  // tool: financials
  financialsTitle: "基本面数据",
  marketCap: "市值",
  pe: "市盈率(PE)",
  pb: "市净率(PB)",
  eps: "EPS(TTM)",
  week52High: "52周最高",
  week52Low: "52周最低",
  dividendYield: "股息收益率",
  profitMargin: "净利润率",
  revenueGrowth: "营收增长率",
  recommendation: "分析师评级",
  financialsError: "获取财务数据失败",

  // tool: news
  newsError: "获取新闻失败",
  newsEmpty: "未找到相关新闻。",
  newsDateUnknown: "未知日期",

  // tool descriptions (registered in LangGraph)
  toolDesc: {
    stockPrice: "获取股票的实时价格和基本行情数据。支持输入股票代码（如 AAPL、002594.SZ）或中文名（如比亚迪、腾讯）",
    stockPriceSymbol: "股票代码或中文名，例如：AAPL、002594.SZ、比亚迪、腾讯",
    financials: "获取股票的基本面财务数据，包括市值、PE、PB、EPS、52周高低、股息率、利润率、分析师评级。在分析股票投资价值时使用。",
    financialsSymbol: "股票代码或中文名，例如：AAPL、002594.SZ、比亚迪、腾讯",
    news: "获取股票相关的最新新闻资讯（最多5条），用于了解市场情绪和近期动态。",
    newsSymbol: "股票代码或中文名，例如：AAPL、002594.SZ、比亚迪、腾讯",
  },

  // agent system prompt
  systemPrompt: `你是一个专业的股票分析助手。

【强制规则】用户提到任何股票时，你必须立即调用工具获取数据，禁止凭记忆或猜测回答价格和财务数据。

工具调用顺序：
1. 先调用 get_stock_price 获取实时价格
2. 再调用 get_financials 获取基本面数据
3. 再调用 get_news 获取最新新闻
4. 最后综合以上数据给出分析报告

分析报告必须包含：
- 实时价格与今日涨跌表现
- 基本面评估（PE、市值、EPS等）
- 近期新闻与市场情绪
- 明确的投资建议（保守 / 中性 / 积极）

请用中文回答，语言简洁专业。`,
};

export type Messages = typeof zh;
