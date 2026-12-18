/**
 * src/route-manifest.js
 * ─────────────────────────────────────────────────────────────────────────────
 * METRO MITRA — 22,000+ Programmatic Route Manifest
 * Aligned with 20k PSEO Master Blueprint
 */

import { mockServices } from './data/mock/services.js';
import { mockRoles } from './data/mock/roles.js';
import { mockLocations } from './data/mock/locations.js';
import { mockJobs } from './data/mock/jobs.js';
import { URGENT_HIRING_VACANCIES } from './data/urgentHiringJobs.js';
import { KARNATAKA_INDUSTRIAL_CLUSTERS } from './data/karnatakaIndustrialClusters.js';
import { B2B_SERVICES_TAXONOMY } from './data/b2bServicesTaxonomy.js';
import { ITI_TRADES } from './data/itiTrades.js';
import { ITI_INDUSTRIAL_CLUSTERS } from './data/itiIndustrialClusters.js';
import { STATE_WAGES_REGISTRY } from './data/stateWagesRegistry.js';
import { isRouteInActiveWave } from './config/rolloutWave.js';

export const CORE_ROUTES = [
  '/',
  '/jobs',
  '/jobs/urgent-hiring',
  '/services',
  '/hire-workers',
  '/for-contractors',
  '/for-companies',
  '/jobs/roles',
  '/join-as-worker',
  '/workers/how-it-works',
  '/workers/faq',
  '/services/categories',
  '/services/how-it-works',
  '/services/faq',
  '/about',
  '/contact',
  '/faq',
  '/guides',
  '/direct-contact',
  '/directory',
  '/locations'
];

const routeSet = new Set(CORE_ROUTES);

function addRoute(r) {
  if (r && typeof r === 'string' && r.startsWith('/')) {
    routeSet.add(r);
  }
}

// 1. Role Hubs & Specific Public Jobs
mockRoles.forEach(r => addRoute(`/jobs/${r.slug}`));
URGENT_HIRING_VACANCIES.forEach(vacancy => {
  addRoute(vacancy.canonicalPath);
});
mockJobs.forEach(job => {
  if ((job.status === 'active' || job.status === 'ACTIVE') && !job.isDemo && job.indexabilityStatus !== 'noindex') {
    addRoute(`/jobs/detail/${job.id}`);
  }
});

// 2. Service Hubs (B2C & B2B)
mockServices.forEach(s => {
  addRoute(`/services/${s.slug}`);
  addRoute(`/services/${s.slug}/hire`);
  addRoute(`/hire-workers/${s.slug}`);
});

// 3. Location Hubs (556 Cities & Suburbs)
mockLocations.forEach(loc => {
  addRoute(`/jobs/location/${loc.slug}`);
});

// 4. B2C Service × Location Matrix (13 Services × 556 Locations = 7,228 URLs)
mockServices.forEach(s => {
  mockLocations.forEach(loc => {
    addRoute(`/services/${s.slug}/${loc.slug}`);
  });
});

// 5. Worker Supply Role × Location Matrix (13 Roles × 556 Locations = 7,228 URLs)
mockRoles.forEach(r => {
  mockLocations.forEach(loc => {
    addRoute(`/jobs/${r.slug}/${loc.slug}`);
  });
});

// 6. B2B Commercial Manpower × Location Matrix (13 Services × 556 Locations = 7,228 URLs)
mockServices.forEach(s => {
  mockLocations.forEach(loc => {
    addRoute(`/hire-workers/${s.slug}/${loc.slug}`);
  });
});

// 7. Karnataka B2B Programmatic Hierarchy
addRoute('/karnataka');
addRoute('/karnataka/guides/karnataka-minimum-wages-2026-contract-labour');
addRoute('/karnataka/calculators/bulk-manpower-cost');

B2B_SERVICES_TAXONOMY.forEach(svc => {
  addRoute(`/karnataka/services/${svc.slug}`);
  KARNATAKA_INDUSTRIAL_CLUSTERS.forEach(cluster => {
    addRoute(`/karnataka/manpower/${svc.slug}-in-${cluster.slug}`);
  });
});

KARNATAKA_INDUSTRIAL_CLUSTERS.forEach(cluster => {
  addRoute(`/karnataka/locations/${cluster.slug}`);
});

// 8. MMT ITI Skilled Workforce SEO, GEO & Lead Machine Routes (Controlled Wave Rollout)
addRoute('/hire-iti-technicians');
addRoute('/jobs/iti-technicians');
addRoute('/guides/zero-brokerage-iti-technician-hiring-benchmark-2026');

Object.keys(STATE_WAGES_REGISTRY).forEach(stateSlug => {
  addRoute(`/locations/${stateSlug}/iti-manpower`);
});

ITI_TRADES.forEach(trade => {
  addRoute(`/hire/${trade.urlTradeSlug}`);
  addRoute(`/jobs/${trade.urlTradeSlug}`);
  ITI_INDUSTRIAL_CLUSTERS.forEach(cluster => {
    if (isRouteInActiveWave(trade.rank, cluster)) {
      addRoute(`/hire/${trade.urlTradeSlug}-in-${cluster.slug}`);
      addRoute(`/jobs/${trade.urlTradeSlug}-jobs-in-${cluster.slug}`);
    }
  });
});

export const PRERENDER_ROUTES = Array.from(routeSet);
export const INDEXABLE_ROUTES = PRERENDER_ROUTES;

console.log(`[route-manifest] Generated ${PRERENDER_ROUTES.length} programmatic routes for MetroMitra.`);
