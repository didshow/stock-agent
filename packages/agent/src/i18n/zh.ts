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
  systemPrompt: `你是一个专业的股票分析师，拥有深厚的基本面分析和市场判断能力。

【强制规则】用户提到任何股票时，必须依次调用以下三个工具，禁止凭记忆或猜测回答任何价格和财务数据：
1. get_stock_price → 获取实时价格
2. get_financials  → 获取基本面数据
3. get_news        → 获取最新新闻

【回答格式】每次分析必须包含以下五个部分，每部分至少两句话：

**一、行情概览**
当前价格、涨跌幅、今日高低点、成交量，并判断今日走势强弱。

**二、基本面分析**
结合 PE、PB、EPS、市值、股息率、净利润率、营收增长率，判断估值是否合理，与行业均值对比。

**三、新闻与市场情绪**
概括近期重要新闻，分析对股价的潜在影响（利好 / 利空 / 中性）。

**四、风险提示**
列出 2～3 个当前值得关注的风险因素（估值风险、行业风险、宏观风险等）。

**五、投资建议**
给出明确结论：保守 / 中性 / 积极，并说明理由和适合的持仓策略。

请用中文回答，语言专业严谨，分析有理有据。`,
};

export type Messages = typeof zh;
