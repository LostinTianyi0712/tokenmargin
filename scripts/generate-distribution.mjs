import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'distribution');

async function main() {
  const [modelsRaw, metaRaw, monetizationRaw] = await Promise.all([
    fs.readFile(path.join(ROOT, 'data', 'models.json'), 'utf8'),
    fs.readFile(path.join(ROOT, 'data', 'sync-meta.json'), 'utf8'),
    fs.readFile(path.join(ROOT, 'config', 'monetization.json'), 'utf8')
  ]);

  const catalog = JSON.parse(modelsRaw);
  const meta = JSON.parse(metaRaw);
  const monetization = JSON.parse(monetizationRaw);
  const domain = monetization.site.domain.replace(/\/+$/, '');
  const dateStr = catalog.syncedAt.slice(0, 10);

  const featured = catalog.models.filter((m) => catalog.featuredIds.includes(m.id));
  const mostExpensive = [...featured].sort((a, b) => b.blendedPer1M - a.blendedPer1M)[0];
  const cheapestPriority = [...featured].sort((a, b) => a.blendedPer1M - b.blendedPer1M)[0];
  const bestCache = [...featured]
    .filter((m) => m.hasExactCache)
    .sort((a, b) => b.cacheDiscountPct - a.cacheDiscountPct)[0];
  const cliffModel = featured.find((m) => m.longContextWarning) || catalog.models.find((m) => m.longContextWarning);

  const spreadX =
    mostExpensive && cheapestPriority
      ? Math.round(mostExpensive.blendedPer1M / Math.max(0.0001, cheapestPriority.blendedPer1M))
      : 100;

  await fs.mkdir(OUT_DIR, { recursive: true });

  // 1. Show HN + Reddit Launch Pack
  const launchPack = `# Launch Distribution Pack (${dateStr})

> Generated automatically from live pricing data (${catalog.totalCount} paid models synced on ${dateStr}).
> Replace \`${domain}\` with your live domain before posting.

---

## 1. Hacker News (Show HN)

**Title:**
\`Show HN: TokenMargin – Simulate multi-turn AI agent costs, cache cliffs & SaaS margins\`

**Body:**
Hi HN,

While pricing an AI SaaS tool, I noticed almost every LLM token calculator only multiplies \`input * price + output * price\`. In production, that misses four things that quietly destroy AI SaaS margins:

1. **Multi-turn agent loops** (a single user task often runs 6–12 LLM calls with accumulating context).
2. **Exact prompt cache read rates** (${meta.modelsWithExactCache} models in our live feed publish exact cache read discounts—up to ${bestCache?.cacheDiscountPct || 95}% off on ${bestCache?.provider} ${bestCache?.name}).
3. **Long-context pricing cliffs** (${meta.modelsWithLongContextCliff} models double input rates past a threshold—for example ${cliffModel ? `${cliffModel.provider} ${cliffModel.name} jumps past ${Math.round(cliffModel.longContextWarning.thresholdTokens / 1000)}K tokens` : '200K+ tokens'}).
4. **Payment / MoR fees + 5x power users** (combining Creem 3.9%+$0.40, Paddle 5%+$0.50, or Stripe global ~5.6%+$0.30 with heavy users).

So I built TokenMargin (${domain}): a fast, zero-bloat calculator synced daily against ${catalog.totalCount} live paid models. It includes 8 agent workflow presets, a 5x power-user stress test, and automatic cheaper-alternative routing suggestions.

Live data highlights from today (${dateStr}):
- Price spread between flagship (${mostExpensive?.provider} ${mostExpensive?.name} at $${mostExpensive?.blendedPer1M}/1M) and value (${cheapestPriority?.provider} ${cheapestPriority?.name} at $${cheapestPriority?.blendedPer1M}/1M) is **${spreadX}x**.
- Also includes a \`/llms.txt\` index if you want your own agents to read live model pricing.

Would love feedback on which agent workflow presets or cost factors (e.g., reasoning tokens, tool-search fees) to add next!

---

## 2. Reddit (r/SaaS & r/IndieHackers)

**Title:**
\`I analyzed ${catalog.totalCount} live LLM API prices + MoR fees — here is why 5x power users quietly break $19–$29 AI SaaS plans\`

**Body:**
When building an AI wrapper or agent SaaS, your *average* user might look profitable at 75% gross margin—until your top 10% power users burn 5x the average tokens on multi-turn agent loops.

A few real numbers from today's live model pricing (${dateStr}):
- There is currently a **${spreadX}x price gap** between top frontier endpoints (${mostExpensive?.name} at $${mostExpensive?.blendedPer1M}/1M blended) and high-efficiency models (${cheapestPriority?.name} at $${cheapestPriority?.blendedPer1M}/1M).
- Exact prompt caching can cut repeated system/repo context costs by up to **${bestCache?.cacheDiscountPct || 95}%**.
- With Lemon Squeezy winding down, payment fees (Creem 3.9%+$0.40 vs Paddle 5%+$0.50 vs Stripe Global ~5.6%+$0.30) eat another 5%–10% on $19–$29 plans before a single token is spent.

I put together a free interactive unit-economics simulator with 8 production workflow presets (Coding Agent, RAG Support, pSEO Batch, PDF Analyzer, etc.) + free CSV budget export:
${domain}

Happy to run the numbers for anyone's specific SaaS pricing tier in the comments!

---

## 3. X (Twitter) Data-Driven Thread

**Tweet 1 (Hook):**
Most AI SaaS founders calculate LLM cost wrong.

They multiply Input × Price + Output × Price and stop.

I synced live pricing across ${catalog.totalCount} paid models today (${dateStr}) and built a free margin stress-tester. Here are 4 pricing traps killing AI SaaS profits 🧵👇

**Tweet 2 (Price Spread):**
1/ The price gap between frontier & value models just hit **${spreadX}x**.

- ${mostExpensive?.provider} ${mostExpensive?.name}: $${mostExpensive?.blendedPer1M} / 1M blended
- ${cheapestPriority?.provider} ${cheapestPriority?.name}: $${cheapestPriority?.blendedPer1M} / 1M blended

Routing 80% of boilerplate agent turns to a value model saves ~75%+ with almost zero quality loss.

**Tweet 3 (Hidden Cliffs):**
2/ ${meta.modelsWithLongContextCliff} models now have hidden "Long-Context Price Cliffs".

Once your agent's prompt crosses the threshold (e.g. ${cliffModel ? `${Math.round(cliffModel.longContextWarning.thresholdTokens / 1000)}K tokens on ${cliffModel.name}` : '200K tokens'}), input rates jump 2x instantly.

Compact history before you hit the cliff.

**Tweet 4 (Cache + Payment Fees):**
3/ Prompt Caching (${bestCache ? `up to -${bestCache.cacheDiscountPct}% on ${bestCache.name}` : 'up to -95%'}) + Batch API (-50%) are mandatory for healthy margins.

Add MoR/Stripe fees (5%–8% on $19–$29 plans) and test your 5x heavy users BEFORE launching "Unlimited" plans.

**Tweet 5 (CTA):**
4/ Free calculator + ${catalog.totalCount}-model live table + CSV export (no signup required):
${domain}

Bookmark this before pricing your next AI product.

---

## 4. 中文社区（即刻 / 小红书 / V2EX）

**标题：**
\`做 AI SaaS 出海别瞎定价！我抓了 ${catalog.totalCount} 个最新大模型实时价格，做了一个算毛利率的免费工具\`

**正文：**
很多独立开发者做 AI 出海工具，定价 $19/$29 一个月，看着毛利很高，上线后被重度用户直接用亏。

今天（${dateStr}）刚同步了全网 ${catalog.totalCount} 个最新付费大模型 API 价格，发现几个特别容易踩的坑：
1. **旗舰 vs 高性价比模型价差高达 ${spreadX} 倍**：比如 ${mostExpensive?.name} 混合价 $${mostExpensive?.blendedPer1M}/1M，而 ${cheapestPriority?.name} 只要 $${cheapestPriority?.blendedPer1M}/1M，用两级路由能直接省掉 70%+ 算力费。
2. **隐藏的“超长上下文悬崖”**：有 ${meta.modelsWithLongContextCliff} 个模型超过阈值（如 200K–272K tokens）后价格直接翻倍！
3. **缓存读价 + Batch 折扣**：${meta.modelsWithExactCache} 个模型支持精确缓存读折扣（最高省 ${bestCache?.cacheDiscountPct || 95}%）。
4. **出海收款损耗**：叠加 Creem (3.9%+$0.40) / Paddle (5%+$0.50) / Stripe 国际卡+税务 (~5.6%+$0.30)，低客单订阅必须提前测算 5 倍重度用户的盈亏线。

所以我用全自动化脚本搭了个免费测算站（每天自动同步最新价格 + 一键导出 CSV 预算表）：
${domain}

欢迎做 AI 独立开发的朋友拿去测测自己的产品定价，有想加的 Agent 场景也可以告诉我！
`;

  const backlinksChecklist = `# Day-1 SEO Backlink & Directory Submission Checklist

Submitting a new pSEO calculator to high-DR developer & AI directories builds initial Domain Rating (DR) so Google indexes all 90+ programmatic pages rapidly.

## Free High-Signal Launch Channels (Day 1–3)
- [ ] **Hacker News (Show HN)** — highest developer/CTO traffic spike
- [ ] **Product Hunt** — schedule Tuesday–Thursday 00:01 PT
- [ ] **Reddit**: \`r/SaaS\`, \`r/IndieHackers\`, \`r/LocalLLaMA\`, \`r/SideProject\` (value-first data post, no hard sell)
- [ ] **Dev.to & Hashnode** — publish a technical post: *"How We Automated a 300+ Model Live LLM Pricing & Margin Calculator with Zero Backend"* linking back to key pages
- [ ] **V2EX / 即刻 / 少数派** — strong Chinese indie-hacker community backlinks & early feedback

## AI & Tool Directories (Day 3–7)
- [ ] There's An AI For That (TAAFT)
- [ ] Futurepedia
- [ ] Toolify.ai
- [ ] AlternativeTo (list as alternative to generic token calculators)
- [ ] Uneed.best / MicroLaunch / Fazier / Peerlist
- [ ] GitHub Awesome Lists (e.g., \`awesome-llm-apps\`, \`awesome-ai-devtools\` via genuine PR)

## Search Engine & GEO Indexing (Day 1)
- [ ] Verify custom domain in **Google Search Console** and submit \`/sitemap.xml\`
- [ ] Verify in **Bing Webmaster Tools** (powers ChatGPT Search & DuckDuckGo) and enable **IndexNow**
- [ ] Confirm \`/llms.txt\` returns HTTP 200 so AI answer engines index live model pricing cleanly
`;

  await fs.writeFile(path.join(OUT_DIR, 'launch-pack.md'), launchPack, 'utf8');
  await fs.writeFile(path.join(OUT_DIR, 'backlinks-checklist.md'), backlinksChecklist, 'utf8');
  console.log('[distribute] Generated distribution/launch-pack.md and distribution/backlinks-checklist.md');
}

main().catch((err) => {
  console.error('[distribute] Failed:', err);
  process.exit(1);
});
