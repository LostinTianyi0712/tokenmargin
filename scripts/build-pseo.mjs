import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CSS_CONTENT, CLIENT_JS_CONTENT } from './assets-template.mjs';
import { I18N_JS_CONTENT, LANG_OPTIONS_HTML } from './i18n-bundle.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtUSD(n) {
  if (!Number.isFinite(n)) return '$0.00';
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : '';
  if (abs >= 1000) return sign + '$' + abs.toLocaleString('en-US', { maximumFractionDigits: 0 });
  if (abs >= 10) return sign + '$' + abs.toFixed(2);
  if (abs >= 0.01) return sign + '$' + abs.toFixed(3);
  return sign + '$' + abs.toFixed(5);
}

function fmtTokens(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e3) return Math.round(n / 1e3) + 'K';
  return String(n);
}

function calcWorkflowCost(model, wf, payProvider) {
  const d = wf.defaults;
  const totalCalls = d.users * d.runsPerUserPerMonth * d.turnsPerRun;
  const totalIn = totalCalls * d.inputTokensPerTurn;
  const totalOut = totalCalls * d.outputTokensPerTurn;
  let inRate = d.useBatch ? model.batchInputPer1M : model.inputPer1M;
  let outRate = d.useBatch ? model.batchOutputPer1M : model.outputPer1M;
  if (model.longContextWarning && d.inputTokensPerTurn >= model.longContextWarning.thresholdTokens) {
    inRate = d.useBatch ? model.longContextWarning.inputPer1M * 0.5 : model.longContextWarning.inputPer1M;
    outRate = d.useBatch ? model.longContextWarning.outputPer1M * 0.5 : model.longContextWarning.outputPer1M;
  }
  const cacheRate = model.hasExactCache
    ? d.useBatch
      ? model.cacheReadPer1M * 0.5
      : model.cacheReadPer1M
    : inRate * 0.25;

  const apiCost =
    ((totalIn * (1 - d.cacheHitRate)) / 1e6) * inRate +
    ((totalIn * d.cacheHitRate) / 1e6) * cacheRate +
    (totalOut / 1e6) * outRate;

  const revenue = d.users * d.saasPrice;
  const payFee = d.users * (d.saasPrice * payProvider.percentFee + payProvider.fixedFee);
  const netProfit = revenue - payFee - apiCost;
  const marginPct = revenue > 0 ? (netProfit / revenue) * 100 : 0;
  return { apiCost, revenue, payFee, netProfit, marginPct, totalIn, totalOut };
}

function renderSponsorBanner(monetization) {
  const sp = monetization.ads?.sponsorSlot;
  if (!sp?.enabled) return '';
  return `
  <div class="sponsor-banner">
    <div class="sp-left">
      <span class="sp-tag">${esc(sp.badge)}</span>
      <span class="sp-title">${esc(sp.title)}</span>
      <span class="sp-desc">${esc(sp.description)}</span>
    </div>
    <a class="btn btn-light" href="${esc(sp.ctaUrl)}" data-track="sponsor-banner" rel="noopener sponsored">${esc(sp.ctaText)}</a>
  </div>`;
}

function renderSisterSiteBanner(monetization) {
  const s = monetization.sisterSite;
  if (!s?.url) return '';
  return `
  <div class="sister-banner">
    <div>
      <span class="badge badge-blue" data-i18n="sister.tag">SISTER TOOL · PAYMENT &amp; TAX</span>
      <div style="font-weight:700;margin-top:4px" data-i18n="sister.title">${esc(s.name)} — Global SaaS Payment &amp; MoR Fee Calculator</div>
      <div style="font-size:0.86rem;color:var(--text-muted)">${esc(s.tagline)}</div>
    </div>
    <a class="btn btn-primary" href="${esc(s.url)}" data-track="sister-morswitch" data-i18n="sister.btn" target="_blank" rel="noopener">Open ${esc(s.name)} &rarr;</a>
  </div>`;
}

function renderNewsletterBox(monetization) {
  const nl = monetization.newsletter;
  if (!nl?.enabled) return '';
  return `
  <section class="newsletter-box">
    <div>
      <span class="badge badge-green" style="margin-bottom:8px" data-i18n="nl.tag">FREE WEEKLY RADAR</span>
      <h2 data-i18n="nl.title">${esc(nl.title)}</h2>
      <p data-i18n="nl.desc">${esc(nl.description)}</p>
    </div>
    <form class="newsletter-form" action="${esc(nl.formAction || '')}" method="POST">
      <input type="email" name="email" required placeholder="${esc(nl.placeholder)}" aria-label="Email address" />
      <button type="submit" class="btn btn-primary" data-i18n="nl.btn">${esc(nl.buttonText)}</button>
      <div class="newsletter-msg" aria-live="polite"></div>
    </form>
  </section>`;
}

function renderAffiliatesSection(monetization, title = 'Recommended Stack to Cut AI & Billing Costs') {
  const cards = monetization.affiliates
    .map(
      (a) => `
      <div class="aff-card">
        <div>
          <span class="badge badge-blue">${esc(a.badge)}</span>
          <h3>${esc(a.name)}</h3>
          <p>${esc(a.description)}</p>
        </div>
        <a class="btn btn-outline" href="${esc(a.url)}" data-track="aff-${esc(a.id)}" target="_blank" rel="noopener sponsored">${esc(a.ctaText)} &rarr;</a>
      </div>`
    )
    .join('');

  return `
  <section class="section">
    <div class="section-head">
      <h2 data-i18n="aff.title">${esc(title)}</h2>
      <p data-i18n="aff.sub">High-relevance developer &amp; billing infrastructure — partner links keep our daily pricing feeds free.</p>
    </div>
    <div class="grid-4">${cards}</div>
  </section>`;
}

function renderCalculatorWidget({ defaultModelId, defaultWorkflow, workflows, paymentProviders }) {
  const d = defaultWorkflow.defaults;
  const presetPills = workflows
    .map(
      (w) =>
        `<button type="button" class="preset-pill${w.slug === defaultWorkflow.slug ? ' active' : ''}" data-workflow="${esc(w.slug)}">${esc(w.shortTitle)}</button>`
    )
    .join('');

  const payOptions = paymentProviders
    .map((p) => `<option value="${esc(p.id)}">${esc(p.name)} — ${esc(p.note)}</option>`)
    .join('');

  return `
  <div id="tm-calc" data-default-model="${esc(defaultModelId)}">
    <div class="presets-bar">${presetPills}</div>
    <div class="calc-layout">
      <div class="card">
        <div class="field">
          <label for="calc-model"><span data-i18n="calc.model">LLM Model (Live API Pricing)</span><span class="badge badge-green" data-i18n="calc.live">Live Feed</span></label>
          <select id="calc-model"></select>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="calc-users" data-i18n="calc.users">Paying Users / Seats</label>
            <input id="calc-users" type="number" min="1" value="${d.users}" />
          </div>
          <div class="field">
            <label for="calc-runs" data-i18n="calc.runs">Agent Runs / User / Mo</label>
            <input id="calc-runs" type="number" min="1" value="${d.runsPerUserPerMonth}" />
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="calc-turns" data-i18n="calc.turns">Agent Turns / Run</label>
            <input id="calc-turns" type="number" min="1" value="${d.turnsPerRun}" />
          </div>
          <div class="field">
            <label for="calc-price" data-i18n="calc.price">SaaS Price ($/user/mo)</label>
            <input id="calc-price" type="number" min="0" step="1" value="${d.saasPrice}" />
          </div>
        </div>
        <div class="field-row">
          <div class="field">
            <label for="calc-in-tokens" data-i18n="calc.inTok">Input Tokens / Turn</label>
            <input id="calc-in-tokens" type="number" min="100" step="500" value="${d.inputTokensPerTurn}" />
          </div>
          <div class="field">
            <label for="calc-out-tokens" data-i18n="calc.outTok">Output Tokens / Turn</label>
            <input id="calc-out-tokens" type="number" min="50" step="100" value="${d.outputTokensPerTurn}" />
          </div>
        </div>
        <div class="field">
          <label for="calc-cache"><span data-i18n="calc.cache">Prompt Cache Hit Rate</span><span id="calc-cache-val" class="mono">${Math.round(d.cacheHitRate * 100)}%</span></label>
          <input id="calc-cache" type="range" min="0" max="95" step="5" value="${Math.round(d.cacheHitRate * 100)}" />
        </div>
        <div class="toggle-row">
          <div>
            <strong data-i18n="calc.batchTitle">Batch API Mode (~50% Off)</strong>
            <div style="font-size:0.76rem;color:var(--text-soft)" data-i18n="calc.batchSub">For async pSEO, enrichment &amp; overnight jobs</div>
          </div>
          <input id="calc-batch" type="checkbox" ${d.useBatch ? 'checked' : ''} style="width:18px;height:18px" />
        </div>
        <div class="field" style="margin-bottom:0">
          <label for="calc-payment" data-i18n="calc.pay">Payment Gateway / Merchant of Record</label>
          <select id="calc-payment">${payOptions}</select>
        </div>
      </div>

      <div class="card">
        <div class="kpi-grid">
          <div class="kpi">
            <div class="kpi-label" data-i18n="kpi.api">Monthly LLM API Spend</div>
            <div class="kpi-value mono" id="out-api-cost">$0</div>
            <div class="kpi-sub" id="out-api-sub">—</div>
          </div>
          <div class="kpi">
            <div class="kpi-label" data-i18n="kpi.profit">Monthly Net Gross Profit</div>
            <div class="kpi-value mono" id="out-net-profit">$0</div>
            <div class="kpi-sub" id="out-net-sub">—</div>
          </div>
          <div class="kpi">
            <div class="kpi-label" data-i18n="kpi.margin">SaaS Gross Margin</div>
            <div class="kpi-value mono" id="out-margin">0%</div>
            <div class="kpi-sub" data-i18n="kpi.marginSub">After API + Payment Fees</div>
          </div>
          <div class="kpi">
            <div class="kpi-label" data-i18n="kpi.power">5x Power-User Net</div>
            <div class="kpi-value mono" id="out-power-user">$0</div>
            <div class="kpi-sub" id="out-power-sub">—</div>
          </div>
        </div>

        <div class="bar-wrap">
          <div class="stacked-bar">
            <div class="bar-margin" id="bar-margin" style="width:70%"></div>
            <div class="bar-api" id="bar-api" style="width:20%"></div>
            <div class="bar-fee" id="bar-fee" style="width:10%"></div>
          </div>
          <div class="bar-legend">
            <span><i class="dot" style="background:var(--green)"></i><span data-i18n="bar.margin">Net Gross Margin</span></span>
            <span><i class="dot" style="background:var(--accent)"></i><span data-i18n="bar.api">LLM API Cost</span></span>
            <span><i class="dot" style="background:var(--purple)"></i><span data-i18n="bar.fee">Payment / MoR Fees</span></span>
          </div>
        </div>

        <div id="out-alert"></div>

        <div style="margin-top:16px">
          <div style="font-size:0.8rem;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--text-soft);margin-bottom:6px" data-i18n="calc.savingsTitle">
            Smart Savings Finder (Switch &amp; Save Yearly)
          </div>
          <div id="out-savings"></div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:18px">
          <button type="button" class="btn btn-outline" id="btn-export-csv" data-i18n="btn.csv">Download CSV Budget (Free)</button>
          <a class="btn btn-dark" id="btn-open-proposal" href="/proposal/" data-i18n="btn.proposal">Generate Client Proposal PDF &rarr;</a>
        </div>
      </div>
    </div>
  </div>`;
}

