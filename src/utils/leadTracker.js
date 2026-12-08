/**
 * src/utils/leadTracker.js
 * ─────────────────────────────────────────────────────────────────────────────
 * METRO MITRA — Unified Lead Capture & Existing Google Sheet Dispatcher
 *
 * Routes every ITI lead (Employer Direct Quote, Contact Unlock, Benchmark Download,
 * Worker 1-Tap Quick Apply, and WhatsApp Triggers) into the existing backend
 * endpoints (/leads and /leads/whatsapp-log), which automatically persist to
 * PostgreSQL and append to the existing Google Sheet tabs ("WhatsApp_Messages"
 * and "Get_Job_Applicants") without creating any new spreadsheet or tab.
 */

const API_BASE =
  (typeof import.meta !== 'undefined' && (import.meta.env?.VITE_API_URL || import.meta.env?.VITE_API_BASE)) ||
  'https://api.gomytruck.com/api/v1';

/**
 * Consistent cluster + trade technician pool estimate shared between hero and sticky widgets.
 */
export function getClusterTradeDisplayCount(trade, cluster, isCitySpecific = true) {
  if (!isCitySpecific) return 420;
  const base = Number(cluster?.liveWorkerBaseCount || 32);
  const rank = Number(trade?.rank || 1);
  return Math.max(18, Math.round(base * 0.45) + (rank % 15));
}

function formatExperienceTieredDailyRate(baseRateStr, yearsExp) {
  const nums = String(baseRateStr || '').replace(/,/g, '').match(/\d+/g);
  if (!nums || nums.length < 2) {
    if (yearsExp <= 3) return '₹550 – ₹700 / day';
    if (yearsExp <= 5) return '₹700 – ₹880 / day';
    return '₹850 – ₹1,100 / day';
  }
  const low = Number(nums[0]);
  const high = Number(nums[1]);
  const span = Math.max(100, high - low);
  if (yearsExp <= 3) {
    return `₹${low} – ₹${low + Math.round(span * 0.45)} / day`;
  }
  if (yearsExp <= 5) {
    return `₹${low + Math.round(span * 0.25)} – ₹${low + Math.round(span * 0.75)} / day`;
  }
  return `₹${low + Math.round(span * 0.55)} – ₹${high + Math.round(span * 0.15)} / day`;
}

/**
 * Generate indicative local ITI technician preview profiles for Hirer Instant Unlock flow.
 * Used as display previews (salted masks) before user unlocks or submits inquiry.
 */
export function buildLocalITIPreviews(trade, cluster) {
  const FIRST = ['Rakesh', 'Santosh', 'Prakash', 'Mahesh', 'Subhash', 'Arvind', 'Kiran', 'Dinesh'];
  const LAST_BY_STATE = {
    'west-bengal': ['Mondal', 'Chatterjee', 'Das', 'Sarkar', 'Bhattacharya'],
    'karnataka': ['Gowda', 'Kulkarni', 'Patil', 'Rao', 'Shetty'],
    'maharashtra': ['Patil', 'Deshmukh', 'Jadhav', 'Shinde', 'Kadam'],
  };
  const lasts = LAST_BY_STATE[cluster?.stateSlug] || ['Kumar', 'Verma', 'Sharma', 'Patel', 'Singh'];
  const estates = cluster?.industrialEstates || [cluster?.name || 'Local Industrial Zone'];
  const itis = cluster?.nearestITIs || ['Govt. ITI (NCVT)'];

  return Array.from({ length: 4 }, (_, idx) => {
    const firstName = FIRST[(idx + (trade?.rank || 1)) % FIRST.length];
    const lastName = lasts[(idx * 2 + (trade?.rank || 1)) % lasts.length];
    const yearsExp = [2, 4, 6, 8][idx % 4];
    const certBody = idx % 2 === 0 ? 'NCVT Trade Track' : 'SCVT + KYC Eligible';

    return {
      id: `iti-prev-${trade?.slug || 'tech'}-${cluster?.slug || 'hub'}-${idx}`,
      name: `${firstName} ${lastName.charAt(0)}.`,
      tradeName: trade?.name || 'ITI Technician',
      experience: `${yearsExp} Yrs Exp`,
      certBadge: certBody,
      itiSource: itis[idx % itis.length],
      locality: estates[idx % estates.length],
      expectedRate: formatExperienceTieredDailyRate(trade?.dailyHireRate, yearsExp),
      expectedMonthly: trade?.experiencedMonthly || '₹22,000 – ₹34,000 / mo',
      maskedPhone: '98XXXXXX0' + ((idx + 1) % 9),
      isIndicativePreview: true,
    };
  });
}

/**
 * Dispatch an ITI Lead directly to backend + existing Google Sheet tabs.
 * Never throws uncaught promise rejections so UI remains responsive.
 */
export async function submitMMTILead({
  intent = 'ITI_HIRE', // 'ITI_HIRE' | 'ITI_UNLOCK' | 'ITI_JOB_APPLY' | 'ITI_BENCHMARK'
  name,
  phone,
  email = '',
  companyName = '',
  city,
  state = '',
  tradeName = '',
  clusterName = '',
  headcount = '1',
  timing = 'Immediate',
  notes = '',
}) {
  const cleanPhone = String(phone || '').replace(/\D/g, '').slice(-10);
  const cleanName = String(name || '').trim() || 'MetroMitra Visitor';
  const cleanCity = String(city || clusterName || 'India').trim();
  const sourceUrl = typeof window !== 'undefined' ? window.location.href : 'https://metromitra.com';

  const roleCode =
    intent === 'ITI_JOB_APPLY'
      ? 'ITI_WORKER'
      : intent === 'ITI_BENCHMARK'
      ? 'ITI_BENCHMARK_LEAD'
      : 'EMPLOYER';

  const formattedMessage = [
    `[MMT ITI Lead] Intent: ${intent}`,
    tradeName ? `Trade: ${tradeName}` : '',
    clusterName ? `Hub: ${clusterName}` : '',
    companyName ? `Company/Shop: ${companyName}` : '',
    email ? `Email: ${email}` : '',
    headcount ? `Count: ${headcount}` : '',
    notes ? `Notes: ${notes}` : '',
  ]
    .filter(Boolean)
    .join(' | ');

  const results = { crmSaved: false, sheetLogged: false };

  // 1. Existing WhatsApp & Lead Tracker -> Appends straight into "WhatsApp_Messages" tab + CRM Lead table
  const whatsappPayload = {
    name: cleanName,
    phone: cleanPhone,
    city: cleanCity,
    intent: intent,
    service: tradeName || 'ITI Technical Workforce',
    location: clusterName || cleanCity,
    timing: timing || 'Immediate',
    count: String(headcount || '1'),
    message: formattedMessage,
    sourceUrl,
  };

  // 2. Existing Core Leads Endpoint -> Appends straight into "Get_Job_Applicants" tab + CRM Lead table
  const coreLeadPayload = {
    name: cleanName,
    companyName: companyName || undefined,
    email: email || undefined,
    phone: cleanPhone,
    city: cleanCity,
    state: state || undefined,
    transportHub: `${tradeName || 'ITI'} | ${clusterName || cleanCity}`,
    role: roleCode,
  };

  await Promise.all([
    fetch(`${API_BASE}/leads/whatsapp-log`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(whatsappPayload),
    })
      .then((res) => {
        if (res.ok) results.sheetLogged = true;
      })
      .catch(() => {}),
    fetch(`${API_BASE}/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(coreLeadPayload),
    })
      .then((res) => {
        if (res.ok) results.crmSaved = true;
      })
      .catch(() => {}),
  ]);

  return results;
}
