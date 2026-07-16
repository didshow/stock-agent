# Stock Agent

基于 LangGraph + Groq 的股票分析 AI Agent。输入股票名称或代码，自动获取实时行情并生成分析报告。

## 技术栈

- **LangGraph** — Agent 状态图引擎
- **Groq** — LLM（llama-3.3-70b-versatile，免费额度）
- **yahoo-finance2** — 实时股票数据
- **TypeScript** — 类型安全
- **Jest** — 单元测试
- **ESLint + Husky** — 代码质量保障

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

```bash
cp .env.example .env
# 编辑 .env，填入 GROQ_API_KEY
```

> 免费申请：console.groq.com

### 3. 运行

```bash
# 开发模式
npm run dev

# 生产模式（先编译）
npm run build
npm start
```

## 命令一览

| 命令 | 说明 |
|---|---|
| `npm run dev` | 开发运行（ts-node） |
| `npm run build` | 编译 TypeScript → dist/ |
| `npm start` | 运行编译后的生产包 |
| `npm test` | 跑单元测试（23 个用例） |
| `npm run lint` | ESLint 检查 |

## 支持的股票

| 输入 | 说明 |
|---|---|
| `比亚迪` `腾讯` `苹果` `特斯拉` `英伟达` | 中文名自动映射 |
| `AAPL` `TSLA` `NVDA` `BABA` | 美股代码 |
| `002594.SZ` | A股代码 |
| `0700.HK` | 港股代码 |

## 项目结构

```
src/
├── index.ts          # 入口
├── agent.ts          # LangGraph Agent 定义
├── index.test.ts     # 入口测试
├── agent.test.ts     # Agent 测试
└── tools/
    ├── stock.ts      # 股票行情 Tool
    └── stock.test.ts # Tool 测试
```

## Git 提交规范

每次 `git commit` 自动触发：
1. `npm run lint` — lint 不通过则阻止提交
2. `npm test` — 测试不通过则阻止提交
