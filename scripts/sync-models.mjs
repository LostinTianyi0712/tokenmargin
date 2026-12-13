import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const HISTORY_DIR = path.join(DATA_DIR, 'history');
const MODELS_FILE = path.join(DATA_DIR, 'models.json');
const META_FILE = path.join(DATA_DIR, 'sync-meta.json');
const HISTORY_INDEX_FILE = path.join(DATA_DIR, 'history-index.json');
const SOURCE_URL = 'https://openrouter.ai/api/v1/models';

const PROVIDER_LABELS = {
  openai: 'OpenAI',
  anthropic: 'Anthropic',
  google: 'Google',
  deepseek: 'DeepSeek',
  qwen: 'Qwen',
  'meta-llama': 'Meta',
  meta: 'Meta',
  'x-ai': 'xAI',
  mistralai: 'Mistral',
  cohere: 'Cohere',
  amazon: 'Amazon',
  perplexity: 'Perplexity',
  minimax: 'MiniMax',
  moonshotai: 'Moonshot',
  'z-ai': 'Zhipu AI',
  xiaomi: 'Xiaomi',
  nvidia: 'NVIDIA',
  microsoft: 'Microsoft',
  bytedance: 'ByteDance'
};

const PRIORITY_PROVIDERS = new Set([
  'openai',
  'anthropic',
  'google',
  'deepseek',
  'qwen',
  'meta-llama',
  'meta',
  'x-ai',
  'mistralai',
  'moonshotai',
  'minimax',
  'z-ai'
]);

