export const CSS_CONTENT = `:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --surface-muted: #f1f5f9;
  --border: #e2e8f0;
  --border-strong: #cbd5e1;
  --text: #0f172a;
  --text-muted: #475569;
  --text-soft: #64748b;
  --primary: #0f172a;
  --accent: #2563eb;
  --accent-soft: #eff6ff;
  --green: #059669;
  --green-soft: #ecfdf5;
  --amber: #d97706;
  --amber-soft: #fffbeb;
  --red: #dc2626;
  --red-soft: #fef2f2;
  --purple: #7c3aed;
  --radius: 12px;
  --shadow: 0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04);
  --shadow-lg: 0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 4px 10px -4px rgba(15, 23, 42, 0.04);
}

* { box-sizing: border-box; }

html, body {
  margin: 0;
  padding: 0;
  background: var(--bg);
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, "Helvetica Neue", Arial, sans-serif;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}

a { color: var(--accent); text-decoration: none; }
a:hover { text-decoration: underline; }

.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-variant-numeric: tabular-nums;
}

.container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 20px;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 62px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  font-size: 1.1rem;
  color: var(--text);
  letter-spacing: -0.02em;
}
.brand:hover { text-decoration: none; }

.brand-mark {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: linear-gradient(135deg, #0f172a, #2563eb);
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 0.85rem;
  font-weight: 800;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.lang-switch {
  appearance: none;
  background: var(--surface-muted);
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--text);
  cursor: pointer;
}
.lang-switch:hover { border-color: var(--accent); }

.nav-links {
  display: flex;
  align-items: center;
  gap: 18px;
  font-size: 0.9rem;
  font-weight: 500;
}
.nav-links a { color: var(--text-muted); }
.nav-links a:hover { color: var(--text); text-decoration: none; }

.badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.01em;
}
.badge-green { background: var(--green-soft); color: var(--green); border: 1px solid #a7f3d0; }
.badge-blue { background: var(--accent-soft); color: var(--accent); border: 1px solid #bfdbfe; }
.badge-amber { background: var(--amber-soft); color: var(--amber); border: 1px solid #fde68a; }
.badge-red { background: var(--red-soft); color: var(--red); border: 1px solid #fecaca; }
.badge-muted { background: var(--surface-muted); color: var(--text-muted); border: 1px solid var(--border); }

.hero { padding: 34px 0 22px; }
.hero-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 12px; }
.hero h1 {
  margin: 0 0 12px;
  font-size: clamp(1.75rem, 3.2vw, 2.55rem);
  line-height: 1.15;
  letter-spacing: -0.03em;
}
.hero p.lead { margin: 0; max-width: 780px; font-size: 1.04rem; color: var(--text-muted); }

.sponsor-banner {
  margin: 18px 0 24px;
  padding: 14px 18px;
  border-radius: var(--radius);
  background: linear-gradient(90deg, #0f172a 0%, #1e293b 100%);
  color: #f8fafc;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  box-shadow: var(--shadow);
}
.sponsor-banner .sp-left { display: flex; flex-direction: column; gap: 3px; }
.sponsor-banner .sp-tag { font-size: 0.68rem; font-weight: 700; letter-spacing: 0.08em; color: #93c5fd; }
.sponsor-banner .sp-title { font-weight: 700; font-size: 0.96rem; }
.sponsor-banner .sp-desc { font-size: 0.84rem; color: #cbd5e1; }

.sister-banner {
  margin: 26px 0;
  padding: 16px 20px;
  border-radius: var(--radius);
  background: linear-gradient(90deg, #eff6ff 0%, #ecfdf5 100%);
  border: 1px solid #bfdbfe;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.newsletter-box {
  margin: 34px 0;
  padding: 24px;
  border-radius: var(--radius);
  background: #0f172a;
  color: #f8fafc;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 20px;
  align-items: center;
  box-shadow: var(--shadow-lg);
}
.newsletter-box h2 { margin: 0 0 6px; font-size: 1.28rem; color: #fff; }
.newsletter-box p { margin: 0; font-size: 0.9rem; color: #cbd5e1; }
.newsletter-form { display: flex; gap: 8px; flex-wrap: wrap; }
.newsletter-form input[type="email"] {
  flex: 1;
  min-width: 200px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #334155;
  background: #1e293b;
  color: #fff;
  font-size: 0.9rem;
}
.newsletter-msg { font-size: 0.82rem; color: #86efac; margin-top: 8px; width: 100%; }

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 9px 15px;
  border-radius: 8px;
  font-size: 0.88rem;
  font-weight: 600;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.15s ease;
  text-decoration: none;
}
.btn:hover { text-decoration: none; transform: translateY(-1px); }
.btn-primary { background: var(--accent); color: #fff; }
.btn-primary:hover { background: #1d4ed8; }
.btn-dark { background: var(--primary); color: #fff; }
.btn-dark:hover { background: #1e293b; }
.btn-outline { background: #fff; color: var(--text); border-color: var(--border-strong); }
.btn-outline:hover { background: var(--surface-muted); }
.btn-light { background: #fff; color: #0f172a; }
.btn-light:hover { background: #e2e8f0; }

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 22px;
  box-shadow: var(--shadow);
}
.grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
.calc-layout { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 20px; align-items: start; }
.proposal-layout { display: grid; grid-template-columns: 360px 1fr; gap: 24px; align-items: start; }

@media (max-width: 960px) {
  .calc-layout, .grid-2, .grid-3, .grid-4, .newsletter-box, .proposal-layout { grid-template-columns: 1fr; }
  .nav-links { display: none; }
}

.presets-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
.preset-pill {
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--border-strong);
  background: #fff;
  color: var(--text-muted);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}
.preset-pill:hover, .preset-pill.active { background: var(--primary); color: #fff; border-color: var(--primary); }

.field { margin-bottom: 14px; }
.field-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.field label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 5px;
}
.field input[type="number"],
.field input[type="text"],
.field input[type="color"],
.field select {
  width: 100%;
  padding: 9px 11px;
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  font-size: 0.9rem;
  background: #fff;
  color: var(--text);
}
.field input[type="color"] { height: 40px; padding: 4px; }
.field input[type="range"] { width: 100%; accent-color: var(--accent); }
.toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--surface-muted);
  border: 1px solid var(--border);
  margin-bottom: 14px;
  font-size: 0.85rem;
}

.kpi-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-bottom: 16px; }
.kpi { padding: 14px; border-radius: 10px; background: var(--surface-muted); border: 1px solid var(--border); }
.kpi .kpi-label { font-size: 0.76rem; font-weight: 600; color: var(--text-soft); text-transform: uppercase; letter-spacing: 0.04em; }
.kpi .kpi-value { font-size: 1.48rem; font-weight: 800; margin-top: 4px; letter-spacing: -0.02em; }
.kpi .kpi-sub { font-size: 0.78rem; color: var(--text-muted); margin-top: 2px; }

.bar-wrap { margin: 16px 0; }
.stacked-bar { height: 16px; border-radius: 999px; overflow: hidden; display: flex; background: #e2e8f0; }
.bar-margin { background: var(--green); }
.bar-api { background: var(--accent); }
.bar-fee { background: var(--purple); }
.bar-legend { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 8px; font-size: 0.8rem; color: var(--text-muted); }
.dot { display: inline-block; width: 9px; height: 9px; border-radius: 999px; margin-right: 5px; }

.alert { padding: 12px 14px; border-radius: 10px; font-size: 0.85rem; margin: 12px 0; border: 1px solid transparent; }
.alert-warn { background: var(--amber-soft); border-color: #fde68a; color: #92400e; }
.alert-danger { background: var(--red-soft); border-color: #fecaca; color: #991b1b; }
.alert-ok { background: var(--green-soft); border-color: #a7f3d0; color: #065f46; }

.table-controls { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 14px; }
.table-controls input, .table-controls select {
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid var(--border-strong);
  font-size: 0.88rem;
  background: #fff;
}
.table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: var(--radius); background: #fff; }
table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
th, td { padding: 11px 13px; text-align: left; border-bottom: 1px solid var(--border); white-space: nowrap; }
th { background: var(--surface-muted); font-size: 0.76rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-soft); font-weight: 700; }
tr:last-child td { border-bottom: none; }
tr:hover td { background: #f8fafc; }

.section { margin: 34px 0; }
.section-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 10px; margin-bottom: 16px; }
.section-head h2 { margin: 0; font-size: 1.35rem; letter-spacing: -0.02em; }
.section-head p { margin: 0; color: var(--text-muted); font-size: 0.92rem; }

.aff-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  padding: 18px;
  border-radius: var(--radius);
  background: #fff;
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
}
.aff-card h3 { margin: 6px 0 4px; font-size: 1rem; }
.aff-card p { margin: 0; font-size: 0.85rem; color: var(--text-muted); }

.link-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 12px; }
.link-tile {
  display: block;
  padding: 14px 16px;
  border-radius: 10px;
  background: #fff;
  border: 1px solid var(--border);
  color: var(--text);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.link-tile:hover { border-color: var(--accent); box-shadow: var(--shadow); text-decoration: none; }
.link-tile .tile-title { font-weight: 700; font-size: 0.92rem; margin-bottom: 4px; }
.link-tile .tile-meta { font-size: 0.8rem; color: var(--text-soft); }

.breadcrumb { font-size: 0.84rem; color: var(--text-soft); margin-bottom: 10px; }
.breadcrumb a { color: var(--text-muted); }

.faq-list details { background: #fff; border: 1px solid var(--border); border-radius: 10px; padding: 14px 16px; margin-bottom: 10px; }
.faq-list summary { font-weight: 700; cursor: pointer; }
.faq-list p { margin: 8px 0 0; color: var(--text-muted); font-size: 0.9rem; }

/* Proposal A4 Sheet */
.proposal-sheet {
  background: #fff;
  border: 1px solid var(--border-strong);
  border-radius: 12px;
  padding: 36px 40px;
  box-shadow: var(--shadow-lg);
  position: relative;
}
.proposal-header {
  border-bottom: 3px solid var(--accent);
  padding-bottom: 16px;
  margin-bottom: 22px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}
.proposal-watermark {
  margin-top: 22px;
  padding-top: 12px;
  border-top: 1px dashed var(--border-strong);
  display: flex;
  justify-content: space-between;
  font-size: 0.78rem;
  color: var(--text-soft);
}
.proposal-watermark.hidden { display: none; }

.site-footer {
  margin-top: 56px;
  padding: 32px 0;
  border-top: 1px solid var(--border);
  background: #fff;
  color: var(--text-soft);
  font-size: 0.85rem;
}
.footer-grid { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 20px; }

@media print {
  body { background: #fff; }
  .site-header, .site-footer, .no-print, .newsletter-box, .sister-banner, .sponsor-banner { display: none !important; }
  .container { max-width: 100%; padding: 0; }
  .proposal-layout { display: block; }
  .proposal-sheet { border: none; box-shadow: none; padding: 0; }
}
`;

