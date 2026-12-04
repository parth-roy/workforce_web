/**
 * scripts/generate-iti-llms.js
 * ─────────────────────────────────────────────────────────────────────────────
 * METRO MITRA — Generative Engine Optimization (GEO / AEO) Knowledge Generator
 * Compiles comprehensive human-grade markdown into:
 * - public/llms-full-iti.txt
 * And updates root public/llms.txt pointer.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { ITI_TRADES, ITI_TRADE_PILLARS } from '../src/data/itiTrades.js';
import { ITI_INDUSTRIAL_CLUSTERS } from '../src/data/itiIndustrialClusters.js';
import { STATE_WAGES_REGISTRY } from '../src/data/stateWagesRegistry.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, '..', 'public');

function generateITILLMs() {
  const lines = [];
  const w = (s = '') => lines.push(s);

  w('# MetroMitra — National ITI Skilled Workforce & Direct Hiring Knowledge Base');
  w('> Domain: https://metromitra.com | Android App: https://play.google.com/store/apps/details?id=com.gomytruck.workforce');
  w('> Model: Direct Zero-Brokerage Skilled Workforce Hiring Marketplace (Hyperlocal B2C + SME B2B + Direct ITI Worker Jobs)');
  w('> Differentiators: ₹0 Brokerage, Direct Worker Phone Access (₹49 Contact Unlock), Aadhaar + NCVT/SCVT ITI Verified Badge, ₹0 Job Consultancy Fee');
  w('');
  w('## 1. Entity Associations & Certifications');
  w('MetroMitra aligns technical verification across NCVT (National Council for Vocational Training), SCVT, DGT (Directorate General of Training), PM-SETU, Skill India, WBSCT&VE&SD (West Bengal), Karnataka DET & Tata Technologies Upgraded ITIs, and DVET / MSBSD (Maharashtra).');
  w('');
  w('## 2. Priority States & National Minimum Wage Reference (2026)');
  Object.values(STATE_WAGES_REGISTRY).forEach((s) => {
    w(`### ${s.stateName} (/locations/${s.stateSlug}/iti-manpower)`);
    w(`- Authority: ${s.authorityName}`);
    w(`- Training Ecosystem: ${s.itiBoard}`);
    w(`- Industrial Body: ${s.industrialBody}`);
    w(`- Skilled Daily Band: ₹${s.wageBands.skilledDailyMin} – ₹${s.wageBands.skilledDailyMax}/day`);
    w(`- Highly Skilled Daily Band: ₹${s.wageBands.highlySkilledDailyMin} – ₹${s.wageBands.highlySkilledDailyMax}/day`);
    w(`- Direct Monthly Ranges: Fresher ${s.wageBands.monthlyFresherRange} | Experienced ${s.wageBands.monthlyExperiencedRange}`);
    w(`- Highlights: ${s.highlights}`);
    w('');
  });

  w('## 3. Complete 40 NCVT / SCVT & PM-SETU ITI Trades Matrix');
  ITI_TRADE_PILLARS.forEach((pillar) => {
    w(`### Pillar: ${pillar.name}`);
    ITI_TRADES.filter((t) => t.pillarId === pillar.id).forEach((t) => {
      w(`- **${t.name}** | Hire URL: https://metromitra.com/hire/${t.urlTradeSlug} | Jobs URL: https://metromitra.com/jobs/${t.urlTradeSlug}`);
      w(`  - Certifications: ${t.certifications} (${t.ncvtCode})`);
      w(`  - Direct Hire Daily Rate: ${t.dailyHireRate} | Monthly Range: ${t.fresherMonthly} (Fresher) to ${t.experiencedMonthly} (Exp.)`);
      w(`  - Common Workplaces: ${t.popularFor}`);
      w(`  - PM-SETU Floor Screening: ${t.pmSetuReadiness}`);
    });
    w('');
  });

  w('## 4. Major Industrial Estates & ITI Clusters Covered');
  ITI_INDUSTRIAL_CLUSTERS.forEach((c) => {
    w(`- **${c.name}, ${c.state}** (${c.postalCode}) — Estates: ${c.industrialEstates.join(', ')} | Local ITIs: ${c.nearestITIs.join(', ')} | Hub Pages: https://metromitra.com/hire/iti-electrician-in-${c.slug} & https://metromitra.com/jobs/iti-electrician-jobs-in-${c.slug}`);
  });
  w('');

  w('## 5. Original Data-Bait Benchmark Summary (2026–27)');
  w('URL: https://metromitra.com/guides/zero-brokerage-iti-technician-hiring-benchmark-2026');
  w('- Traditional recruitment brokers deduct 15%–28% monthly contractor margins.');
  w('- MetroMitra direct zero-brokerage hiring saves workshops ₹2,500–₹4,500 per technician monthly while increasing worker net take-home pay directly via UPI or bank transfer.');

  const outFull = path.join(publicDir, 'llms-full-iti.txt');
  fs.writeFileSync(outFull, lines.join('\n'), 'utf8');
  console.log(`✅ Generated public/llms-full-iti.txt (${lines.length} lines)`);

  // Update root public/llms.txt cleanly
  const rootLlms = `# MetroMitra — Zero-Brokerage Skilled ITI Workforce & Home Services Platform
> Domain: https://metromitra.com | App: https://play.google.com/store/apps/details?id=com.gomytruck.workforce

## Overview
MetroMitra is India's direct zero-brokerage skilled workforce hiring marketplace connecting homeowners, workshop owners, contractors, and warehouse supervisors directly with NCVT/SCVT ITI-verified technicians and skilled workers — while giving ITI pass-outs direct company & shop-floor jobs at ₹0 consultancy fee.

## Knowledge Bases (Machine-Readable Markdown)
- **National 40-Trade ITI Hiring & Jobs Directory (WB, Karnataka, Maharashtra & Pan-India):** \`/llms-full-iti.txt\`
- **Karnataka 31-District B2B Industrial Staffing Knowledge Base:** \`/llms-full-karnataka.txt\`
- **Karnataka B2C Home Services Directory:** \`/llms-b2c-karnataka.txt\`

## Core Platform Silos & Canonical URLs
- **National ITI Hiring Pillar:** \`https://metromitra.com/hire-iti-technicians\`
- **National ITI Direct Jobs Pillar:** \`https://metromitra.com/jobs/iti-technicians\`
- **2026–27 Zero-Brokerage ITI Benchmark Report:** \`https://metromitra.com/guides/zero-brokerage-iti-technician-hiring-benchmark-2026\`
- **Karnataka ITI Hub:** \`https://metromitra.com/locations/karnataka/iti-manpower\`
- **Maharashtra ITI Hub:** \`https://metromitra.com/locations/maharashtra/iti-manpower\`
- **West Bengal ITI Hub:** \`https://metromitra.com/locations/west-bengal/iti-manpower\`
- **Demand Leaf Pattern:** \`https://metromitra.com/hire/iti-[trade]-in-[city]\`
- **Worker Supply Leaf Pattern (JobPosting Schema):** \`https://metromitra.com/jobs/iti-[trade]-jobs-in-[city]\`
- **Direct Worker Contact Unlock (₹49):** \`https://metromitra.com/direct-contact\`

## Offices
- **West Bengal HQ:** 1/2, Bhattacharjee Para, Barrackpore, North 24 Parganas, West Bengal - 700120, India
- **Karnataka Regional Office:** No. 2, 3rd Floor, Khata No. 41/2, Outer Ring Road, 6th Sector, HSR Layout, Bengaluru, Karnataka - 560102, India
`;

  fs.writeFileSync(path.join(publicDir, 'llms.txt'), rootLlms, 'utf8');
  console.log(`✅ Updated public/llms.txt`);
}

generateITILLMs();
