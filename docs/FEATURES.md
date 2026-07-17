# Features

每次新增或修改功能后，在对应版本下更新此文档。

---

## v1.0 — 初始版本

**工具**
- `get_stock_price`：实时股价、涨跌幅、成交量、日内高低

**Agent**
- LangGraph ReAct 循环，Groq llama-3.3-70b-versatile
- 硬编码两条查询，运行完退出

**工程**
- TypeScript + Jest（23 个用例）
- ESLint + Husky pre-commit
- pnpm monorepo

---

## v1.1 — 多工具 + 交互模式 + i18n

**工具**
- `get_financials`：市值、PE、PB、EPS、52周高低、股息率、利润率、分析师评级
- `get_news`：最新 5 条相关新闻
- 共享 `stockMap`（中文名 → 股票代码映射）
- `lib/yahooFinance.ts`：yahoo-finance2 v4 单例，统一实例化

**Agent**
- System prompt 强化为强制调用工具，禁止凭记忆回答
- 注册全部三个工具

**交互**
- readline REPL：连续对话，输入 `exit` 退出
- i18n：`zh` / `en` 双语，通过 `LOCALE` 环境变量切换
- 所有 tool description 和输出字符串均已国际化

**工程**
- `tsconfig.test.json`：测试专用 tsconfig，修复 jest 类型报错
- 24 个用例

---

## v1.2 — 可靠性 + 可观测性 + 多轮对话

**状态管理**
- `MemorySaver`：会话内多轮对话记忆，agent 能理解上下文指代（"它"、"这只股票"）
- `thread_id`：每次启动生成新会话 ID，隔离不同会话

**日志**
- `lib/logger.ts`：结构化日志，支持 debug / info / warn / error 级别
- `LOG_LEVEL` 环境变量控制输出详细程度
- 记录工具调用耗时、错误上下文、重试次数

**重试**
- `lib/retry.ts`：指数退避重试（默认最多 3 次，基础等待 1s）
- 所有 Yahoo Finance API 调用均加重试保护

---

## 待办 / 后续方向

- [ ] Web UI（Next.js 前端，WebSocket 流式输出）
- [ ] 结构化分析报告（Markdown 格式）
- [ ] 投资组合跟踪（多只股票汇总）
- [ ] 技术指标工具（RSI、MACD、均线）
- [ ] 历史数据图表