function toSlug(id) {
  return id
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function roundPrice(num) {
  if (!Number.isFinite(num)) return 0;
  if (num >= 10) return Number(num.toFixed(2));
  if (num >= 1) return Number(num.toFixed(3));
  if (num >= 0.01) return Number(num.toFixed(4));
  return Number(num.toFixed(5));
}

function classifyTier(blendedPer1M) {
  if (blendedPer1M < 0.3) return 'ultra-value';
  if (blendedPer1M < 1.2) return 'value';
  if (blendedPer1M < 4.5) return 'balanced';
  return 'frontier';
}

function formatProvider(raw) {
  const key = raw.toLowerCase();
  if (PROVIDER_LABELS[key]) return PROVIDER_LABELS[key];
  return raw
    .split(/[-_]/)
    .map((s) => (s ? s[0].toUpperCase() + s.slice(1) : ''))
    .join(' ');
}

function cleanDisplayName(name, id) {
  const base = (name || id).replace(/^[^:]+:\s*/, '').trim();
  return base || id;
}

async function readJsonSafe(filePath, fallback) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function main() {
  console.log(`[sync] Fetching live model catalog from ${SOURCE_URL} ...`);
  const res = await fetch(SOURCE_URL, {
    headers: { 'User-Agent': 'TokenMargin-SyncBot/1.1' }
  });
  if (!res.ok) {
    throw new Error(`OpenRouter API returned HTTP ${res.status}`);
  }
  const json = await res.json();
  const rawModels = Array.isArray(json.data) ? json.data : [];
  console.log(`[sync] Received ${rawModels.length} raw entries.`);

  const batchIndex = new Map();
  for (const m of rawModels) {
    if (typeof m.id === 'string' && m.id.endsWith(':batch')) {
      const parentId = m.id.slice(0, -6);
      const pIn = Number(m.pricing?.prompt);
      const pOut = Number(m.pricing?.completion);
      if (Number.isFinite(pIn) && Number.isFinite(pOut) && pIn > 0 && pOut > 0) {
        batchIndex.set(parentId, {
          inputPer1M: roundPrice(pIn * 1_000_000),
          outputPer1M: roundPrice(pOut * 1_000_000)
        });
      }
    }
  }

  const cleaned = [];
  const seenSlugs = new Set();

  for (const m of rawModels) {
    const id = String(m.id || '').trim();
    if (!id || id.startsWith('~') || id.includes(':')) continue;
    if (/^(openrouter|switchpoint)\//i.test(id)) continue;

    const promptPerTok = Number(m.pricing?.prompt);
    const completionPerTok = Number(m.pricing?.completion);
    if (!Number.isFinite(promptPerTok) || !Number.isFinite(completionPerTok)) continue;
    if (promptPerTok <= 0 || completionPerTok <= 0) continue;

    const slug = toSlug(id);
    if (seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);

    const [rawProvider] = id.split('/');
    const inputPer1M = roundPrice(promptPerTok * 1_000_000);
    const outputPer1M = roundPrice(completionPerTok * 1_000_000);
    const blendedPer1M = roundPrice((inputPer1M * 3 + outputPer1M) / 4);

    const cacheReadRaw = Number(m.pricing?.input_cache_read);
    const hasExactCache = Number.isFinite(cacheReadRaw) && cacheReadRaw > 0 && cacheReadRaw < promptPerTok;
    const cacheReadPer1M = hasExactCache ? roundPrice(cacheReadRaw * 1_000_000) : null;
    const cacheDiscountPct = hasExactCache ? Math.round((1 - cacheReadRaw / promptPerTok) * 100) : null;

    const batchExact = batchIndex.get(id) || null;
    const overrides = Array.isArray(m.pricing?.overrides) ? m.pricing.overrides : [];
    const longCtxOverride = overrides.find(
      (o) => Number(o?.min_prompt_tokens) > 0 && Number(o?.prompt) > promptPerTok
    );

    const webSearchPerReq = Number(m.pricing?.web_search);
    const contextLength = Number(m.context_length) || 0;
    const created = Number(m.created) || 0;
    const isPriorityProvider = PRIORITY_PROVIDERS.has(rawProvider.toLowerCase());

    cleaned.push({
      id,
      slug,
      providerKey: rawProvider.toLowerCase(),
      provider: formatProvider(rawProvider),
      name: cleanDisplayName(m.name, id),
      fullName: m.name || id,
      description: String(m.description || '').replace(/\s+/g, ' ').trim().slice(0, 240),
      contextLength,
      created,
      inputPer1M,
      outputPer1M,
      blendedPer1M,
      tier: classifyTier(blendedPer1M),
      hasExactCache,
      cacheReadPer1M,
      cacheDiscountPct,
      hasExactBatch: Boolean(batchExact),
      batchInputPer1M: batchExact ? batchExact.inputPer1M : roundPrice(inputPer1M * 0.5),
      batchOutputPer1M: batchExact ? batchExact.outputPer1M : roundPrice(outputPer1M * 0.5),
      longContextWarning: longCtxOverride
        ? {
            thresholdTokens: Number(longCtxOverride.min_prompt_tokens),
            inputPer1M: roundPrice(Number(longCtxOverride.prompt) * 1_000_000),
            outputPer1M: roundPrice(Number(longCtxOverride.completion) * 1_000_000)
          }
        : null,
      webSearchPerReq: Number.isFinite(webSearchPerReq) && webSearchPerReq > 0 ? webSearchPerReq : null,
      isPriorityProvider
    });
  }

  cleaned.sort((a, b) => {
    if (a.isPriorityProvider !== b.isPriorityProvider) return a.isPriorityProvider ? -1 : 1;
    return b.created - a.created;
  });

  const featured = [];
  const providerCounts = new Map();
  for (const m of cleaned) {
    if (!m.isPriorityProvider) continue;
    const count = providerCounts.get(m.providerKey) || 0;
    if (count >= 7) continue;
    featured.push(m);
    providerCounts.set(m.providerKey, count + 1);
    if (featured.length >= 48) break;
  }

  await fs.mkdir(HISTORY_DIR, { recursive: true });
  const syncedAt = new Date().toISOString();
  const today = syncedAt.slice(0, 10);

  // Archive compact daily snapshot for proprietary historical price tracking
  const snapshotMap = {};
  for (const m of cleaned) {
    snapshotMap[m.id] = [m.inputPer1M, m.outputPer1M, m.blendedPer1M, m.cacheReadPer1M];
  }
  await fs.writeFile(
    path.join(HISTORY_DIR, `${today}.json`),
    JSON.stringify({ date: today, count: cleaned.length, prices: snapshotMap }),
    'utf8'
  );

  // Compare against earliest available prior snapshot (up to 30 days back) + previous run
  const historyFiles = (await fs.readdir(HISTORY_DIR))
    .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
    .sort();

  const priorFile = historyFiles.length >= 2 ? historyFiles[historyFiles.length - 2] : null;
  const baselineFile = historyFiles.length >= 2 ? historyFiles[Math.max(0, historyFiles.length - 31)] : null;
  const priorSnap = priorFile ? await readJsonSafe(path.join(HISTORY_DIR, priorFile), null) : null;
  const baselineSnap = baselineFile ? await readJsonSafe(path.join(HISTORY_DIR, baselineFile), null) : null;

  const priceDrops = [];
  const priceIncreases = [];
  const newlyDetected = [];

  if (baselineSnap?.prices) {
    for (const m of cleaned) {
      const oldArr = baselineSnap.prices[m.id];
      if (!oldArr) {
        newlyDetected.push({
          id: m.id,
          slug: m.slug,
          name: m.name,
          provider: m.provider,
          blendedPer1M: m.blendedPer1M,
          inputPer1M: m.inputPer1M,
          outputPer1M: m.outputPer1M
        });
      } else {
        const oldBlended = Number(oldArr[2]);
        if (oldBlended > 0 && m.blendedPer1M < oldBlended * 0.97) {
          priceDrops.push({
            id: m.id,
            slug: m.slug,
            name: m.name,
            provider: m.provider,
            oldBlended,
            newBlended: m.blendedPer1M,
            dropPct: Math.round((1 - m.blendedPer1M / oldBlended) * 100),
            sinceDate: baselineSnap.date
          });
        } else if (oldBlended > 0 && m.blendedPer1M > oldBlended * 1.03) {
          priceIncreases.push({
            id: m.id,
            slug: m.slug,
            name: m.name,
            provider: m.provider,
            oldBlended,
            newBlended: m.blendedPer1M,
            risePct: Math.round((m.blendedPer1M / oldBlended - 1) * 100),
            sinceDate: baselineSnap.date
          });
        }
      }
    }
  }
  priceDrops.sort((a, b) => b.dropPct - a.dropPct);

  // Compute tier medians and recent releases (sorted by created timestamp)
  const tierStats = ['ultra-value', 'value', 'balanced', 'frontier'].map((tier) => {
    const arr = cleaned.filter((m) => m.tier === tier).map((m) => m.blendedPer1M).sort((a, b) => a - b);
    const median = arr.length ? arr[Math.floor(arr.length / 2)] : 0;
    const min = arr.length ? arr[0] : 0;
    const max = arr.length ? arr[arr.length - 1] : 0;
    return { tier, count: arr.length, min, median, max };
  });

  const recentReleases = [...cleaned]
    .filter((m) => m.created > 0)
    .sort((a, b) => b.created - a.created)
    .slice(0, 15)
    .map((m) => ({
      id: m.id,
      slug: m.slug,
      provider: m.provider,
      name: m.name,
      createdDate: new Date(m.created * 1000).toISOString().slice(0, 10),
      inputPer1M: m.inputPer1M,
      outputPer1M: m.outputPer1M,
      blendedPer1M: m.blendedPer1M,
      cacheDiscountPct: m.cacheDiscountPct,
      hasPage: featured.some((f) => f.id === m.id)
    }));

  const historyIndex = {
    updatedAt: syncedAt,
    snapshotDaysTracked: historyFiles.length,
    firstSnapshotDate: historyFiles[0]?.replace('.json', '') || today,
    latestSnapshotDate: today,
    comparedAgainstDate: baselineSnap?.date || priorSnap?.date || today,
    tierStats,
    priceDrops: priceDrops.slice(0, 30),
    priceIncreases: priceIncreases.slice(0, 15),
    newlyDetected: newlyDetected.slice(0, 20),
    recentReleases
  };

  const payload = {
    syncedAt,
    source: SOURCE_URL,
    totalCount: cleaned.length,
    featuredCount: featured.length,
    featuredIds: featured.map((m) => m.id),
    models: cleaned
  };

  const meta = {
    syncedAt,
    totalModels: cleaned.length,
    featuredModels: featured.length,
    providersCount: new Set(cleaned.map((m) => m.providerKey)).size,
    modelsWithExactCache: cleaned.filter((m) => m.hasExactCache).length,
    modelsWithLongContextCliff: cleaned.filter((m) => m.longContextWarning).length,
    snapshotDaysTracked: historyFiles.length,
    cheapestModel: [...cleaned].sort((a, b) => a.blendedPer1M - b.blendedPer1M)[0] || null,
    newestFeatured: featured.slice(0, 6).map((m) => ({
      id: m.id,
      provider: m.provider,
      name: m.name,
      inputPer1M: m.inputPer1M,
      outputPer1M: m.outputPer1M,
      cacheDiscountPct: m.cacheDiscountPct
    })),
    diff: {
      newModelsCount: newlyDetected.length,
      priceDropsCount: priceDrops.length,
      newModels: newlyDetected.slice(0, 10),
      priceDrops: priceDrops.slice(0, 10)
    }
  };

  await Promise.all([
    fs.writeFile(MODELS_FILE, JSON.stringify(payload, null, 2), 'utf8'),
    fs.writeFile(META_FILE, JSON.stringify(meta, null, 2), 'utf8'),
    fs.writeFile(HISTORY_INDEX_FILE, JSON.stringify(historyIndex, null, 2), 'utf8')
  ]);

  console.log(`[sync] Saved ${cleaned.length} paid API models (${featured.length} featured) across ${meta.providersCount} providers.`);
  console.log(`[sync] Archived daily snapshot data/history/${today}.json (${historyFiles.length} day(s) tracked).`);
  console.log(`[sync] Price drops detected: ${priceDrops.length} | New models: ${newlyDetected.length}`);
}

main().catch((err) => {
  console.error('[sync] Failed:', err);
  process.exit(1);
});
