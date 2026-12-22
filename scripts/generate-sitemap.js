/**
 * scripts/generate-sitemap.js
 * ─────────────────────────────────────────────────────────────────────────────
 * METRO MITRA — Segmented & Regional Sharded XML Sitemap + Robots Generator
 * Scales to 25,000+ URLs with < 5,000 URLs per shard file.
 * Includes dedicated regional ITI shards in /public/sitemaps/*.xml
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { CORE_ROUTES } from '../src/route-manifest.js';
import { mockRoles } from '../src/data/mock/roles.js';
import { mockLocations } from '../src/data/mock/locations.js';
import { mockServices } from '../src/data/mock/services.js';
import { mockJobs } from '../src/data/mock/jobs.js';
import { URGENT_HIRING_VACANCIES } from '../src/data/urgentHiringJobs.js';
import { KARNATAKA_INDUSTRIAL_CLUSTERS } from '../src/data/karnatakaIndustrialClusters.js';
import { B2B_SERVICES_TAXONOMY } from '../src/data/b2bServicesTaxonomy.js';
import { ITI_TRADES } from '../src/data/itiTrades.js';
import { ITI_INDUSTRIAL_CLUSTERS } from '../src/data/itiIndustrialClusters.js';
import { STATE_WAGES_REGISTRY } from '../src/data/stateWagesRegistry.js';
import { isRouteInActiveWave } from '../src/config/rolloutWave.js';

const talentSitemapSeedPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src/data/talentSitemapSeed.json');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BASE_URL = 'https://metromitra.com';

function toUrl(p) {
  if (!p) return null;
  const cleanPath = p === '/' ? '' : p.replace(/\/$/, '');
  return `${BASE_URL}${cleanPath}`;
}

function chunkArray(array, size) {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

function writeUrlsetXml(filePath, urls, today) {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  urls.forEach(u => {
    xml += `  <url>\n    <loc>${u}</loc>\n    <lastmod>${today}</lastmod>\n  </url>\n`;
  });
  xml += `</urlset>`;
  fs.writeFileSync(filePath, xml);
}

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function generateSitemaps() {
  const publicDir = path.join(__dirname, '../public');
  const shardsDir = path.join(publicDir, 'sitemaps');
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });
  if (!fs.existsSync(shardsDir)) fs.mkdirSync(shardsDir, { recursive: true });

  const buckets = {
    core: [],
    locations: [],
    services: [],
    jobs: [],
    b2b: []
  };

  // Dedicated Regional & ITI Sitemap Shards (/sitemaps/*.xml)
  const itiShards = {
    'core-pillars': [],
    'wb-pages': [],
    'ka-pages': [],
    'mh-pages': [],
    'pan-india-north': [],
    'pan-india-west': [],
    'pan-india-south': [],
    'pan-india-east': [],
    'mmt-active-iti-jobs': [],
    'urgent-hiring-jobs': [],
  };

  // 1. Core Evergreen
  CORE_ROUTES.forEach(r => buckets.core.push(toUrl(r)));
  mockServices.forEach(s => {
    buckets.services.push(toUrl(`/services/${s.slug}`));
    buckets.services.push(toUrl(`/services/${s.slug}/hire`));
    buckets.b2b.push(toUrl(`/hire-workers/${s.slug}`));
  });
  mockRoles.forEach(r => buckets.jobs.push(toUrl(`/jobs/${r.slug}`)));
  buckets.jobs.push(toUrl('/jobs/urgent-hiring'));
  itiShards['core-pillars'].push(toUrl('/jobs/urgent-hiring'));
  itiShards['urgent-hiring-jobs'].push(toUrl('/jobs/urgent-hiring'));
  URGENT_HIRING_VACANCIES.forEach(vacancy => {
    const vacUrl = toUrl(vacancy.canonicalPath);
    buckets.jobs.push(vacUrl);
    itiShards['urgent-hiring-jobs'].push(vacUrl);
    itiShards['pan-india-south'].push(vacUrl);
  });
  mockJobs.forEach(job => {
    if ((job.status === 'active' || job.status === 'ACTIVE') && !job.isDemo && job.indexabilityStatus !== 'noindex') {
      const detailUrl = toUrl(`/jobs/detail/${job.id}`);
      buckets.jobs.push(detailUrl);
      itiShards['urgent-hiring-jobs'].push(detailUrl);
    }
  });

  // 2. Locations
  mockLocations.forEach(loc => {
    buckets.locations.push(toUrl(`/jobs/location/${loc.slug}`));
  });

  // 3. Matrix: B2C Services x Locations
  mockServices.forEach(s => {
    mockLocations.forEach(loc => {
      buckets.services.push(toUrl(`/services/${s.slug}/${loc.slug}`));
    });
  });

  // 4. Matrix: Worker Jobs x Locations
  mockRoles.forEach(r => {
    mockLocations.forEach(loc => {
      buckets.jobs.push(toUrl(`/jobs/${r.slug}/${loc.slug}`));
    });
  });

  // 5. Matrix: B2B Manpower x Locations
  mockServices.forEach(s => {
    mockLocations.forEach(loc => {
      buckets.b2b.push(toUrl(`/hire-workers/${s.slug}/${loc.slug}`));
    });
  });

  // 6. Karnataka B2B Legacy Hierarchy
  buckets.core.push(toUrl('/karnataka'));
  buckets.core.push(toUrl('/karnataka/guides/karnataka-minimum-wages-2026-contract-labour'));
  buckets.core.push(toUrl('/karnataka/calculators/bulk-manpower-cost'));
  itiShards['ka-pages'].push(toUrl('/karnataka'));
  itiShards['ka-pages'].push(toUrl('/karnataka/guides/karnataka-minimum-wages-2026-contract-labour'));
  itiShards['ka-pages'].push(toUrl('/karnataka/calculators/bulk-manpower-cost'));

  B2B_SERVICES_TAXONOMY.forEach(svc => {
    buckets.b2b.push(toUrl(`/karnataka/services/${svc.slug}`));
    KARNATAKA_INDUSTRIAL_CLUSTERS.forEach(cluster => {
      buckets.b2b.push(toUrl(`/karnataka/manpower/${svc.slug}-in-${cluster.slug}`));
    });
  });

  KARNATAKA_INDUSTRIAL_CLUSTERS.forEach(cluster => {
    buckets.locations.push(toUrl(`/karnataka/locations/${cluster.slug}`));
  });

  // 7. New MMT ITI Lead Machine Dedicated Shards (/sitemaps/*.xml)
  itiShards['core-pillars'].push(toUrl('/hire-iti-technicians'));
  itiShards['core-pillars'].push(toUrl('/jobs/iti-technicians'));
  itiShards['core-pillars'].push(toUrl('/guides/zero-brokerage-iti-technician-hiring-benchmark-2026'));

  Object.values(STATE_WAGES_REGISTRY).forEach(st => {
    const stateHubUrl = toUrl(`/locations/${st.stateSlug}/iti-manpower`);
    itiShards['core-pillars'].push(stateHubUrl);
    if (st.stateSlug === 'west-bengal') itiShards['wb-pages'].push(stateHubUrl);
    else if (st.stateSlug === 'karnataka') itiShards['ka-pages'].push(stateHubUrl);
    else if (st.stateSlug === 'maharashtra') itiShards['mh-pages'].push(stateHubUrl);
    else itiShards[`pan-india-${st.regionZone}`]?.push(stateHubUrl);
  });

  ITI_TRADES.forEach(trade => {
    const hireHubUrl = toUrl(`/hire/${trade.urlTradeSlug}`);
    const jobHubUrl = toUrl(`/jobs/${trade.urlTradeSlug}`);
    itiShards['core-pillars'].push(hireHubUrl);
    itiShards['mmt-active-iti-jobs'].push(jobHubUrl);

    ITI_INDUSTRIAL_CLUSTERS.forEach(cluster => {
      if (!isRouteInActiveWave(trade.rank, cluster)) return;

      const hireComboUrl = toUrl(`/hire/${trade.urlTradeSlug}-in-${cluster.slug}`);
      const jobComboUrl = toUrl(`/jobs/${trade.urlTradeSlug}-jobs-in-${cluster.slug}`);

      // Put every JobPosting URL in dedicated Google Indexing API shard
      itiShards['mmt-active-iti-jobs'].push(jobComboUrl);

      // Route demand (and state pages) into geographic shards
      if (cluster.stateSlug === 'west-bengal') {
        itiShards['wb-pages'].push(hireComboUrl);
      } else if (cluster.stateSlug === 'karnataka') {
        itiShards['ka-pages'].push(hireComboUrl);
      } else if (cluster.stateSlug === 'maharashtra') {
        itiShards['mh-pages'].push(hireComboUrl);
      } else {
        const zoneShard = `pan-india-${cluster.regionZone}`;
        if (itiShards[zoneShard]) {
          itiShards[zoneShard].push(hireComboUrl);
        }
      }
    });
  });

  const today = new Date().toISOString().split('T')[0];
  const CHUNK_SIZE = 5000;
  const sitemapRelPaths = [];
  let grandTotal = 0;

  // Dedicated Unified Talent Database Sitemap (/sitemap-talent.xml — threshold >= 10 profiles)
  try {
    const talentUrls = [toUrl('/talent-database')];
    if (fs.existsSync(talentSitemapSeedPath)) {
      const seed = JSON.parse(fs.readFileSync(talentSitemapSeedPath, 'utf8'));
      for (const c of seed.cities || []) {
        if (c?.path && Number(c.count) >= 10) talentUrls.push(toUrl(`/talent-database/${c.path}`));
      }
      for (const k of seed.combos || []) {
        if (k?.path && Number(k.count) >= 10) talentUrls.push(toUrl(`/talent-database/${k.path}`));
      }
    }
    const uniqueTalentUrls = [...new Set(talentUrls.filter(Boolean))];
    writeUrlsetXml(path.join(publicDir, 'sitemap-talent.xml'), uniqueTalentUrls, today);
    console.log(`✅ sitemap-talent.xml generated with ${uniqueTalentUrls.length} URLs`);
    sitemapRelPaths.push('sitemap-talent.xml');
    grandTotal += uniqueTalentUrls.length;
  } catch (err) {
    console.warn('⚠️ Failed to generate sitemap-talent.xml:', err?.message);
  }

  // Write root buckets
  for (const [category, rawUrls] of Object.entries(buckets)) {
    const urls = [...new Set(rawUrls.filter(Boolean))];
    if (urls.length === 0) continue;

    const chunks = chunkArray(urls, CHUNK_SIZE);
    chunks.forEach((chunk, index) => {
      const filename = chunks.length > 1
        ? `sitemap-${category}-${index + 1}.xml`
        : `sitemap-${category}.xml`;
      writeUrlsetXml(path.join(publicDir, filename), chunk, today);
      console.log(`✅ ${filename} generated with ${chunk.length} URLs`);
      sitemapRelPaths.push(filename);
      grandTotal += chunk.length;
    });
  }

  // Write dedicated /sitemaps/*.xml shards (capped cleanly at 5,000 per file)
  for (const [shardName, rawUrls] of Object.entries(itiShards)) {
    const urls = [...new Set(rawUrls.filter(Boolean))];
    if (urls.length === 0) continue;

    const chunks = chunkArray(urls, CHUNK_SIZE);
    chunks.forEach((chunk, index) => {
      const filename = chunks.length > 1
        ? `${shardName}-${index + 1}.xml`
        : `${shardName}.xml`;
      const relPath = `sitemaps/${filename}`;
      writeUrlsetXml(path.join(shardsDir, filename), chunk, today);
      console.log(`✅ ${relPath} generated with ${chunk.length} URLs`);
      sitemapRelPaths.push(relPath);
      grandTotal += chunk.length;
    });
  }

  // Master Sitemap Index (both /sitemap.xml and /sitemap_index.xml)
  let indexXml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  indexXml += `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  sitemapRelPaths.forEach(relPath => {
    indexXml += `  <sitemap>\n    <loc>${BASE_URL}/${relPath}</loc>\n    <lastmod>${today}</lastmod>\n  </sitemap>\n`;
  });
  indexXml += `</sitemapindex>`;

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), indexXml);
  fs.writeFileSync(path.join(publicDir, 'sitemap_index.xml'), indexXml);
  console.log(`\n🎉 sitemap.xml & sitemap_index.xml generated with ${sitemapRelPaths.length} sitemaps and ${grandTotal} total URL entries!\n`);

  // Robots.txt (Strict Parameter Hygiene & Crawl Trap Prevention)
  const robotsTxt = `# METRO MITRA — Crawler & Generative Engine Policy
User-agent: *
Allow: /
Disallow: /*?q=
Disallow: /*?filter=
Disallow: /*?sort=
Disallow: /*?utm_
Disallow: /company/dashboard/
Disallow: /company/requests/
Disallow: /contractor/dashboard/
Disallow: /user/orders
Disallow: /checkout

# Search Engines
User-agent: Googlebot
Allow: /
User-agent: Bingbot
Allow: /

# AI Answer Engines & Generative Search
User-agent: Google-Extended
Allow: /
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Applebot
Allow: /

# Canonical Sitemap Index
Sitemap: ${BASE_URL}/sitemap.xml
Sitemap: ${BASE_URL}/sitemap_index.xml
`;

  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt);
  console.log(`✅ robots.txt generated successfully.\n`);

  // Sync to dist/ if it exists so validate-prerender.js sees everything
  const distDir = path.join(__dirname, '../dist');
  if (fs.existsSync(distDir)) {
    for (const relPath of sitemapRelPaths) {
      if (!relPath.includes('/')) {
        const srcFile = path.join(publicDir, relPath);
        if (fs.existsSync(srcFile)) fs.copyFileSync(srcFile, path.join(distDir, relPath));
      }
    }
    copyDirRecursive(shardsDir, path.join(distDir, 'sitemaps'));
    fs.copyFileSync(path.join(publicDir, 'sitemap.xml'), path.join(distDir, 'sitemap.xml'));
    fs.copyFileSync(path.join(publicDir, 'sitemap_index.xml'), path.join(distDir, 'sitemap_index.xml'));
    fs.copyFileSync(path.join(publicDir, 'robots.txt'), path.join(distDir, 'robots.txt'));
    console.log(`✅ All sitemaps, shards, and robots.txt synced to dist/`);
  }
}

generateSitemaps();
