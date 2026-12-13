# TokenMargin — 项目上下文与开发约定

## 项目定位与商业目标
- **1 号主站**（与姐妹站 `../morswitch` 双向互链）：零后端、零 API 推理成本、每日自动更新的 **AI Agent API 成本、Prompt Caching 与 AI SaaS 净毛利计算器 pSEO + GEO 矩阵**。
- **核心差异化**：不仅算单次 Token，而是打通多轮 Agent 循环 Turns + 精确缓存读折扣 + 48 个超长上下文阶梯涨价悬崖 + 5x 重度用户亏损压测 + 支付通道（Creem/Paddle/Polar/Dodo/Stripe）费率，以及每日历史价格归档与白标客户提案 PDF 生成器。
- **四重变现位**（全部集中在 `config/monetization.json`）：
  1. 高相关度 Recurring Affiliate（OpenRouter / Helicone / Creem / RunPod）
  2. \$19 一次性买断白标客户提案 PDF（`/proposal/`，演示解锁前缀 `TM-PRO-`，如 `TM-PRO-2026`）
  3. 顶部 B2B 原生赞助槽位（`ads.sponsorSlot`）
  4. 降价与新模型周报邮箱订阅留存（`newsletter.formAction`）

## 目录与关键文件
- `config/monetization.json`：域名、Affiliate 链接、Pro 结账链接、邮箱订阅表单、姐妹站链接与支付费率
- `config/workflows.json`：8 个典型 AI Agent 业务场景预设
- `scripts/sync-models.mjs`：从 OpenRouter 公开 API 拉取实时付费模型（注意 Windows 代理环境需通过 `node --use-system-ca` 运行，已配在 `package.json`），清洗并归档每日快照至 `data/history/YYYY-MM-DD.json` 及 `data/history-index.json`
- `scripts/assets-template.mjs` & `scripts/build-pseo.mjs`：生成 `dist/` 下 92 个静态页面（首页、`/price-drops/`、`/proposal/`、`/saas-margin/`、48 模型页、32 对比页、8 工作流页）+ `sitemap.xml` / `robots.txt` / `llms.txt`
- `scripts/generate-distribution.mjs`：基于当日实时价差数据生成 `distribution/launch-pack.md` 与 `backlinks-checklist.md`
- `scripts/verify-site.mjs`：校验页面、0 死链、JSON-LD、Sitemap 与历史索引
- `.github/workflows/daily-autopilot.yml`：每天 UTC 02:30 自动同步并重编部署

## 常用命令
- `npm run pipeline`：完整跑通 `sync -> build -> distribute`
- `npm run verify`：全站完整性与死链质检
- `npm run preview`：启动本地预览 `http://127.0.0.1:4173`

## 当前状态与待办
- 本地端到端流水线已跑通并通过质检（92 页 / 2,174 内链 0 死链 / 318 实时模型）。
- 待用户提供真实域名、收款/联盟链接后更新 `config/monetization.json`，重跑 `npm run build && npm run verify`，推 GitHub 接 Cloudflare Pages 上线。
