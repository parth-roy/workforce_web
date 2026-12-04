/**
 * src/config/rolloutWave.js
 * ─────────────────────────────────────────────────────────────────────────────
 * METRO MITRA — Phased SEO Crawl-Budget & Wave Rollout Controller
 *
 * Aligns directly with Google Search Console safe indexation thresholds:
 * - Wave 1: National Pillars + State Hubs (WB, KA, MH) + Top 15 Trades in Metros
 * - Wave 2: Priority State Industrial Belts (Peenya, Chakan, Dankuni, etc.) x Top 25 Trades
 * - Wave 3: Micro-Local + Phase 2 States (GJ, TN, NCR, TS, AP)
 * - Wave 4: Full Pan-India Scale (All 40 NCVT/SCVT/PM-SETU Trades x All Clusters)
 */

export const CURRENT_ACTIVE_WAVE = 3; // Advance to 4 once Wave 3 achieves >= 75% GSC indexation

export const WAVE_DEFINITIONS = {
  1: {
    name: 'Wave 1: Foundation (Priority Metros & Core Hubs)',
    maxTradeRank: 15,
    includeClusterTiers: [1],
    includeStates: ['west-bengal', 'karnataka', 'maharashtra'],
  },
  2: {
    name: 'Wave 2: Industrial Belts (WB, KA, MH Complete Estates)',
    maxTradeRank: 25,
    includeClusterTiers: [1, 2],
    includeStates: ['west-bengal', 'karnataka', 'maharashtra'],
  },
  3: {
    name: 'Wave 3: Phase 2 National Expansion (GJ, TN, NCR, TS, AP + Micro-Local)',
    maxTradeRank: 30,
    includeClusterTiers: [1, 2, 3],
    includeStates: [
      'west-bengal', 'karnataka', 'maharashtra',
      'gujarat', 'tamil-nadu', 'delhi-ncr', 'telangana-andhra-pradesh'
    ],
  },
  4: {
    name: 'Wave 4: Full Pan-India Scale (All 40 Trades x All Regions)',
    maxTradeRank: 40,
    includeClusterTiers: [1, 2, 3, 4],
    includeStates: 'ALL',
  },
};

export function isRouteInActiveWave(tradeRank, cluster, wave = CURRENT_ACTIVE_WAVE) {
  if (wave >= 4) return true;
  const cfg = WAVE_DEFINITIONS[wave] || WAVE_DEFINITIONS[3];

  // Always include Priority Phase 1 core hubs + Phase 2 hubs up to Wave 3 rules
  if (cfg.includeStates === 'ALL') return tradeRank <= cfg.maxTradeRank;

  const isStateAllowed = cfg.includeStates.includes(cluster.stateSlug) || cluster.wave <= wave;
  if (!isStateAllowed) return false;

  // Priority states get deeper trade coverage immediately
  if (['west-bengal', 'karnataka', 'maharashtra'].includes(cluster.stateSlug)) {
    return tradeRank <= cfg.maxTradeRank;
  }

  // Phase 2/3 states start with top 15 core trades so crawl budget stays tight
  return tradeRank <= (cluster.wave <= 2 ? 15 : 10);
}