function renderLayout({ title, description, canonicalPath, bodyHtml, monetization, syncedDate, jsonLd = [] }) {
  const domain = monetization.site.domain.replace(/\/+$/, '');
  const canonical = `${domain}${canonicalPath}`;
  const ldScripts = jsonLd
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join('\n  ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${esc(canonical)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${esc(canonical)}" />
  <link rel="stylesheet" href="/assets/style.css" />
  ${monetization.ads?.enabled && monetization.ads?.adsenseClientId && !monetization.ads.adsenseClientId.includes('XXXX') ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(monetization.ads.adsenseClientId)}" crossorigin="anonymous"></script>` : ''}
  ${ldScripts}
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/">
        <span class="brand-mark">TM</span>
        <span>${esc(monetization.site.name)}</span>
      </a>
      <nav class="nav-links">
        <a href="/#calculator" data-i18n="nav.calc">Calculator</a>
        <a href="/price-drops/" data-i18n="nav.radar">Price Radar</a>
        <a href="/proposal/" data-i18n="nav.proposal">Client PDF Studio</a>
        <a href="/#comparisons" data-i18n="nav.compare">Comparisons</a>
        <a href="/#workflows" data-i18n="nav.workflows">Agent Budgets</a>
        <a href="/saas-margin/" data-i18n="nav.saas">SaaS &amp; MoR</a>
      </nav>
      <div class="header-right">
        <select id="lang-switch" class="lang-switch" aria-label="Language">
          ${LANG_OPTIONS_HTML}
        </select>
        <span class="badge badge-green">Synced ${esc(syncedDate)}</span>
      </div>
    </div>
  </header>

  <main class="container">
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container footer-grid">
      <div style="max-width:740px">
        <strong>${esc(monetization.site.name)}</strong> — ${esc(monetization.site.tagline)}
        <div style="margin-top:4px">${esc(monetization.disclosure?.pricingDisclaimer || monetization.site.lastUpdatedNote)}</div>
        ${monetization.disclosure?.affiliateNotice ? `<div style="margin-top:6px;font-size:0.78rem;color:var(--text-soft)">${esc(monetization.disclosure.affiliateNotice)}</div>` : ''}
      </div>
      <div style="display:flex;gap:16px;flex-wrap:wrap">
        <a href="/price-drops/" data-i18n="nav.radar">Price Drop Radar</a>
        <a href="/proposal/" data-i18n="nav.proposal">Client PDF Studio</a>
        <a href="/saas-margin/" data-i18n="nav.saas">SaaS Margin &amp; MoR</a>
        <a href="/legal/#terms" data-i18n="footer.terms">Terms</a>
        <a href="/legal/#privacy" data-i18n="footer.privacy">Privacy</a>
        <a href="/legal/#disclosure" data-i18n="footer.disclosure">Disclosure</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="/sitemap.xml">Sitemap</a>
      </div>
    </div>
  </footer>

  <script src="/assets/i18n.js" defer></script>
  <script src="/assets/app.js" defer></script>
  ${monetization.analytics?.cloudflareBeaconToken ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${JSON.stringify({ token: monetization.analytics.cloudflareBeaconToken })}'></script>` : ''}
</body>
</html>`;
}

async function writePage(relPath, html) {
  const full = path.join(DIST, relPath);
  await fs.mkdir(path.dirname(full), { recursive: true });
  await fs.writeFile(full, html, 'utf8');
}

function buildComparisonPairs(featured) {
  const byProvider = new Map();
  for (const m of featured) {
    if (!byProvider.has(m.providerKey)) byProvider.set(m.providerKey, []);
    if (byProvider.get(m.providerKey).length < 2) {
      byProvider.get(m.providerKey).push(m);
    }
  }
  const reps = Array.from(byProvider.values()).flat();
  const pairs = [];
  const seen = new Set();

  for (let i = 0; i < reps.length; i++) {
    for (let j = i + 1; j < reps.length; j++) {
      const a = reps[i];
      const b = reps[j];
      if (a.providerKey === b.providerKey) continue;
      const slug = `${a.slug}-vs-${b.slug}`;
      if (seen.has(slug)) continue;
      seen.add(slug);
      pairs.push({ a, b, slug });
      if (pairs.length >= 32) return pairs;
    }
  }
  return pairs;
}

async function main() {
  const [modelsRaw, historyRaw, workflowsRaw, monetizationRaw] = await Promise.all([
    fs.readFile(path.join(ROOT, 'data', 'models.json'), 'utf8'),
    fs.readFile(path.join(ROOT, 'data', 'history-index.json'), 'utf8'),
    fs.readFile(path.join(ROOT, 'config', 'workflows.json'), 'utf8'),
    fs.readFile(path.join(ROOT, 'config', 'monetization.json'), 'utf8')
  ]);

  const catalog = JSON.parse(modelsRaw);
  const historyIndex = JSON.parse(historyRaw);
  const workflows = JSON.parse(workflowsRaw);
  const monetization = JSON.parse(monetizationRaw);
  const syncedDate = catalog.syncedAt.slice(0, 10);
  const domain = monetization.site.domain.replace(/\/+$/, '');
  const defaultPay = monetization.paymentProviders[0];

  const models = catalog.models;
  const featuredSet = new Set(catalog.featuredIds);
  const featured = models.filter((m) => featuredSet.has(m.id));
  const pairs = buildComparisonPairs(featured);

  await fs.rm(DIST, { recursive: true, force: true });
  await fs.mkdir(path.join(DIST, 'assets'), { recursive: true });
  await fs.mkdir(path.join(DIST, 'data'), { recursive: true });

  await fs.writeFile(path.join(DIST, 'assets', 'style.css'), CSS_CONTENT, 'utf8');
  await fs.writeFile(path.join(DIST, 'assets', 'i18n.js'), I18N_JS_CONTENT, 'utf8');
  await fs.writeFile(path.join(DIST, 'assets', 'app.js'), CLIENT_JS_CONTENT, 'utf8');
  await fs.writeFile(
    path.join(DIST, 'data', 'models-client.json'),
    JSON.stringify({
      syncedAt: catalog.syncedAt,
      featuredIds: catalog.featuredIds,
      models,
      workflows,
      paymentProviders: monetization.paymentProviders,
      proExport: monetization.proExport
    }),
    'utf8'
  );

  const sitemapUrls = [];
  const llmsLines = [
    `# ${monetization.site.name}`,
    `> ${monetization.site.tagline}`,
    `> Live pricing synced: ${catalog.syncedAt} (${models.length} paid API models across ${new Set(models.map((m) => m.providerKey)).size} providers; ${historyIndex.snapshotDaysTracked} day(s) of historical price snapshots).`,
    '',
    '## Core Tools & Radar',
    `- [AI Agent API Cost & SaaS Margin Calculator](${domain}/)`,
    `- [LLM Price Drop & New Release Radar](${domain}/price-drops/)`,
    `- [Client AI Cost Proposal PDF Generator](${domain}/proposal/)`,
    `- [AI SaaS Payment & MoR Fee Comparison](${domain}/saas-margin/)`,
    '',
    '## Agent Workflow Cost Guides'
  ];

  // 1. Home Page
  const defaultModel = featured[0] || models[0];
  const homeBody = `
    <section class="hero" id="calculator">
      <div class="hero-meta">
        <span class="badge badge-blue">${models.length} Live Paid Models</span>
        <span class="badge badge-green">${models.filter((m) => m.hasExactCache).length} Exact Cache Rates</span>
        <span class="badge badge-amber">${models.filter((m) => m.longContextWarning).length} Long-Context Price Cliffs Tracked</span>
      </div>
      <h1 data-i18n="hero.title">Calculate Real AI Agent API Costs &amp; SaaS Gross Margins</h1>
      <p class="lead" data-i18n="hero.lead">
        Most token calculators ignore multi-turn agent loops, exact prompt cache read discounts, long-context price cliffs, and payment fees. Simulate your true monthly burn, stress-test 5x power users, and export client-ready PDF cost proposals.
      </p>
      ${renderSponsorBanner(monetization)}
      ${renderCalculatorWidget({
        defaultModelId: defaultModel.id,
        defaultWorkflow: workflows[0],
        workflows,
        paymentProviders: monetization.paymentProviders
      })}
    </section>

    ${renderNewsletterBox(monetization)}
    ${renderAffiliatesSection(monetization)}

    <section class="section" id="workflows">
      <div class="section-head">
        <h2 data-i18n="wf.title">AI Agent Workflow Cost Benchmarks</h2>
        <p data-i18n="wf.sub">Pre-built multi-turn unit economics templates for the highest-volume production AI workloads.</p>
      </div>
      <div class="link-grid">
        ${workflows
          .map(
            (w) => `
          <a class="link-tile" href="/workflows/${esc(w.slug)}/">
            <span class="badge badge-muted">${esc(w.category)}</span>
            <div class="tile-title" style="margin-top:6px">${esc(w.title)}</div>
            <div class="tile-meta">${w.defaults.turnsPerRun} turns/run · ${Math.round(w.defaults.cacheHitRate * 100)}% cache · $${w.defaults.saasPrice}/mo SaaS</div>
          </a>`
          )
          .join('')}
      </div>
    </section>

    <section class="section" id="comparisons">
      <div class="section-head">
        <h2 data-i18n="cmp.title">Head-to-Head Model Cost Comparisons</h2>
        <p data-i18n="cmp.sub">Compare exact input/output rates, prompt cache savings, and yearly budget deltas across top providers.</p>
      </div>
      <div class="link-grid">
        ${pairs
          .slice(0, 18)
          .map(
            (p) => `
          <a class="link-tile" href="/compare/${esc(p.slug)}/">
            <div class="tile-title">${esc(p.a.name)} vs ${esc(p.b.name)}</div>
            <div class="tile-meta mono">$${p.a.blendedPer1M} vs $${p.b.blendedPer1M} / 1M blended</div>
          </a>`
          )
          .join('')}
      </div>
    </section>

    ${renderSisterSiteBanner(monetization)}

    <section class="section" id="directory">
      <div class="section-head">
        <h2 data-i18n="dir.title">Live LLM API Pricing Directory (${models.length} Models)</h2>
        <p id="tbl-count">Loading models...</p>
      </div>
      <div class="table-controls">
        <input id="tbl-search" type="text" data-i18n-placeholder="dir.search" placeholder="Search model or provider (e.g. deepseek, gpt, qwen, claude)..." style="flex:1;min-width:240px" />
        <select id="tbl-provider"><option value="" data-i18n="dir.allProv">All Providers</option></select>
        <select id="tbl-tier">
          <option value="" data-i18n="dir.allTier">All Price Tiers</option>
          <option value="ultra-value">Ultra-Value (&lt;$0.30/1M)</option>
          <option value="value">Value ($0.30–$1.20)</option>
          <option value="balanced">Balanced ($1.20–$4.50)</option>
          <option value="frontier">Frontier (&gt;$4.50)</option>
        </select>
        <select id="tbl-sort">
          <option value="recent">Sort: Newest First</option>
          <option value="cheapest">Sort: Cheapest Blended</option>
          <option value="expensive">Sort: Most Expensive</option>
          <option value="context">Sort: Largest Context</option>
        </select>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th data-i18n="th.model">Model</th>
              <th data-i18n="th.in">Input / 1M</th>
              <th data-i18n="th.out">Output / 1M</th>
              <th data-i18n="th.blend">Blended (3:1)</th>
              <th data-i18n="th.cache">Cache Read</th>
              <th data-i18n="th.ctx">Context</th>
              <th data-i18n="th.tier">Tier</th>
            </tr>
          </thead>
          <tbody id="models-tbody"></tbody>
        </table>
      </div>
    </section>
  `;

  await writePage(
    'index.html',
    renderLayout({
      title: `AI Agent API Cost & SaaS Margin Calculator (${models.length} Live Models) | ${monetization.site.name}`,
      description: `Compare live API pricing across ${models.length} LLMs, exact prompt caching discounts, Batch API savings, and AI SaaS gross margins after MoR/Stripe fees.`,
      canonicalPath: '/',
      bodyHtml: homeBody,
      monetization,
      syncedDate,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: monetization.site.name,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Web',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          description: monetization.site.tagline
        }
      ]
    })
  );
  sitemapUrls.push({ loc: `${domain}/`, priority: '1.0' });

  // 2. Price Drop & New Releases Radar Page (/price-drops/)
  const dropsTableHtml =
    historyIndex.priceDrops.length > 0
      ? historyIndex.priceDrops
          .map(
            (d) => `
          <tr>
            <td><strong>${esc(d.provider)} ${esc(d.name)}</strong></td>
            <td class="mono">$${d.oldBlended}</td>
            <td class="mono"><strong>$${d.newBlended}</strong></td>
            <td><span class="badge badge-green">-${d.dropPct}%</span></td>
            <td class="mono">${esc(d.sinceDate)}</td>
          </tr>`
          )
          .join('')
      : `<tr><td colspan="5" style="color:var(--text-muted);white-space:normal;line-height:1.6">Daily historical archiving started on <strong>${esc(historyIndex.firstSnapshotDate)}</strong> (${historyIndex.snapshotDaysTracked} snapshot day recorded so far). As daily cron runs accumulate snapshots in <code>data/history/</code>, every &ge;3% price cut automatically surfaces here.</td></tr>`;

  const priceDropsBody = `
    <section class="hero">
      <div class="breadcrumb"><a href="/">Home</a> / Price Drop &amp; New Releases Radar</div>
      <div class="hero-meta">
        <span class="badge badge-green">Tracking ${models.length} Models Daily</span>
        <span class="badge badge-blue">Archive Since ${esc(historyIndex.firstSnapshotDate)} (${historyIndex.snapshotDaysTracked}d)</span>
      </div>
      <h1>LLM API Price Drop &amp; New Release Radar</h1>
      <p class="lead">
        Track daily token price cuts, newly launched frontier &amp; value models, and median market pricing across all four intelligence tiers. Bookmark or subscribe for Friday margin alerts.
      </p>
    </section>

    <section class="grid-4" style="margin-bottom:26px">
      ${historyIndex.tierStats
        .map(
          (t) => `
        <div class="card">
          <div style="font-size:0.76rem;color:var(--text-soft);font-weight:700;text-transform:uppercase">${esc(t.tier)} Tier (${t.count})</div>
          <div class="mono" style="font-size:1.5rem;font-weight:800;margin-top:4px">$${t.median}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">Median blended / 1M · Range $${t.min}–$${t.max}</div>
        </div>`
        )
        .join('')}
    </section>

    <section class="section">
      <div class="section-head">
        <h2>Detected API Price Cuts (Historical Diff)</h2>
        <p>Compared against archive baseline (${esc(historyIndex.comparedAgainstDate)}).</p>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Model</th>
              <th>Previous Blended / 1M</th>
              <th>Current Blended / 1M</th>
              <th>Price Cut</th>
              <th>Baseline Date</th>
            </tr>
          </thead>
          <tbody>${dropsTableHtml}</tbody>
        </table>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>15 Newest Paid API Models on the Market</h2>
        <p>Fresh endpoints sorted by provider launch timestamp — capture early-mover cost savings before competitors migrate.</p>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Model</th>
              <th>Launch Date</th>
              <th>Input / 1M</th>
              <th>Output / 1M</th>
              <th>Blended (3:1)</th>
              <th>Cache Read</th>
            </tr>
          </thead>
          <tbody>
            ${historyIndex.recentReleases
              .map(
                (r) => `
              <tr>
                <td>${r.hasPage ? `<a href="/models/${esc(r.slug)}/"><strong>${esc(r.provider)} ${esc(r.name)}</strong></a>` : `<strong>${esc(r.provider)} ${esc(r.name)}</strong>`}</td>
                <td class="mono">${esc(r.createdDate)}</td>
                <td class="mono">$${r.inputPer1M}</td>
                <td class="mono">$${r.outputPer1M}</td>
                <td class="mono"><strong>$${r.blendedPer1M}</strong></td>
                <td>${r.cacheDiscountPct ? `<span class="badge badge-green">-${r.cacheDiscountPct}%</span>` : '<span class="badge badge-muted">N/A</span>'}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </section>

    ${renderNewsletterBox(monetization)}
    ${renderAffiliatesSection(monetization)}
  `;

  await writePage(
    'price-drops/index.html',
    renderLayout({
      title: `LLM API Price Drop Tracker & New Model Radar (${syncedDate}) | ${monetization.site.name}`,
      description: `Live daily tracker for LLM API price drops, newly launched AI models, and median token pricing across ${models.length} paid models.`,
      canonicalPath: '/price-drops/',
      bodyHtml: priceDropsBody,
      monetization,
      syncedDate
    })
  );
  sitemapUrls.push({ loc: `${domain}/price-drops/`, priority: '0.9' });

  // 3. Free White-Label Client Proposal PDF Studio (/proposal/)
  const pro = monetization.proExport;
  const openRouterAff = monetization.affiliates.find((a) => a.id === 'openrouter') || monetization.affiliates[0];
  const creemAff = monetization.affiliates.find((a) => a.id === 'creem') || monetization.affiliates[1];
  const proposalBody = `
    <section class="hero no-print">
      <div class="breadcrumb"><a href="/">Home</a> / Client Proposal PDF Studio</div>
      <div class="hero-meta">
        <span class="badge badge-blue">A4 Print-Ready PDF Generator</span>
        <span id="pro-status-badge" class="badge badge-green">100% FREE · NO WATERMARK</span>
      </div>
      <h1 data-i18n="prop.title">Free White-Label AI Cost &amp; SaaS Margin Proposal Studio</h1>
      <p class="lead" data-i18n="prop.lead">
        Generate an executive-ready, watermark-free A4 PDF budget &amp; 5x power-user stress-test proposal for your client or board. Completely free, zero sign-up, runs 100% locally in your browser.
      </p>
    </section>

    <div id="tm-proposal-studio" class="proposal-layout">
      <div class="card no-print">
        <h3 style="margin:0 0 12px" data-i18n="prop.s1">1. Branding &amp; White-Label</h3>
        <div class="field">
          <label for="prop-agency" data-i18n="prop.agency">Your Agency / Company Name</label>
          <input id="prop-agency" type="text" value="Apex AI Engineering" />
        </div>
        <div class="field">
          <label for="prop-client" data-i18n="prop.client">Client / Stakeholder Name</label>
          <input id="prop-client" type="text" value="Acme SaaS Inc." />
        </div>
        <div class="field">
          <label for="prop-title" data-i18n="prop.docTitle">Proposal Title</label>
          <input id="prop-title" type="text" value="AI Agent Unit Economics & Monthly API Budget" />
        </div>
        <div class="field">
          <label for="prop-color" data-i18n="prop.color">Brand Accent Color</label>
          <input id="prop-color" type="color" value="#2563eb" />
        </div>

        <hr style="border:none;border-top:1px solid var(--border);margin:16px 0" />
        <h3 style="margin:0 0 12px" data-i18n="prop.s2">2. Workload Parameters</h3>
        <div class="field">
          <label for="prop-model">Primary LLM Model</label>
          <select id="prop-model"></select>
        </div>
        <div class="field">
          <label for="prop-pay">Payment / MoR Provider</label>
          <select id="prop-pay"></select>
        </div>
        <div class="field-row">
          <div class="field"><label for="prop-users">Users</label><input id="prop-users" type="number" min="1" value="100" /></div>
          <div class="field"><label for="prop-price">SaaS $/mo</label><input id="prop-price" type="number" min="0" value="29" /></div>
        </div>
        <div class="field-row">
          <div class="field"><label for="prop-runs">Runs/User/Mo</label><input id="prop-runs" type="number" min="1" value="120" /></div>
          <div class="field"><label for="prop-turns">Turns/Run</label><input id="prop-turns" type="number" min="1" value="8" /></div>
        </div>
        <div class="field-row">
          <div class="field"><label for="prop-in">In Tok/Turn</label><input id="prop-in" type="number" min="100" value="24000" /></div>
          <div class="field"><label for="prop-out">Out Tok/Turn</label><input id="prop-out" type="number" min="50" value="1200" /></div>
        </div>
        <div class="field-row">
          <div class="field"><label for="prop-cache">Cache Hit %</label><input id="prop-cache" type="number" min="0" max="95" value="75" /></div>
          <div class="field" style="display:flex;align-items:flex-end;padding-bottom:8px">
            <label style="margin:0;gap:8px;cursor:pointer"><input id="prop-batch" type="checkbox" /> Batch API (-50%)</label>
          </div>
        </div>

        <hr style="border:none;border-top:1px solid var(--border);margin:16px 0" />
        <h3 style="margin:0 0 8px" data-i18n="prop.s3">3. Export Free White-Label PDF</h3>
        <div style="display:flex;flex-direction:column;gap:8px">
          <button type="button" id="btn-print-pdf" class="btn btn-dark" data-i18n="prop.print">Print / Save as A4 PDF (Free)</button>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            <button type="button" id="btn-download-json" class="btn btn-outline" data-i18n="prop.export">Export JSON</button>
            <button type="button" id="btn-import-json" class="btn btn-outline" data-i18n="prop.import">Import JSON</button>
            <input id="prop-import-file" type="file" accept="application/json" style="display:none" />
          </div>
        </div>
        <div style="margin-top:14px;padding:12px;border-radius:8px;background:var(--surface-muted);border:1px solid var(--border);font-size:0.8rem;color:var(--text-muted)">
          <strong data-i18n="prop.stack">Recommended Production Stack:</strong>
          <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px">
            ${openRouterAff ? `<a class="btn btn-primary" href="${esc(openRouterAff.url)}" data-track="proposal-aff-${esc(openRouterAff.id)}" target="_blank" rel="noopener sponsored">${esc(openRouterAff.ctaText)} &rarr;</a>` : ''}
            ${creemAff ? `<a class="btn btn-outline" href="${esc(creemAff.url)}" data-track="proposal-aff-${esc(creemAff.id)}" target="_blank" rel="noopener sponsored">${esc(creemAff.ctaText)} &rarr;</a>` : ''}
          </div>
        </div>
      </div>

      <article class="proposal-sheet">
        <div id="doc-header" class="proposal-header">
          <div>
            <div id="doc-agency" style="font-weight:800;font-size:0.95rem;text-transform:uppercase;letter-spacing:0.06em">Apex AI Engineering</div>
            <h2 id="doc-title" style="margin:6px 0 4px;font-size:1.55rem;letter-spacing:-0.02em">AI Agent Unit Economics &amp; Monthly API Budget</h2>
            <div id="doc-client" style="font-size:0.86rem;color:var(--text-muted)">Prepared for: Acme SaaS Inc.</div>
          </div>
          <span class="badge badge-green">Live Rates · ${esc(syncedDate)}</span>
        </div>

        <div class="grid-4" style="margin-bottom:20px">
          <div class="kpi"><div class="kpi-label">Gross Revenue</div><div class="kpi-value mono" id="doc-k-rev">$0</div></div>
          <div class="kpi"><div class="kpi-label">LLM API Spend</div><div class="kpi-value mono" id="doc-k-api">$0</div></div>
          <div class="kpi"><div class="kpi-label">Payment Fees</div><div class="kpi-value mono" id="doc-k-pay">$0</div></div>
          <div class="kpi"><div class="kpi-label">Net Margin</div><div class="kpi-value mono" id="doc-k-margin">0%</div></div>
        </div>

        <div style="padding:12px 14px;background:var(--surface-muted);border-radius:8px;font-size:0.86rem;margin-bottom:22px">
          <strong>Selected Stack:</strong> <span id="doc-model-summary">—</span>
        </div>

        <h3 style="margin:0 0 10px;font-size:1.05rem">1. Cohort Stress-Test (Average vs. Heavy Power Users)</h3>
        <div class="table-wrap" style="margin-bottom:22px">
          <table>
            <thead>
              <tr><th>Usage Tier</th><th>API Cost / User</th><th>Pay Fee / User</th><th>Net Profit / User</th><th>Margin</th><th>Status</th></tr>
            </thead>
            <tbody id="doc-stress-rows"></tbody>
          </table>
        </div>

        <h3 style="margin:0 0 10px;font-size:1.05rem">2. Recommended 80/20 Hybrid Routing Cost-Down Options</h3>
        <p style="margin:0 0 10px;font-size:0.84rem;color:var(--text-muted)">
          Routing 80% of deterministic/extraction turns to a lower-cost model while retaining the primary model for complex reasoning preserves output quality while expanding margin:
        </p>
        <div class="table-wrap" style="margin-bottom:22px">
          <table>
            <thead>
              <tr><th>Proposed 80/20 Cascade</th><th>New Monthly API Spend</th><th>Projected Margin</th><th>Annual Savings</th></tr>
            </thead>
            <tbody id="doc-alt-rows"></tbody>
          </table>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:28px;padding-top:18px;border-top:1px solid var(--border);font-size:0.82rem;color:var(--text-soft)">
          <div><strong>Prepared By:</strong> ___________________________</div>
          <div><strong>Client Approval:</strong> ________________________</div>
        </div>

        <div id="doc-watermark" class="proposal-watermark hidden">
          <span>Generated via TokenMargin (${esc(domain)})</span>
          <span>100% Free White-Label Export</span>
        </div>
      </article>
    </div>
  `;

  await writePage(
    'proposal/index.html',
    renderLayout({
      title: `AI Cost & SaaS Margin Client Proposal PDF Generator | ${monetization.site.name}`,
      description: `Build white-label A4 PDF LLM budget proposals with 5x power-user stress tests and 80/20 model routing savings tables.`,
      canonicalPath: '/proposal/',
      bodyHtml: proposalBody,
      monetization,
      syncedDate
    })
  );
  sitemapUrls.push({ loc: `${domain}/proposal/`, priority: '0.9' });

  // 4. Individual Featured Model Pages (/models/<slug>/)
  llmsLines.push('', '## Featured Model Pricing Pages');
  for (const m of featured) {
    const relatedComparisons = pairs.filter((p) => p.a.id === m.id || p.b.id === m.id).slice(0, 6);
    const cheaperAlts = featured
      .filter((alt) => alt.id !== m.id && alt.blendedPer1M < m.blendedPer1M)
      .sort((x, y) => y.blendedPer1M - x.blendedPer1M)
      .slice(0, 4);

    const wfRows = workflows
      .map((w) => {
        const res = calcWorkflowCost(m, w, defaultPay);
        return `
        <tr>
          <td><a href="/workflows/${esc(w.slug)}/"><strong>${esc(w.shortTitle)}</strong></a></td>
          <td class="mono">${fmtTokens(res.totalIn + res.totalOut)}</td>
          <td class="mono"><strong>${fmtUSD(res.apiCost)}/mo</strong></td>
          <td class="mono">$${w.defaults.saasPrice}/mo (${w.defaults.users} users)</td>
          <td class="mono" style="color:${res.marginPct >= 70 ? 'var(--green)' : res.marginPct >= 40 ? 'var(--amber)' : 'var(--red)'};font-weight:700">${res.marginPct.toFixed(1)}%</td>
        </tr>`;
      })
      .join('');

    const faqItems = [
      {
        q: `How much does ${m.provider} ${m.name} API cost per 1 million tokens?`,
        a: `${m.provider} ${m.name} costs $${m.inputPer1M} per 1M input tokens and $${m.outputPer1M} per 1M output tokens (blended 3:1 rate: $${m.blendedPer1M}/1M) as of ${syncedDate}.`
      },
      {
        q: `Does ${m.name} support prompt caching or Batch API discounts?`,
        a: m.hasExactCache
          ? `Yes — cached input reads drop to $${m.cacheReadPer1M}/1M tokens (a ${m.cacheDiscountPct}% discount off standard input). Batch/async pricing is estimated at $${m.batchInputPer1M}/1M input and $${m.batchOutputPer1M}/1M output.`
          : `Standard cached read pricing is not explicitly listed in the live feed for this endpoint. Batch/async processing can typically reduce compute spend by ~50% where supported.`
      },
      {
        q: `Is ${m.name} profitable for a $29/mo AI SaaS product?`,
        a: `It depends on turns per task and prompt cache hit rate. Use the calculator above to stress-test 5x power users after deducting Creem (3.9%+$0.40) or Stripe (~5.6%+$0.30) fees.`
      }
    ];

    const bodyHtml = `
      <section class="hero">
        <div class="breadcrumb"><a href="/">Home</a> / <a href="/#directory">Models</a> / ${esc(m.provider)} ${esc(m.name)}</div>
        <div class="hero-meta">
          <span class="badge badge-blue">${esc(m.provider)}</span>
          <span class="badge badge-muted">${esc(m.tier)} tier</span>
          <span class="badge badge-green">Context: ${fmtTokens(m.contextLength)}</span>
          ${m.hasExactCache ? `<span class="badge badge-green">Cache Read: -${m.cacheDiscountPct}%</span>` : ''}
          ${m.longContextWarning ? `<span class="badge badge-amber">Long-Context Cliff &gt; ${fmtTokens(m.longContextWarning.thresholdTokens)}</span>` : ''}
        </div>
        <h1>${esc(m.provider)} ${esc(m.name)} API Pricing &amp; Cost Calculator</h1>
        <p class="lead">${esc(m.description || `Live token pricing, prompt caching discounts, and SaaS unit economics calculator for ${m.provider} ${m.name} (${m.id}).`)}</p>
      </section>

      <section class="grid-4" style="margin-bottom:24px">
        <div class="card">
          <div style="font-size:0.78rem;color:var(--text-soft);font-weight:700">INPUT / 1M TOKENS</div>
          <div class="mono" style="font-size:1.6rem;font-weight:800;margin-top:4px">$${m.inputPer1M}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">Batch: $${m.batchInputPer1M}/1M</div>
        </div>
        <div class="card">
          <div style="font-size:0.78rem;color:var(--text-soft);font-weight:700">OUTPUT / 1M TOKENS</div>
          <div class="mono" style="font-size:1.6rem;font-weight:800;margin-top:4px">$${m.outputPer1M}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">Batch: $${m.batchOutputPer1M}/1M</div>
        </div>
        <div class="card">
          <div style="font-size:0.78rem;color:var(--text-soft);font-weight:700">PROMPT CACHE READ</div>
          <div class="mono" style="font-size:1.6rem;font-weight:800;margin-top:4px;color:var(--green)">${m.hasExactCache ? `$${m.cacheReadPer1M}` : 'N/A'}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">${m.hasExactCache ? `${m.cacheDiscountPct}% off input` : 'Provider-dependent'}</div>
        </div>
        <div class="card">
          <div style="font-size:0.78rem;color:var(--text-soft);font-weight:700">BLENDED 3:1 RATE</div>
          <div class="mono" style="font-size:1.6rem;font-weight:800;margin-top:4px">$${m.blendedPer1M}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">Model ID: <span class="mono">${esc(m.id)}</span></div>
        </div>
      </section>

      ${
        m.longContextWarning
          ? `<div class="alert alert-warn"><strong>Long-Context Pricing Cliff Warning:</strong> Prompts exceeding <strong>${fmtTokens(m.longContextWarning.thresholdTokens)} tokens</strong> jump to <strong>$${m.longContextWarning.inputPer1M}/1M input</strong> and <strong>$${m.longContextWarning.outputPer1M}/1M output</strong>. Compact history before crossing this threshold.</div>`
          : ''
      }

      <section class="section">
        <div class="section-head">
          <h2>Interactive ${esc(m.name)} Monthly Cost &amp; SaaS Margin Simulator</h2>
          <p>Pre-loaded with live ${esc(m.provider)} rates — adjust agent turns, caching, and pricing below.</p>
        </div>
        ${renderCalculatorWidget({
          defaultModelId: m.id,
          defaultWorkflow: workflows[0],
          workflows,
          paymentProviders: monetization.paymentProviders
        })}
      </section>

      <section class="section">
        <div class="section-head">
          <h2>Real-World Monthly Cost Across 8 Agent Workloads</h2>
          <p>Calculated using each workload's realistic multi-turn loop count, cache rate, and Creem MoR billing.</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Agent Workload</th>
                <th>Monthly Tokens</th>
                <th>Est. API Spend</th>
                <th>Reference SaaS Plan</th>
                <th>Net Gross Margin</th>
              </tr>
            </thead>
            <tbody>${wfRows}</tbody>
          </table>
        </div>
      </section>

      ${
        relatedComparisons.length > 0
          ? `<section class="section">
              <div class="section-head">
                <h2>Compare ${esc(m.name)} Head-to-Head</h2>
                <p>See exact annual cost savings against competing frontier and value models.</p>
              </div>
              <div class="link-grid">
                ${relatedComparisons
                  .map(
                    (p) => `
                  <a class="link-tile" href="/compare/${esc(p.slug)}/">
                    <div class="tile-title">${esc(p.a.name)} vs ${esc(p.b.name)}</div>
                    <div class="tile-meta mono">$${p.a.blendedPer1M} vs $${p.b.blendedPer1M} / 1M</div>
                  </a>`
                  )
                  .join('')}
              </div>
            </section>`
          : ''
      }

      ${
        cheaperAlts.length > 0
          ? `<section class="section">
              <div class="section-head">
                <h2>Lower-Cost Alternatives to ${esc(m.name)}</h2>
                <p>Route high-volume or boilerplate agent steps to these models to expand SaaS gross margin.</p>
              </div>
              <div class="link-grid">
                ${cheaperAlts
                  .map(
                    (alt) => `
                  <a class="link-tile" href="/models/${esc(alt.slug)}/">
                    <div class="tile-title">${esc(alt.provider)} ${esc(alt.name)}</div>
                    <div class="tile-meta mono">$${alt.blendedPer1M}/1M · ${Math.round((1 - alt.blendedPer1M / m.blendedPer1M) * 100)}% cheaper</div>
                  </a>`
                  )
                  .join('')}
              </div>
            </section>`
          : ''
      }

      <section class="section faq-list">
        <div class="section-head"><h2>Frequently Asked Questions</h2></div>
        ${faqItems.map((f) => `<details open><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
      </section>

      ${renderNewsletterBox(monetization)}
      ${renderAffiliatesSection(monetization)}
    `;

    const canonicalPath = `/models/${m.slug}/`;
    await writePage(
      `models/${m.slug}/index.html`,
      renderLayout({
        title: `${m.provider} ${m.name} API Pricing Calculator ($${m.inputPer1M}/$${m.outputPer1M}) | ${monetization.site.name}`,
        description: `Calculate ${m.provider} ${m.name} API costs with exact prompt caching${m.hasExactCache ? ` (-${m.cacheDiscountPct}%)` : ''}, Batch API discounts, and AI SaaS gross margins. Updated ${syncedDate}.`,
        canonicalPath,
        bodyHtml,
        monetization,
        syncedDate,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqItems.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a }
            }))
          }
        ]
      })
    );
    sitemapUrls.push({ loc: `${domain}${canonicalPath}`, priority: '0.8' });
    llmsLines.push(`- [${m.provider} ${m.name} ($${m.inputPer1M} in / $${m.outputPer1M} out per 1M)](${domain}${canonicalPath})`);
  }

  // 5. Head-to-Head Comparison Pages (/compare/<a-vs-b>/)
  llmsLines.push('', '## Head-to-Head Model Comparisons');
  for (const pair of pairs) {
    const { a, b, slug } = pair;
    const cheaper = a.blendedPer1M <= b.blendedPer1M ? a : b;
    const pricier = a.blendedPer1M <= b.blendedPer1M ? b : a;
    const ratio = pricier.blendedPer1M / Math.max(0.0001, cheaper.blendedPer1M);
    const pctCheaper = Math.round((1 - cheaper.blendedPer1M / pricier.blendedPer1M) * 100);

    const wfStats = workflows.map((w) => {
      const ra = calcWorkflowCost(a, w, defaultPay);
      const rb = calcWorkflowCost(b, w, defaultPay);
      return { w, ra, rb, diffYear: Math.abs(ra.apiCost - rb.apiCost) * 12, winner: ra.apiCost <= rb.apiCost ? a : b };
    });
    const maxSavingsWf = [...wfStats].sort((x, y) => y.diffYear - x.diffYear)[0];
    const minSavingsWf = [...wfStats].sort((x, y) => x.diffYear - y.diffYear)[0];
    const outRatio = Math.max(a.outputPer1M, b.outputPer1M) / Math.max(0.0001, Math.min(a.outputPer1M, b.outputPer1M));
    const ctxWinner = a.contextLength >= b.contextLength ? a : b;
    const ctxLoser = a.contextLength >= b.contextLength ? b : a;
    const ctxRatio = ctxWinner.contextLength / Math.max(1, ctxLoser.contextLength);

    const wfCompRows = wfStats
      .map(({ w, ra, rb, diffYear, winner }) => `
        <tr>
          <td><a href="/workflows/${esc(w.slug)}/"><strong>${esc(w.shortTitle)}</strong></a></td>
          <td class="mono">${fmtUSD(ra.apiCost)}/mo</td>
          <td class="mono">${fmtUSD(rb.apiCost)}/mo</td>
          <td class="mono" style="color:var(--green);font-weight:700">${esc(winner.name)} saves ${fmtUSD(diffYear)}/yr</td>
        </tr>`)
      .join('');

    const cacheVerdict =
      a.hasExactCache && b.hasExactCache
        ? `${a.name} cuts cached input reads by ${a.cacheDiscountPct}% ($${a.cacheReadPer1M}/1M) versus ${b.name} at ${b.cacheDiscountPct}% ($${b.cacheReadPer1M}/1M). On multi-turn agents with 75%+ cache hit rates, cached read pricing dominates total monthly COGS.`
        : a.hasExactCache
        ? `${a.name} publishes an explicit ${a.cacheDiscountPct}% cached read rate ($${a.cacheReadPer1M}/1M), giving it a predictable margin advantage over ${b.name} on long-prefix agent conversations.`
        : b.hasExactCache
        ? `${b.name} publishes an explicit ${b.cacheDiscountPct}% cached read rate ($${b.cacheReadPer1M}/1M), giving it a predictable margin advantage over ${a.name} on repetitive system-prompt workflows.`
        : `Neither endpoint publishes an explicit cached-read tier in the live feed, so uncached input ($${a.inputPer1M} vs $${b.inputPer1M}/1M) and output ($${a.outputPer1M} vs $${b.outputPer1M}/1M) rates drive almost 100% of unit cost.`;

    const cliffVerdict =
      a.longContextWarning || b.longContextWarning
        ? `${a.longContextWarning ? `${a.name} triggers tiered surcharge above ${fmtTokens(a.longContextWarning.thresholdTokens)} tokens ($${a.longContextWarning.inputPer1M}/$${a.longContextWarning.outputPer1M} per 1M). ` : `${a.name} lists flat pricing across its ${fmtTokens(a.contextLength)} window. `}${b.longContextWarning ? `${b.name} triggers tiered surcharge above ${fmtTokens(b.longContextWarning.thresholdTokens)} tokens ($${b.longContextWarning.inputPer1M}/$${b.longContextWarning.outputPer1M} per 1M).` : `${b.name} lists flat pricing across its ${fmtTokens(b.contextLength)} window.`}`
        : `Neither ${a.name} (${fmtTokens(a.contextLength)}) nor ${b.name} (${fmtTokens(b.contextLength)}) lists a long-context surcharge cliff in the live feed${ctxRatio > 1.2 ? `, though ${ctxWinner.name} provides ${ctxRatio.toFixed(1)}x larger total context capacity` : ''}.`;

    const pairFaqs = [
      {
        q: `How much cheaper is ${cheaper.name} than ${pricier.name} for production AI agents?`,
        a: `On a 3:1 blended basis, ${cheaper.provider} ${cheaper.name} ($${cheaper.blendedPer1M}/1M) is ${pctCheaper}% cheaper (${ratio.toFixed(1)}x) than ${pricier.provider} ${pricier.name} ($${pricier.blendedPer1M}/1M). Across our 8 production workloads, annual savings peak at ${fmtUSD(maxSavingsWf.diffYear)}/yr on ${maxSavingsWf.w.shortTitle} and narrow to ${fmtUSD(minSavingsWf.diffYear)}/yr on ${minSavingsWf.w.shortTitle}.`
      },
      {
        q: `When should I keep ${pricier.name} instead of migrating 100% to ${cheaper.name}?`,
        a: `Keep ${pricier.name} for high-stakes reasoning, code synthesis, or complex multi-tool planning (~20% of turns), and cascade the remaining 80% of extraction, routing, and formatting turns to ${cheaper.name}. Output token rates differ by ${outRatio.toFixed(1)}x ($${a.outputPer1M} vs $${b.outputPer1M}/1M), so routing verbose generation steps yields the fastest margin lift.`
      }
    ];

    const bodyHtml = `
      <section class="hero">
        <div class="breadcrumb"><a href="/">Home</a> / <a href="/#comparisons">Comparisons</a> / ${esc(a.name)} vs ${esc(b.name)}</div>
        <div class="hero-meta">
          <span class="badge badge-green">${esc(cheaper.name)} is ${ratio >= 1.5 ? `${ratio.toFixed(1)}x cheaper` : `${pctCheaper}% cheaper`}</span>
          <span class="badge badge-muted">Synced ${esc(syncedDate)}</span>
        </div>
        <h1>${esc(a.provider)} ${esc(a.name)} vs ${esc(b.provider)} ${esc(b.name)}: API Cost &amp; Margin Comparison</h1>
        <p class="lead">
          Side-by-side token pricing, exact prompt cache discounts, context windows, and annual AI SaaS budget impact. Switching eligible workload turns from <strong>${esc(pricier.name)}</strong> to <strong>${esc(cheaper.name)}</strong> reduces blended token spend by <strong>${pctCheaper}%</strong>.
        </p>
      </section>

      <section class="section">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Metric</th>
                <th><a href="/models/${esc(a.slug)}/">${esc(a.provider)} ${esc(a.name)}</a></th>
                <th><a href="/models/${esc(b.slug)}/">${esc(b.provider)} ${esc(b.name)}</a></th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Input / 1M Tokens</strong></td><td class="mono">$${a.inputPer1M}</td><td class="mono">$${b.inputPer1M}</td></tr>
              <tr><td><strong>Output / 1M Tokens</strong></td><td class="mono">$${a.outputPer1M}</td><td class="mono">$${b.outputPer1M}</td></tr>
              <tr><td><strong>Blended 3:1 Rate</strong></td><td class="mono"><strong>$${a.blendedPer1M}</strong></td><td class="mono"><strong>$${b.blendedPer1M}</strong></td></tr>
              <tr><td><strong>Prompt Cache Read</strong></td><td class="mono">${a.hasExactCache ? `$${a.cacheReadPer1M} (-${a.cacheDiscountPct}%)` : 'N/A'}</td><td class="mono">${b.hasExactCache ? `$${b.cacheReadPer1M} (-${b.cacheDiscountPct}%)` : 'N/A'}</td></tr>
              <tr><td><strong>Batch Input / Output</strong></td><td class="mono">$${a.batchInputPer1M} / $${a.batchOutputPer1M}</td><td class="mono">$${b.batchInputPer1M} / $${b.batchOutputPer1M}</td></tr>
              <tr><td><strong>Context Window</strong></td><td class="mono">${fmtTokens(a.contextLength)}</td><td class="mono">${fmtTokens(b.contextLength)}</td></tr>
              <tr><td><strong>Long-Context Cliff</strong></td><td>${a.longContextWarning ? `&gt; ${fmtTokens(a.longContextWarning.thresholdTokens)} tok` : 'None listed'}</td><td>${b.longContextWarning ? `&gt; ${fmtTokens(b.longContextWarning.thresholdTokens)} tok` : 'None listed'}</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2>Annual Savings Across 8 Real Agent Workflows</h2>
          <p>How much money you save per year choosing ${esc(cheaper.name)} over ${esc(pricier.name)} at production scale.</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Workflow</th><th>${esc(a.name)}</th><th>${esc(b.name)}</th><th>Annual Delta</th></tr>
            </thead>
            <tbody>${wfCompRows}</tbody>
          </table>
        </div>
      </section>

      <section class="section grid-2">
        <div class="card">
          <h2 style="margin-top:0">Engineering Verdict: ${esc(a.name)} vs ${esc(b.name)}</h2>
          <p style="color:var(--text-muted);font-size:0.9rem"><strong>Output &amp; Workload Spread:</strong> Output token pricing differs by <strong>${outRatio.toFixed(1)}x</strong> ($${a.outputPer1M}/1M vs $${b.outputPer1M}/1M). Among the 8 production benchmarks above, the widest annual gap appears on <strong>${esc(maxSavingsWf.w.shortTitle)}</strong> (${fmtUSD(maxSavingsWf.diffYear)}/yr), while <strong>${esc(minSavingsWf.w.shortTitle)}</strong> shows the tightest spread (${fmtUSD(minSavingsWf.diffYear)}/yr).</p>
          <p style="color:var(--text-muted);font-size:0.9rem"><strong>Prompt Caching Dynamics:</strong> ${esc(cacheVerdict)}</p>
          <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:0"><strong>Context &amp; Cliff Risk:</strong> ${esc(cliffVerdict)}</p>
        </div>
        <div class="card">
          <h2 style="margin-top:0">Recommended 80/20 Hybrid Routing Strategy</h2>
          <p style="color:var(--text-muted);font-size:0.9rem">
            Route 80% of classification, extraction, and tool-formatting turns to <strong>${esc(cheaper.provider)} ${esc(cheaper.name)}</strong> ($${cheaper.blendedPer1M}/1M), and escalate only the hardest 20% of reasoning turns to <strong>${esc(pricier.provider)} ${esc(pricier.name)}</strong> ($${pricier.blendedPer1M}/1M). That single routing rule captures roughly <strong>${Math.round(pctCheaper * 0.8)}%</strong> of maximum cost savings without losing flagship quality.
          </p>
          <div class="faq-list" style="margin-top:12px">
            ${pairFaqs.map((f) => `<details open><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>Simulate Custom Traffic for This Pair</h2></div>
        ${renderCalculatorWidget({
          defaultModelId: a.id,
          defaultWorkflow: workflows[0],
          workflows,
          paymentProviders: monetization.paymentProviders
        })}
      </section>

      ${renderNewsletterBox(monetization)}
      ${renderAffiliatesSection(monetization)}
    `;

    const canonicalPath = `/compare/${slug}/`;
    await writePage(
      `compare/${slug}/index.html`,
      renderLayout({
        title: `${a.name} vs ${b.name} API Cost Comparison (${pctCheaper}% Price Gap) | ${monetization.site.name}`,
        description: `Compare ${a.provider} ${a.name} ($${a.blendedPer1M}/1M) vs ${b.provider} ${b.name} ($${b.blendedPer1M}/1M). Exact prompt cache savings, batch pricing, and annual AI SaaS profit impact.`,
        canonicalPath,
        bodyHtml,
        monetization,
        syncedDate,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: pairFaqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a }
            }))
          }
        ]
      })
    );
    sitemapUrls.push({ loc: `${domain}${canonicalPath}`, priority: '0.8' });
    llmsLines.push(`- [${a.name} vs ${b.name} (${cheaper.name} is ${pctCheaper}% cheaper)](${domain}${canonicalPath})`);
  }

  // 6. Workflow Budget Pages (/workflows/<slug>/)
  for (const w of workflows) {
    const benchmarkModels = featured.slice(0, 14);
    const rows = benchmarkModels
      .map((m) => ({ m, r: calcWorkflowCost(m, w, defaultPay) }))
      .sort((x, y) => x.r.apiCost - y.r.apiCost);

    const bestChoice = rows[0];
    const bodyHtml = `
      <section class="hero">
        <div class="breadcrumb"><a href="/">Home</a> / <a href="/#workflows">Workflows</a> / ${esc(w.shortTitle)}</div>
        <div class="hero-meta">
          <span class="badge badge-blue">${esc(w.category)}</span>
          <span class="badge badge-green">${w.defaults.turnsPerRun} turns/run</span>
          <span class="badge badge-muted">${Math.round(w.defaults.cacheHitRate * 100)}% cache hit</span>
          ${w.defaults.useBatch ? '<span class="badge badge-green">Batch API Eligible</span>' : ''}
        </div>
        <h1>${esc(w.title)} — Monthly LLM API Cost &amp; SaaS Margin</h1>
        <p class="lead">${esc(w.description)}</p>
      </section>

      <section class="section">
        <div class="section-head">
          <h2>Interactive ${esc(w.shortTitle)} Cost Calculator</h2>
          <p>Pre-configured with realistic industry defaults (${w.defaults.users} users · $${w.defaults.saasPrice}/mo plan).</p>
        </div>
        ${renderCalculatorWidget({
          defaultModelId: bestChoice.m.id,
          defaultWorkflow: w,
          workflows,
          paymentProviders: monetization.paymentProviders
        })}
      </section>

      <section class="section">
        <div class="section-head">
          <h2>Model-by-Model Monthly Cost Ranking for ${esc(w.shortTitle)}</h2>
          <p>Sorted from lowest to highest monthly API spend using live pricing and ${defaultPay.name}.</p>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Model</th><th>Tier</th><th>Monthly API Spend</th><th>Net Gross Profit</th><th>SaaS Gross Margin</th></tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  ({ m, r }) => `
                <tr>
                  <td><a href="/models/${esc(m.slug)}/"><strong>${esc(m.provider)} ${esc(m.name)}</strong></a></td>
                  <td><span class="badge badge-blue">${esc(m.tier)}</span></td>
                  <td class="mono"><strong>${fmtUSD(r.apiCost)}/mo</strong></td>
                  <td class="mono">${fmtUSD(r.netProfit)}/mo</td>
                  <td class="mono" style="font-weight:700;color:${r.marginPct >= 70 ? 'var(--green)' : r.marginPct >= 40 ? 'var(--amber)' : 'var(--red)'}">${r.marginPct.toFixed(1)}%</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="section">
        <div class="card">
          <h2 style="margin-top:0">Engineering Cost-Optimization Playbook</h2>
          <ul style="padding-left:18px;margin:0;color:var(--text-muted)">
            ${w.tips.map((t) => `<li style="margin-bottom:8px">${esc(t)}</li>`).join('')}
          </ul>
        </div>
      </section>

      ${renderNewsletterBox(monetization)}
      ${renderAffiliatesSection(monetization)}
    `;

    const canonicalPath = `/workflows/${w.slug}/`;
    await writePage(
      `workflows/${w.slug}/index.html`,
      renderLayout({
        title: `${w.title} Cost Calculator & Best Cheap LLM (2026) | ${monetization.site.name}`,
        description: `Estimate exact monthly LLM API bills and SaaS gross margins for ${w.title}. Live pricing across top models with prompt caching & Batch API.`,
        canonicalPath,
        bodyHtml,
        monetization,
        syncedDate
      })
    );
    sitemapUrls.push({ loc: `${domain}${canonicalPath}`, priority: '0.85' });
    llmsLines.splice(llmsLines.indexOf('## Featured Model Pricing Pages') - 1, 0, `- [${w.title}](${domain}${canonicalPath})`);
  }

  // 7. SaaS Payment & MoR Fee Page (/saas-margin/)
  const pricePoints = [9, 19, 29, 49, 99, 199];
  const morRows = pricePoints
    .map((price) => {
      const cells = monetization.paymentProviders
        .map((p) => {
          const fee = price * p.percentFee + p.fixedFee;
          const pct = (fee / price) * 100;
          return `<td class="mono"><strong>$${fee.toFixed(2)}</strong> <span style="color:var(--text-soft)">(${pct.toFixed(1)}%)</span></td>`;
        })
        .join('');
      return `<tr><td class="mono"><strong>$${price}/mo</strong></td>${cells}</tr>`;
    })
    .join('');

  const saasMarginBody = `
    <section class="hero">
      <div class="breadcrumb"><a href="/">Home</a> / SaaS Margin &amp; MoR Fees</div>
      <div class="hero-meta">
        <span class="badge badge-amber">2026 MoR Migration Guide</span>
        <span class="badge badge-green">Creem vs Paddle vs Polar vs Dodo vs Stripe</span>
      </div>
      <h1>AI SaaS Unit Economics: Payment &amp; Merchant of Record Fee Calculator</h1>
      <p class="lead">
        With Lemon Squeezy winding down payment processing, AI SaaS founders must combine variable LLM token COGS with real global payment fees before setting subscription prices.
      </p>
      ${renderSisterSiteBanner(monetization)}
    </section>

    <section class="section">
      <div class="section-head">
        <h2>True Per-Transaction Fee Comparison Across SaaS Price Tiers</h2>
        <p>Includes Stripe's stacked international card, Billing, and Tax overhead vs flat-rate and tiered MoRs.</p>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Monthly Plan</th>
              ${monetization.paymentProviders.map((p) => `<th>${esc(p.name)}</th>`).join('')}
            </tr>
          </thead>
          <tbody>${morRows}</tbody>
        </table>
      </div>
    </section>

    <section class="section">
      <div class="section-head">
        <h2>Combined LLM Token + Payment Fee Simulator</h2>
        <p>Switch the payment provider dropdown inside the calculator to watch real net profit change live.</p>
      </div>
      ${renderCalculatorWidget({
        defaultModelId: defaultModel.id,
        defaultWorkflow: workflows[5],
        workflows,
        paymentProviders: monetization.paymentProviders
      })}
    </section>

    ${renderNewsletterBox(monetization)}
    ${renderAffiliatesSection(monetization, 'Recommended Billing & AI Infrastructure Partners')}
  `;

  await writePage(
    'saas-margin/index.html',
    renderLayout({
      title: `AI SaaS Unit Economics & MoR Fee Calculator (Creem vs Paddle vs Polar vs Stripe) | ${monetization.site.name}`,
      description: `Compare real effective fees for Creem, Paddle, Polar.sh, Dodo Payments, and Stripe global billing combined with live LLM API token costs.`,
      canonicalPath: '/saas-margin/',
      bodyHtml: saasMarginBody,
      monetization,
      syncedDate
    })
  );
  sitemapUrls.push({ loc: `${domain}/saas-margin/`, priority: '0.9' });

  // 7b. Compliance Page for Ad Networks & Affiliate Partners (/legal/)
  const legalBody = `
    <section class="hero">
      <div class="breadcrumb"><a href="/">Home</a> / Legal &amp; Policies</div>
      <div class="hero-meta">
        <span class="badge badge-green">Effective: ${esc(syncedDate)}</span>
        <span class="badge badge-muted">100% Free Tool · Partner &amp; Ad Compliance</span>
      </div>
      <h1>Terms of Use, Privacy Policy &amp; Affiliate Disclosure</h1>
      <p class="lead">
        Operating policies for <strong>${esc(monetization.site.name)}</strong> (${esc(domain)}). All calculators and white-label PDF exports are provided 100% free with no user accounts and no direct billing.
      </p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
        <a class="btn btn-outline" href="#terms">Terms of Use</a>
        <a class="btn btn-outline" href="#privacy">Privacy Policy</a>
        <a class="btn btn-outline" href="#disclosure">Affiliate &amp; Ad Disclosure</a>
      </div>
    </section>

    <section class="section card" id="terms">
      <h2 style="margin-top:0">1. Terms of Use</h2>
      <ul style="color:var(--text-muted);padding-left:20px;margin:0">
        <li style="margin-bottom:8px"><strong>Informational Estimates Only:</strong> All LLM token rates, prompt-caching discounts, Batch API estimates, and SaaS gross-margin simulations are provided strictly for planning purposes. Always verify final billing rates directly on your AI provider and payment processor dashboards.</li>
        <li style="margin-bottom:8px"><strong>Free As-Is Tool (No Direct Support):</strong> ${esc(monetization.site.name)} is a free, self-serve static reference site provided "as is" without warranties or dedicated customer support.</li>
        <li><strong>Third-Party Services:</strong> Any accounts, API billing, or subscriptions you create after clicking outbound partner links are governed solely by those third-party providers' terms and support teams.</li>
      </ul>
    </section>

    <section class="section card" id="privacy">
      <h2 style="margin-top:0">2. Privacy Policy</h2>
      <ul style="color:var(--text-muted);padding-left:20px;margin:0">
        <li style="margin-bottom:8px"><strong>Local Browser Execution:</strong> All cost calculations, SaaS pricing inputs, and white-label PDF proposals run 100% locally in your browser. We do not require accounts and do not store your calculator inputs on our servers.</li>
        <li style="margin-bottom:8px"><strong>Analytics &amp; Advertising:</strong> We may use privacy-first aggregate analytics (such as Cloudflare Web Analytics) and third-party advertising networks (such as Google AdSense) that use cookies or similar identifiers in accordance with their own privacy policies to display relevant ads and keep this site free.</li>
        <li><strong>Optional Newsletter:</strong> If you opt in to automated weekly price-drop emails, your address is used solely for that digest and includes a 1-click unsubscribe link.</li>
      </ul>
    </section>

    <section class="section card" id="disclosure">
      <h2 style="margin-top:0">3. Affiliate &amp; Advertising Disclosure</h2>
      <p style="color:var(--text-muted);margin:0">${esc(monetization.disclosure?.affiliateNotice || 'TokenMargin is 100% free and supported by display advertising and affiliate referral links at zero extra cost to you.')}</p>
    </section>
  `;

  await writePage(
    'legal/index.html',
    renderLayout({
      title: `Terms of Use, Privacy Policy & Disclosure | ${monetization.site.name}`,
      description: `Official Terms of Use, Privacy Policy, and Affiliate/Advertising Disclosure for ${monetization.site.name}.`,
      canonicalPath: '/legal/',
      bodyHtml: legalBody,
      monetization,
      syncedDate
    })
  );
  sitemapUrls.push({ loc: `${domain}/legal/`, priority: '0.4' });

  // 8. SEO & GEO Artifacts
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (u) => `  <url>
    <loc>${esc(u.loc)}</loc>
    <lastmod>${syncedDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');
  await fs.writeFile(
    path.join(DIST, 'robots.txt'),
    `User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`,
    'utf8'
  );
  await fs.writeFile(path.join(DIST, 'llms.txt'), llmsLines.join('\n') + '\n', 'utf8');
  await fs.writeFile(path.join(DIST, '7b9e4c1a8f2d4e60a3c5b1d8e9f04217.txt'), '7b9e4c1a8f2d4e60a3c5b1d8e9f04217', 'utf8');
  await fs.writeFile(path.join(DIST, 'googleaf7fc26adeb8fb99.html'), 'google-site-verification: googleaf7fc26adeb8fb99.html', 'utf8');
  await fs.writeFile(
    path.join(DIST, '_headers'),
    [
      '/*',
      '  X-Content-Type-Options: nosniff',
      '  X-Frame-Options: DENY',
      '  Referrer-Policy: strict-origin-when-cross-origin',
      '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
      '',
      '/assets/*',
      '  Cache-Control: public, max-age=31536000, immutable',
      '',
      '/data/*',
      '  Cache-Control: public, max-age=3600'
    ].join('\n') + '\n',
    'utf8'
  );

  console.log(`[build] Generated ${sitemapUrls.length} pSEO HTML pages in dist/`);
  console.log(`        - 1 Home + 1 Price Drop Radar + 1 Client PDF Proposal Studio + 1 SaaS/MoR Guide`);
  console.log(`        - ${featured.length} Individual Model Cost Pages (/models/<slug>/)`);
  console.log(`        - ${pairs.length} Head-to-Head Model Comparison Pages (/compare/<a-vs-b>/)`);
  console.log(`        - ${workflows.length} Agent Workflow Budget Pages (/workflows/<slug>/)`);
}

main().catch((err) => {
  console.error('[build] Failed:', err);
  process.exit(1);
});