export const CLIENT_JS_CONTENT = `(function () {
  function t(key, fallback) { return window.__TM_I18N__ ? window.__TM_I18N__.t(key, fallback) : fallback; }
  function initI18n() { window.__TM_I18N__?.initI18n(); }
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
    if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(0) + 'K';
    return String(Math.round(n));
  }

  function calcModelMonthly(model, cfg) {
    const totalCalls = cfg.users * cfg.runsPerUserPerMonth * cfg.turnsPerRun;
    const totalInputTokens = totalCalls * cfg.inputTokensPerTurn;
    const totalOutputTokens = totalCalls * cfg.outputTokensPerTurn;

    let inRate = cfg.useBatch ? model.batchInputPer1M : model.inputPer1M;
    let outRate = cfg.useBatch ? model.batchOutputPer1M : model.outputPer1M;
    let longCtxTriggered = false;

    if (model.longContextWarning && cfg.inputTokensPerTurn >= model.longContextWarning.thresholdTokens) {
      inRate = cfg.useBatch ? model.longContextWarning.inputPer1M * 0.5 : model.longContextWarning.inputPer1M;
      outRate = cfg.useBatch ? model.longContextWarning.outputPer1M * 0.5 : model.longContextWarning.outputPer1M;
      longCtxTriggered = true;
    }

    const effectiveCacheRate = model.hasExactCache
      ? (cfg.useBatch ? model.cacheReadPer1M * 0.5 : model.cacheReadPer1M)
      : inRate * 0.25;

    const cachedTokens = totalInputTokens * cfg.cacheHitRate;
    const uncachedTokens = totalInputTokens * (1 - cfg.cacheHitRate);

    const apiCost =
      (uncachedTokens / 1e6) * inRate +
      (cachedTokens / 1e6) * effectiveCacheRate +
      (totalOutputTokens / 1e6) * outRate;

    const revenue = cfg.users * cfg.saasPrice;
    const paymentFee = cfg.users * (cfg.saasPrice * cfg.payPercent + cfg.payFixed);
    const netProfit = revenue - paymentFee - apiCost;
    const marginPct = revenue > 0 ? (netProfit / revenue) * 100 : 0;
    const costPerUser = cfg.users > 0 ? apiCost / cfg.users : 0;
    const powerUserCost = costPerUser * 5;
    const powerUserNet = cfg.saasPrice - (cfg.saasPrice * cfg.payPercent + cfg.payFixed) - powerUserCost;

    return {
      totalCalls,
      totalInputTokens,
      totalOutputTokens,
      apiCost,
      revenue,
      paymentFee,
      netProfit,
      marginPct,
      costPerUser,
      powerUserCost,
      powerUserNet,
      longCtxTriggered
    };
  }

  function initNewsletterForms() {
    document.querySelectorAll('.newsletter-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        const action = form.getAttribute('action') || '';
        if (!action) {
          e.preventDefault();
          const email = form.querySelector('input[type="email"]')?.value?.trim();
          const msg = form.querySelector('.newsletter-msg');
          if (!email) return;
          try {
            const list = JSON.parse(localStorage.getItem('tm_alert_emails') || '[]');
            if (!list.includes(email)) list.push(email);
            localStorage.setItem('tm_alert_emails', JSON.stringify(list));
          } catch {}
          if (msg) {
            msg.textContent = 'Saved locally (' + email + '). Connect newsletter.formAction in config/monetization.json for live delivery.';
          }
          form.reset();
        }
      });
    });
  }

  function initCalculator(models, workflows, paymentProviders) {
    const root = document.getElementById('tm-calc');
    if (!root) return;

    const modelSelect = document.getElementById('calc-model');
    const usersInput = document.getElementById('calc-users');
    const runsInput = document.getElementById('calc-runs');
    const turnsInput = document.getElementById('calc-turns');
    const inTokInput = document.getElementById('calc-in-tokens');
    const outTokInput = document.getElementById('calc-out-tokens');
    const cacheInput = document.getElementById('calc-cache');
    const cacheVal = document.getElementById('calc-cache-val');
    const batchInput = document.getElementById('calc-batch');
    const priceInput = document.getElementById('calc-price');
    const paySelect = document.getElementById('calc-payment');

    if (modelSelect && modelSelect.options.length === 0) {
      models.forEach((m) => {
        const opt = document.createElement('option');
        opt.value = m.id;
        opt.textContent = m.provider + ' · ' + m.name + ' ($' + m.inputPer1M + ' / $' + m.outputPer1M + ')';
        modelSelect.appendChild(opt);
      });
      const defaultId = root.dataset.defaultModel;
      if (defaultId && models.some((m) => m.id === defaultId)) {
        modelSelect.value = defaultId;
      }
    }

    const modelMap = new Map(models.map((m) => [m.id, m]));
    const payMap = new Map(paymentProviders.map((p) => [p.id, p]));

    function readConfig() {
      const pay = payMap.get(paySelect.value) || paymentProviders[0];
      return {
        modelId: modelSelect.value,
        payId: pay.id,
        users: Math.max(1, Number(usersInput.value) || 1),
        runsPerUserPerMonth: Math.max(1, Number(runsInput.value) || 1),
        turnsPerRun: Math.max(1, Number(turnsInput.value) || 1),
        inputTokensPerTurn: Math.max(100, Number(inTokInput.value) || 1000),
        outputTokensPerTurn: Math.max(50, Number(outTokInput.value) || 500),
        cacheHitRate: Math.min(0.95, Math.max(0, Number(cacheInput.value) / 100)),
        useBatch: Boolean(batchInput.checked),
        saasPrice: Math.max(0, Number(priceInput.value) || 0),
        payPercent: pay.percentFee,
        payFixed: pay.fixedFee,
        payName: pay.name
      };
    }

    let lastSnapshot = null;

    function render() {
      const cfg = readConfig();
      const model = modelMap.get(cfg.modelId) || models[0];
      if (!model) return;
      cacheVal.textContent = Math.round(cfg.cacheHitRate * 100) + '%';

      const r = calcModelMonthly(model, cfg);
      lastSnapshot = { model, cfg, result: r };

      document.getElementById('out-api-cost').textContent = fmtUSD(r.apiCost);
      document.getElementById('out-api-sub').textContent =
        fmtUSD(r.costPerUser) + '/user · ' + fmtTokens(r.totalInputTokens + r.totalOutputTokens) + ' tok/mo';
      document.getElementById('out-net-profit').textContent = fmtUSD(r.netProfit);
      document.getElementById('out-net-sub').textContent =
        'Revenue ' + fmtUSD(r.revenue) + ' · Pay fees ' + fmtUSD(r.paymentFee);
      document.getElementById('out-margin').textContent = r.marginPct.toFixed(1) + '%';
      document.getElementById('out-margin').style.color =
        r.marginPct >= 70 ? 'var(--green)' : r.marginPct >= 40 ? 'var(--amber)' : 'var(--red)';
      document.getElementById('out-power-user').textContent = fmtUSD(r.powerUserNet);
      document.getElementById('out-power-user').style.color =
        r.powerUserNet >= 0 ? 'var(--green)' : 'var(--red)';
      document.getElementById('out-power-sub').textContent =
        '5x heavy user API cost: ' + fmtUSD(r.powerUserCost) + '/mo';

      const total = Math.max(1, r.revenue);
      const apiPct = Math.min(100, (r.apiCost / total) * 100);
      const feePct = Math.min(100 - apiPct, (r.paymentFee / total) * 100);
      const profPct = Math.max(0, 100 - apiPct - feePct);
      document.getElementById('bar-margin').style.width = profPct + '%';
      document.getElementById('bar-api').style.width = apiPct + '%';
      document.getElementById('bar-fee').style.width = feePct + '%';

      const alertBox = document.getElementById('out-alert');
      const alerts = [];
      if (r.longCtxTriggered) {
        alerts.push(
          '<div class="alert alert-warn"><strong>Long-Context Price Cliff Triggered:</strong> Input exceeds ' +
            fmtTokens(model.longContextWarning.thresholdTokens) +
            ' — tiered rate jumps to $' + model.longContextWarning.inputPer1M + '/1M in.</div>'
        );
      }
      if (r.powerUserNet < 0) {
        alerts.push(
          '<div class="alert alert-danger"><strong>Power-User Margin Leak:</strong> A 5x heavy user loses ' +
            fmtUSD(Math.abs(r.powerUserNet)) + '/mo on your $' + cfg.saasPrice + ' plan.</div>'
        );
      } else if (r.marginPct >= 75) {
        alerts.push(
          '<div class="alert alert-ok"><strong>Healthy AI SaaS Economics:</strong> ' +
            r.marginPct.toFixed(1) + '% gross margin survives 5x power users (' + fmtUSD(r.powerUserNet) + '/mo net).</div>'
        );
      }
      alertBox.innerHTML = alerts.join('');

      const savingsHost = document.getElementById('out-savings');
      if (savingsHost) {
        const cheaper = models
          .filter((alt) => alt.id !== model.id && alt.isPriorityProvider && alt.blendedPer1M < model.blendedPer1M * 0.85)
          .map((alt) => {
            const altRes = calcModelMonthly(alt, cfg);
            return { alt, monthlySaved: r.apiCost - altRes.apiCost, altMargin: altRes.marginPct };
          })
          .filter((x) => x.monthlySaved > 1)
          .sort((a, b) => b.monthlySaved - a.monthlySaved)
          .slice(0, 3);

        savingsHost.innerHTML =
          cheaper.length === 0
            ? '<div style="font-size:0.84rem;color:var(--text-soft)">' + t('dyn.lowestMsg', 'Already using one of the lowest-cost models in this catalog.') + '</div>'
            : cheaper
                .map(
                  (c) =>
                    '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.84rem">' +
                    '<div><strong>' + c.alt.provider + ' ' + c.alt.name + '</strong><div style="color:var(--text-soft);font-size:0.78rem">' + t('dyn.newMargin', 'New SaaS Margin: ') + c.altMargin.toFixed(1) + '%</div></div>' +
                    '<div class="mono" style="color:var(--green);font-weight:700">' + t('dyn.saveYr', 'Save ') + fmtUSD(c.monthlySaved * 12) + '/yr</div>' +
                    '</div>'
                )
                .join('');
      }

      const proposalLink = document.getElementById('btn-open-proposal');
      if (proposalLink) {
        const qs = new URLSearchParams({
          model: model.id,
          users: String(cfg.users),
          runs: String(cfg.runsPerUserPerMonth),
          turns: String(cfg.turnsPerRun),
          in: String(cfg.inputTokensPerTurn),
          out: String(cfg.outputTokensPerTurn),
          cache: String(Math.round(cfg.cacheHitRate * 100)),
          batch: cfg.useBatch ? '1' : '0',
          price: String(cfg.saasPrice),
          pay: cfg.payId
        });
        proposalLink.setAttribute('href', '/proposal/?' + qs.toString());
      }
    }

    document.querySelectorAll('.preset-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.preset-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const wf = workflows.find((w) => w.slug === btn.dataset.workflow);
        if (!wf) return;
        usersInput.value = wf.defaults.users;
        runsInput.value = wf.defaults.runsPerUserPerMonth;
        turnsInput.value = wf.defaults.turnsPerRun;
        inTokInput.value = wf.defaults.inputTokensPerTurn;
        outTokInput.value = wf.defaults.outputTokensPerTurn;
        cacheInput.value = Math.round(wf.defaults.cacheHitRate * 100);
        batchInput.checked = Boolean(wf.defaults.useBatch);
        priceInput.value = wf.defaults.saasPrice;
        render();
      });
    });

    [modelSelect, usersInput, runsInput, turnsInput, inTokInput, outTokInput, cacheInput, batchInput, priceInput, paySelect]
      .filter(Boolean)
      .forEach((el) => el.addEventListener('input', render));
    window.addEventListener('tm:langchange', render);

    const exportCsvBtn = document.getElementById('btn-export-csv');
    if (exportCsvBtn) {
      exportCsvBtn.addEventListener('click', () => {
        if (!lastSnapshot) return;
        const { model, cfg, result } = lastSnapshot;
        const rows = [
          ['Metric', 'Value'],
          ['Model', model.provider + ' ' + model.name + ' (' + model.id + ')'],
          ['Active Paying Users', cfg.users],
          ['Runs / User / Month', cfg.runsPerUserPerMonth],
          ['Agent Turns / Run', cfg.turnsPerRun],
          ['Input Tokens / Turn', cfg.inputTokensPerTurn],
          ['Output Tokens / Turn', cfg.outputTokensPerTurn],
          ['Prompt Cache Hit Rate', Math.round(cfg.cacheHitRate * 100) + '%'],
          ['Batch API Enabled', cfg.useBatch ? 'Yes' : 'No'],
          ['SaaS Subscription Price (USD)', cfg.saasPrice],
          ['Payment Provider', cfg.payName],
          ['Monthly Gross Revenue (USD)', result.revenue.toFixed(2)],
          ['Monthly Payment Fees (USD)', result.paymentFee.toFixed(2)],
          ['Monthly LLM API Spend (USD)', result.apiCost.toFixed(2)],
          ['Monthly Net Gross Profit (USD)', result.netProfit.toFixed(2)],
          ['Gross Margin (%)', result.marginPct.toFixed(2) + '%'],
          ['5x Power-User Net Profit / Mo (USD)', result.powerUserNet.toFixed(2)]
        ];
        const csv = rows.map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'tokenmargin-' + model.slug + '-budget.csv';
        a.click();
      });
    }

    render();
  }

  function initProposalStudio(models, paymentProviders, proExport) {
    const studio = document.getElementById('tm-proposal-studio');
    if (!studio) return;

    const params = new URLSearchParams(window.location.search);
    const modelSel = document.getElementById('prop-model');
    const paySel = document.getElementById('prop-pay');

    models.forEach((m) => {
      const opt = document.createElement('option');
      opt.value = m.id;
      opt.textContent = m.provider + ' · ' + m.name + ' ($' + m.blendedPer1M + '/1M)';
      modelSel.appendChild(opt);
    });
    paymentProviders.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.name;
      paySel.appendChild(opt);
    });

    if (params.get('model') && models.some((m) => m.id === params.get('model'))) modelSel.value = params.get('model');
    if (params.get('pay') && paymentProviders.some((p) => p.id === params.get('pay'))) paySel.value = params.get('pay');
    if (params.get('users')) document.getElementById('prop-users').value = params.get('users');
    if (params.get('runs')) document.getElementById('prop-runs').value = params.get('runs');
    if (params.get('turns')) document.getElementById('prop-turns').value = params.get('turns');
    if (params.get('in')) document.getElementById('prop-in').value = params.get('in');
    if (params.get('out')) document.getElementById('prop-out').value = params.get('out');
    if (params.get('cache')) document.getElementById('prop-cache').value = params.get('cache');
    if (params.get('price')) document.getElementById('prop-price').value = params.get('price');
    if (params.get('batch') === '1') document.getElementById('prop-batch').checked = true;

    const modelMap = new Map(models.map((m) => [m.id, m]));
    const payMap = new Map(paymentProviders.map((p) => [p.id, p]));
    const licenseInput = document.getElementById('prop-license');
    const savedKey = localStorage.getItem('tm_pro_key') || '';
    if (savedKey && licenseInput) licenseInput.value = savedKey;

    function isProUnlocked() {
      if (!proExport?.enabled) return true;
      const key = (licenseInput?.value || '').trim().toUpperCase();
      const prefix = (proExport?.demoUnlockHint || 'TM-PRO-').toUpperCase();
      return key.startsWith(prefix) && key.length >= prefix.length + 4;
    }

    function renderProposal() {
      const model = modelMap.get(modelSel.value) || models[0];
      const pay = payMap.get(paySel.value) || paymentProviders[0];
      const cfg = {
        users: Math.max(1, Number(document.getElementById('prop-users').value) || 100),
        runsPerUserPerMonth: Math.max(1, Number(document.getElementById('prop-runs').value) || 100),
        turnsPerRun: Math.max(1, Number(document.getElementById('prop-turns').value) || 6),
        inputTokensPerTurn: Math.max(100, Number(document.getElementById('prop-in').value) || 15000),
        outputTokensPerTurn: Math.max(50, Number(document.getElementById('prop-out').value) || 1000),
        cacheHitRate: Math.min(0.95, Math.max(0, (Number(document.getElementById('prop-cache').value) || 0) / 100)),
        useBatch: Boolean(document.getElementById('prop-batch').checked),
        saasPrice: Math.max(0, Number(document.getElementById('prop-price').value) || 29),
        payPercent: pay.percentFee,
        payFixed: pay.fixedFee
      };

      const r = calcModelMonthly(model, cfg);
      const agency = document.getElementById('prop-agency').value.trim() || 'Your AI Studio';
      const client = document.getElementById('prop-client').value.trim() || 'Acme Enterprise';
      const title = document.getElementById('prop-title').value.trim() || 'AI Product Unit Economics & LLM Budget Proposal';
      const accent = document.getElementById('prop-color').value || '#2563eb';

      document.getElementById('doc-header').style.borderBottomColor = accent;
      document.getElementById('doc-agency').textContent = agency;
      document.getElementById('doc-agency').style.color = accent;
      document.getElementById('doc-title').textContent = title;
      document.getElementById('doc-client').textContent = 'Prepared for: ' + client + ' · Date: ' + new Date().toISOString().slice(0, 10);

      document.getElementById('doc-k-rev').textContent = fmtUSD(r.revenue) + '/mo';
      document.getElementById('doc-k-api').textContent = fmtUSD(r.apiCost) + '/mo';
      document.getElementById('doc-k-pay').textContent = fmtUSD(r.paymentFee) + '/mo';
      document.getElementById('doc-k-margin').textContent = r.marginPct.toFixed(1) + '%';
      document.getElementById('doc-k-margin').style.color = r.marginPct >= 70 ? 'var(--green)' : r.marginPct >= 40 ? 'var(--amber)' : 'var(--red)';

      document.getElementById('doc-model-summary').textContent =
        model.provider + ' ' + model.name + ' ($' + model.inputPer1M + '/1M in, $' + model.outputPer1M + '/1M out, ' +
        Math.round(cfg.cacheHitRate * 100) + '% cache hit' + (cfg.useBatch ? ', Batch API' : '') + ') via ' + pay.name + '.';

      // Stress test rows (1x, 2x, 3x, 5x, 10x usage per user)
      const stressBody = document.getElementById('doc-stress-rows');
      stressBody.innerHTML = [1, 2, 3, 5, 10]
        .map((mult) => {
          const userApi = r.costPerUser * mult;
          const userFee = cfg.saasPrice * pay.percentFee + pay.fixedFee;
          const userNet = cfg.saasPrice - userFee - userApi;
          const userMargin = cfg.saasPrice > 0 ? (userNet / cfg.saasPrice) * 100 : 0;
          const status = userNet >= 0 ? '<span class="badge badge-green">Profitable</span>' : '<span class="badge badge-red">Loss-Making</span>';
          return (
            '<tr><td><strong>' + mult + 'x Usage Cohort</strong></td>' +
            '<td class="mono">' + fmtUSD(userApi) + '</td>' +
            '<td class="mono">' + fmtUSD(userFee) + '</td>' +
            '<td class="mono" style="font-weight:700;color:' + (userNet >= 0 ? 'var(--green)' : 'var(--red)') + '">' + fmtUSD(userNet) + '</td>' +
            '<td class="mono">' + userMargin.toFixed(1) + '%</td><td>' + status + '</td></tr>'
          );
        })
        .join('');

      // Routing alternatives table (100% alt + 80/20 hybrid cascade)
      const alts = models
        .filter((a) => a.id !== model.id && a.isPriorityProvider && a.blendedPer1M < model.blendedPer1M * 0.8)
        .map((a) => {
          const ar = calcModelMonthly(a, cfg);
          const hybridApi = r.apiCost * 0.2 + ar.apiCost * 0.8;
          const hybridMargin = r.revenue > 0 ? ((r.revenue - r.paymentFee - hybridApi) / r.revenue) * 100 : 0;
          return { a, ar, hybridApi, hybridMargin, yearlySaved: (r.apiCost - hybridApi) * 12 };
        })
        .sort((x, y) => y.yearlySaved - x.yearlySaved)
        .slice(0, 3);

      document.getElementById('doc-alt-rows').innerHTML =
        alts.length === 0
          ? '<tr><td colspan="4" style="color:var(--text-soft)">Selected model is already near the lowest cost tier.</td></tr>'
          : alts
              .map(
                (x) =>
                  '<tr><td><strong>80% ' + x.a.provider + ' ' + x.a.name + ' + 20% ' + model.name + '</strong></td>' +
                  '<td class="mono">' + fmtUSD(x.hybridApi) + '/mo</td>' +
                  '<td class="mono">' + x.hybridMargin.toFixed(1) + '%</td>' +
                  '<td class="mono" style="color:var(--green);font-weight:700">Save ' + fmtUSD(x.yearlySaved) + '/yr</td></tr>'
              )
              .join('');

      const unlocked = isProUnlocked();
      const wm = document.getElementById('doc-watermark');
      const statusBadge = document.getElementById('pro-status-badge');
      if (unlocked) {
        if (licenseInput?.value) localStorage.setItem('tm_pro_key', licenseInput.value.trim());
        if (wm) wm.classList.add('hidden');
        if (statusBadge) {
          statusBadge.textContent = proExport?.enabled ? 'PRO WHITE-LABEL UNLOCKED' : t('dyn.freeBadge', '100% FREE · NO WATERMARK');
          statusBadge.className = 'badge badge-green';
        }
      } else {
        if (wm) wm.classList.remove('hidden');
        if (statusBadge) {
          statusBadge.textContent = 'FREE PREVIEW (WATERMARKED)';
          statusBadge.className = 'badge badge-amber';
        }
      }
    }

    studio.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', renderProposal));
    window.addEventListener('tm:langchange', renderProposal);
    document.getElementById('btn-print-pdf')?.addEventListener('click', () => window.print());
    document.getElementById('btn-download-json')?.addEventListener('click', () => {
      const blob = new Blob(
        [
          JSON.stringify(
            {
              agency: document.getElementById('prop-agency').value,
              client: document.getElementById('prop-client').value,
              title: document.getElementById('prop-title').value,
              color: document.getElementById('prop-color').value,
              model: modelSel.value,
              paymentId: paySel.value,
              users: Number(document.getElementById('prop-users').value),
              price: Number(document.getElementById('prop-price').value),
              runs: Number(document.getElementById('prop-runs').value),
              turns: Number(document.getElementById('prop-turns').value),
              inTokens: Number(document.getElementById('prop-in').value),
              outTokens: Number(document.getElementById('prop-out').value),
              cachePct: Number(document.getElementById('prop-cache').value),
              useBatch: Boolean(document.getElementById('prop-batch').checked),
              exportedAt: new Date().toISOString()
            },
            null,
            2
          )
        ],
        { type: 'application/json' }
      );
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'tokenmargin-proposal-config.json';
      a.click();
    });

    const importFile = document.getElementById('prop-import-file');
    document.getElementById('btn-import-json')?.addEventListener('click', () => importFile?.click());
    importFile?.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const data = JSON.parse(await file.text());
        if (data.agency) document.getElementById('prop-agency').value = data.agency;
        if (data.client) document.getElementById('prop-client').value = data.client;
        if (data.title) document.getElementById('prop-title').value = data.title;
        if (data.color) document.getElementById('prop-color').value = data.color;
        if (data.model && modelMap.has(data.model)) modelSel.value = data.model;
        const pid = data.paymentId || data.paymentProvider;
        if (pid && payMap.has(pid)) paySel.value = pid;
        if (data.users) document.getElementById('prop-users').value = data.users;
        if (data.price ?? data.saasPrice) document.getElementById('prop-price').value = data.price ?? data.saasPrice;
        if (data.runs) document.getElementById('prop-runs').value = data.runs;
        if (data.turns) document.getElementById('prop-turns').value = data.turns;
        if (data.inTokens) document.getElementById('prop-in').value = data.inTokens;
        if (data.outTokens) document.getElementById('prop-out').value = data.outTokens;
        if (data.cachePct !== undefined) document.getElementById('prop-cache').value = data.cachePct;
        if (data.useBatch !== undefined) document.getElementById('prop-batch').checked = Boolean(data.useBatch);
        renderProposal();
      } catch {
        window.alert('Invalid proposal JSON file.');
      }
      importFile.value = '';
    });

    renderProposal();
  }

  function initClickTracking() {
    document.querySelectorAll('[data-track]').forEach((el) => {
      el.addEventListener('click', () => {
        const label = el.getAttribute('data-track');
        if (typeof window.plausible === 'function') {
          window.plausible('Outbound Click', { props: { target: label } });
        }
      });
    });
  }

  function initDirectoryTable(models) {
    const tbody = document.getElementById('models-tbody');
    if (!tbody) return;
    const searchInput = document.getElementById('tbl-search');
    const providerSelect = document.getElementById('tbl-provider');
    const tierSelect = document.getElementById('tbl-tier');
    const sortSelect = document.getElementById('tbl-sort');
    const countEl = document.getElementById('tbl-count');

    const providers = Array.from(new Set(models.map((m) => m.provider))).sort();
    providers.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p;
      opt.textContent = p;
      providerSelect.appendChild(opt);
    });

    const featuredSet = new Set(window.__TM_FEATURED__ || []);

    function renderTable() {
      const q = (searchInput.value || '').trim().toLowerCase();
      const prov = providerSelect.value;
      const tier = tierSelect.value;
      const sort = sortSelect.value;

      let list = models.filter((m) => {
        if (prov && m.provider !== prov) return false;
        if (tier && m.tier !== tier) return false;
        if (q && !(m.name.toLowerCase().includes(q) || m.provider.toLowerCase().includes(q) || m.id.toLowerCase().includes(q))) {
          return false;
        }
        return true;
      });

      if (sort === 'cheapest') list.sort((a, b) => a.blendedPer1M - b.blendedPer1M);
      else if (sort === 'expensive') list.sort((a, b) => b.blendedPer1M - a.blendedPer1M);
      else if (sort === 'context') list.sort((a, b) => b.contextLength - a.contextLength);
      else list.sort((a, b) => b.created - a.created);

      countEl.textContent = t('dyn.showing', 'Showing') + ' ' + Math.min(list.length, 100) + ' ' + t('dyn.of', 'of') + ' ' + list.length + ' ' + t('dyn.matching', 'matching models');

      tbody.innerHTML = list
        .slice(0, 100)
        .map((m) => {
          const linkHtml = featuredSet.has(m.id)
            ? '<a href="/models/' + m.slug + '/"><strong>' + m.name + '</strong></a>'
            : '<strong>' + m.name + '</strong>';
          const cacheHtml = m.hasExactCache
            ? '<span class="badge badge-green">-' + m.cacheDiscountPct + '% ($' + m.cacheReadPer1M + ')</span>'
            : '<span class="badge badge-muted">N/A</span>';
          return (
            '<tr>' +
            '<td>' + linkHtml + '<div style="font-size:0.75rem;color:var(--text-soft)">' + m.provider + ' · ' + m.id + '</div></td>' +
            '<td class="mono">$' + m.inputPer1M + '</td>' +
            '<td class="mono">$' + m.outputPer1M + '</td>' +
            '<td class="mono" style="font-weight:700">$' + m.blendedPer1M + '</td>' +
            '<td>' + cacheHtml + '</td>' +
            '<td class="mono">' + fmtTokens(m.contextLength) + '</td>' +
            '<td><span class="badge badge-blue">' + m.tier + '</span></td>' +
            '</tr>'
          );
        })
        .join('');
    }

    [searchInput, providerSelect, tierSelect, sortSelect].forEach((el) => el.addEventListener('input', renderTable));
    window.addEventListener('tm:langchange', renderTable);
    renderTable();
  }

  document.addEventListener('DOMContentLoaded', async () => {
    initI18n();
    initNewsletterForms();
    initClickTracking();
    try {
      const res = await fetch('/data/models-client.json');
      const data = await res.json();
      window.__TM_FEATURED__ = data.featuredIds;
      initCalculator(data.models, data.workflows, data.paymentProviders);
      initProposalStudio(data.models, data.paymentProviders, data.proExport);
      initDirectoryTable(data.models);
    } catch (e) {
      console.error('TokenMargin init error:', e);
    }
  });
})();
`;
