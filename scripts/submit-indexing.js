/**
 * scripts/submit-indexing.js
 * ─────────────────────────────────────────────────────────────────────────────
 * METRO MITRA — Rapid Indexing Dispatcher (Google Indexing API + IndexNow)
 *
 * Usage:
 *   node scripts/submit-indexing.js --dry-run
 *   INDEXNOW_KEY=<your-key> node scripts/submit-indexing.js --indexnow
 *
 * Notes:
 * - IndexNow submits URLs from sitemaps/core-pillars.xml, wb-pages.xml, ka-pages.xml, mh-pages.xml
 * - Google Indexing API strictly targets /jobs/iti-... JobPosting URLs from sitemaps/mmt-active-iti-jobs.xml
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const shardsDir = path.join(__dirname, '../public/sitemaps');

function extractLocs(xmlFile) {
  const fullPath = path.join(shardsDir, xmlFile);
  if (!fs.existsSync(fullPath)) return [];
  const xml = fs.readFileSync(fullPath, 'utf8');
  return Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);
}

async function run() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run') || (!args.includes('--indexnow') && !args.includes('--google'));

  const coreUrls = extractLocs('core-pillars.xml');
  const wbUrls = extractLocs('wb-pages.xml');
  const kaUrls = extractLocs('ka-pages.xml');
  const mhUrls = extractLocs('mh-pages.xml');
  const jobUrls = extractLocs('mmt-active-iti-jobs.xml');
  const urgentJobUrls = extractLocs('urgent-hiring-jobs.xml');

  const indexNowUrls = [...urgentJobUrls, ...coreUrls, ...wbUrls, ...kaUrls, ...mhUrls, ...jobUrls];

  console.log(`📦 Ready for Indexing Dispatch:`);
  console.log(`   - Urgent Hiring Jobs (urgent-hiring-jobs.xml): ${urgentJobUrls.length}`);
  console.log(`   - Core Pillars: ${coreUrls.length}`);
  console.log(`   - West Bengal (wb-pages.xml): ${wbUrls.length}`);
  console.log(`   - Karnataka (ka-pages.xml): ${kaUrls.length}`);
  console.log(`   - Maharashtra (mh-pages.xml): ${mhUrls.length}`);
  console.log(`   - Active ITI JobPosting URLs (mmt-active-iti-jobs.xml): ${jobUrls.length}`);

  if (dryRun) {
    console.log('\nℹ️  Dry run complete. Pass --indexnow with INDEXNOW_KEY set to ping Bing/ChatGPT Search.');
    return;
  }

  if (args.includes('--indexnow')) {
    const key = process.env.INDEXNOW_KEY;
    if (!key) {
      console.error('❌ INDEXNOW_KEY env variable is required for --indexnow.');
      process.exit(1);
    }
    const endpoint = 'https://api.indexnow.org/IndexNow';
    const batch = indexNowUrls.slice(0, 10000);
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: 'metromitra.com',
        key,
        keyLocation: `https://metromitra.com/${key}.txt`,
        urlList: batch,
      }),
    });
    console.log(`✅ IndexNow API response status: ${res.status} (${batch.length} URLs submitted)`);
  }
}

run().catch(console.error);
