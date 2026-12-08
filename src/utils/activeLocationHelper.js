/**
 * src/utils/activeLocationHelper.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Synchronously resolves the active city/state context from any URL path
 * (works identically in SSR prerendering and browser navigation), preventing
 * cross-state location bleed in Header, Footer, and WhatsApp widgets.
 */

import { ITI_INDUSTRIAL_CLUSTERS, getITIClusterBySlug } from '../data/itiIndustrialClusters.js';
import { STATE_WAGES_REGISTRY } from '../data/stateWagesRegistry.js';
import { mockLocations } from '../data/mock/locations.js';

function resolveSlugToLocationObject(rawSlug) {
  if (!rawSlug) return null;
  const cleanSlug = String(rawSlug).trim().toLowerCase();
  if (!cleanSlug) return null;
  const matched = mockLocations.find(
    (l) => l.slug?.toLowerCase() === cleanSlug || l.name?.toLowerCase() === cleanSlug
  );
  if (matched) {
    return {
      name: matched.name,
      slug: matched.slug,
      state: matched.state || 'India',
      stateSlug: matched.state ? matched.state.toLowerCase().replace(/\s+/g, '-') : null,
      regionZone: matched.region || null,
      isExplicitLocation: true,
    };
  }
  const formattedName = cleanSlug
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    name: formattedName,
    slug: cleanSlug,
    state: 'India',
    stateSlug: null,
    regionZone: null,
    isExplicitLocation: true,
  };
}

export function resolveActiveLocation(pathname = '', contextCity = null, search = '') {
  const path = String(pathname || '').toLowerCase();
  const segments = path.split('/').filter(Boolean);

  // 0. /services/:service/:location, /hire-workers/:service/:location, /jobs/location/:location, /jobs/:role/:location
  if (
    segments[0] === 'services' &&
    segments.length >= 3 &&
    !['hire', 'categories', 'how-it-works', 'faq'].includes(segments[2])
  ) {
    const locObj = resolveSlugToLocationObject(segments[2]);
    if (locObj) return locObj;
  }

  if (segments[0] === 'hire-workers' && segments.length >= 3) {
    const locObj = resolveSlugToLocationObject(segments[2]);
    if (locObj) return locObj;
  }

  if (segments[0] === 'jobs' && segments[1] === 'location' && segments[2]) {
    const locObj = resolveSlugToLocationObject(segments[2]);
    if (locObj) return locObj;
  }

  if (
    segments[0] === 'jobs' &&
    segments.length >= 3 &&
    !['location', 'detail', 'roles', 'iti-technicians'].includes(segments[1])
  ) {
    const locObj = resolveSlugToLocationObject(segments[2]);
    if (locObj) return locObj;
  }

  if (segments[0] === 'direct-contact' && search) {
    const qp = new URLSearchParams(search);
    const cityParam = qp.get('city');
    if (cityParam) {
      const locObj = resolveSlugToLocationObject(cityParam);
      if (locObj) return locObj;
    }
  }

  // 1. /hire/iti-...-in-<cluster> or /jobs/iti-...-jobs-in-<cluster>
  if (path.startsWith('/hire/') || path.startsWith('/jobs/iti-')) {
    const seg = path.split('/').filter(Boolean).pop() || '';
    if (seg.includes('-jobs-in-')) {
      const clusterSlug = seg.split('-jobs-in-')[1];
      const cluster = getITIClusterBySlug(clusterSlug);
      if (cluster) {
        return {
          name: cluster.city || cluster.name,
          slug: cluster.slug,
          state: cluster.state,
          stateSlug: cluster.stateSlug,
          regionZone: cluster.regionZone,
          isExplicitLocation: true,
        };
      }
    }
    if (seg.includes('-in-')) {
      const clusterSlug = seg.split('-in-')[1];
      const cluster = getITIClusterBySlug(clusterSlug);
      if (cluster) {
        return {
          name: cluster.city || cluster.name,
          slug: cluster.slug,
          state: cluster.state,
          stateSlug: cluster.stateSlug,
          regionZone: cluster.regionZone,
          isExplicitLocation: true,
        };
      }
    }
  }

  // 2. /locations/<state>/iti-manpower
  if (path.startsWith('/locations/') && path.endsWith('/iti-manpower')) {
    const parts = path.split('/').filter(Boolean);
    const stateSlug = parts[1];
    const st = STATE_WAGES_REGISTRY[stateSlug];
    if (st) {
      const stateClusters = ITI_INDUSTRIAL_CLUSTERS.filter(c => c.stateSlug === stateSlug);
      return {
        name: stateClusters[0]?.city || st.stateName,
        slug: stateClusters[0]?.slug || stateSlug,
        state: st.stateName,
        stateSlug: st.stateSlug,
        regionZone: st.regionZone,
        isExplicitLocation: true,
      };
    }
  }

  // 3. /karnataka routes
  if (path.startsWith('/karnataka')) {
    return {
      name: 'Bengaluru',
      slug: 'bengaluru',
      state: 'Karnataka',
      stateSlug: 'karnataka',
      regionZone: 'south',
      isExplicitLocation: true,
    };
  }

  // 4. Fallback to contextCity if manually selected or geo-detected
  if (contextCity?.name) {
    return {
      name: contextCity.name,
      slug: contextCity.slug || 'kolkata',
      state: contextCity.state || 'India',
      stateSlug: null,
      regionZone: null,
      isExplicitLocation: false,
    };
  }

  return {
    name: 'India',
    slug: 'kolkata',
    state: 'India',
    stateSlug: null,
    regionZone: null,
    isExplicitLocation: false,
  };
}
