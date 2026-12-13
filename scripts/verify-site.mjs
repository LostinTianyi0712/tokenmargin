import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

async function walkHtml(dir, out = []) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) await walkHtml(full, out);
    else if (e.name.endsWith('.html') && !/^google[a-f0-9]+\.html$/i.test(e.name)) out.push(full);
  }
  return out;
}

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  const errors = [];
  const requiredFiles = [
    'index.html',
    'price-drops/index.html',
    'proposal/index.html',
    'saas-margin/index.html',
    'assets/style.css',
    'assets/app.js',
    'data/models-client.json',
    'sitemap.xml',
    'robots.txt',
    'llms.txt'
  ];

  for (const rel of requiredFiles) {
    if (!(await exists(path.join(DIST, rel)))) {
      errors.push(`Missing required artifact: dist/${rel}`);
    }
  }

  if (!(await exists(path.join(ROOT, 'data', 'history-index.json')))) {
    errors.push('Missing historical archive index: data/history-index.json');
  }

  const htmlFiles = await walkHtml(DIST);
  let checkedLinks = 0;

  for (const file of htmlFiles) {
    const html = await fs.readFile(file, 'utf8');
    if (!html.includes('<title>') || !html.includes('rel="canonical"')) {
      errors.push(`Missing SEO title/canonical in ${path.relative(DIST, file)}`);
    }
    const hrefMatches = html.matchAll(/href="(\/[^"#?]*)"/g);
    for (const m of hrefMatches) {
      const target = m[1];
      checkedLinks++;
      const clean = target === '/' ? 'index.html' : target.endsWith('/') ? `${target.slice(1)}index.html` : target.slice(1);
      if (!(await exists(path.join(DIST, clean)))) {
        errors.push(`Broken internal link ${target} in ${path.relative(DIST, file)}`);
      }
    }
    const ldMatches = html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g);
    for (const m of ldMatches) {
      try {
        JSON.parse(m[1]);
      } catch (e) {
        errors.push(`Invalid JSON-LD in ${path.relative(DIST, file)}: ${e.message}`);
      }
    }
  }

  const sitemap = await fs.readFile(path.join(DIST, 'sitemap.xml'), 'utf8');
  const locCount = (sitemap.match(/<loc>/g) || []).length;
  if (locCount !== htmlFiles.length) {
    errors.push(`Sitemap URL count (${locCount}) does not match HTML page count (${htmlFiles.length})`);
  }

  const clientJson = JSON.parse(await fs.readFile(path.join(DIST, 'data', 'models-client.json'), 'utf8'));
  if (!Array.isArray(clientJson.models) || clientJson.models.length < 50) {
    errors.push(`Expected >= 50 live models in models-client.json, found ${clientJson.models?.length}`);
  }

  if (errors.length > 0) {
    console.error(`[verify] FAILED with ${errors.length} error(s):`);
    for (const err of errors.slice(0, 20)) console.error('  -', err);
    process.exit(1);
  }

  console.log(`[verify] PASSED!`);
  console.log(`         - HTML pages verified: ${htmlFiles.length}`);
  console.log(`         - Internal links verified: ${checkedLinks} (0 broken)`);
  console.log(`         - Sitemap URLs: ${locCount}`);
  console.log(`         - Live models in client payload: ${clientJson.models.length}`);
}

main().catch((err) => {
  console.error('[verify] Error:', err);
  process.exit(1);
});
