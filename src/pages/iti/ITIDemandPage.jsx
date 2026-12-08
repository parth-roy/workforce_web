import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import { useCity } from '../../context/CityContext';
import {
  ShieldCheck, CheckCircle2, ArrowRight, MapPin, Wrench,
  Award, Users, Clock, ChevronDown, ChevronUp, HelpCircle,
  Zap, Building2, FileSpreadsheet, PhoneCall
} from 'lucide-react';
import { ITI_TRADES, getITITradeBySlug, getRelatedITITrades } from '../../data/itiTrades';
import {
  ITI_INDUSTRIAL_CLUSTERS,
  ECONOMY_CONTEXT_MODULES,
  getITIClusterBySlug,
  getNearbyITIClusters
} from '../../data/itiIndustrialClusters';
import { getStateWageConfig } from '../../data/stateWagesRegistry';
import {
  buildITIDemandSchemaGraph,
  formatITIMetaTitle,
  formatITIMetaDesc
} from '../../data/itiSchemaHelpers';
import {
  ITIHirerLeadForm,
  ITILocalPreviewGrid,
  ITIStickyBottomBar
} from '../../components/iti/ITILeadWidgets';
import { getClusterTradeDisplayCount } from '../../utils/leadTracker';

export default function ITIDemandPage() {
  const { itiSlug } = useParams();
  const { currentCity, setCity } = useCity();
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [itiSlug]);

  // Parse itiSlug: either "iti-electrician" (Trade Hub) or "iti-electrician-in-bengaluru" (City/Cluster Combo)
  let trade = null;
  let cluster = null;
  let isCitySpecific = false;

  if (itiSlug) {
    const clean = itiSlug.toLowerCase().trim();
    if (clean.includes('-in-')) {
      const [tradePart, locPart] = clean.split('-in-');
      trade = getITITradeBySlug(tradePart);
      cluster = getITIClusterBySlug(locPart);
      isCitySpecific = true;
    } else {
      trade = getITITradeBySlug(clean);
    }
  }

  if (!trade) trade = ITI_TRADES[0];
  if (!cluster) {
    cluster = ITI_INDUSTRIAL_CLUSTERS[0]; // Default national benchmark context (Bengaluru) when viewing trade hub
  }

  useEffect(() => {
    if (isCitySpecific && cluster && currentCity?.slug !== cluster.slug) {
      setCity({
        name: cluster.city || cluster.name,
        slug: cluster.slug,
        state: cluster.state,
        region: cluster.regionZone,
      }, true);
    }
  }, [isCitySpecific, cluster, currentCity?.slug, setCity]);

  const stateWage = getStateWageConfig(cluster.stateSlug);
  const economyMod = ECONOMY_CONTEXT_MODULES[cluster.economyType] || ECONOMY_CONTEXT_MODULES.HEAVY_AUTO_MIDC;
  const relatedTrades = getRelatedITITrades(trade.slug, 8);
  const nearbyHubs = getNearbyITIClusters(cluster, 6);

  const cityName = isCitySpecific ? cluster.name : 'India';
  const stateName = isCitySpecific ? cluster.state : 'Karnataka, Maharashtra, West Bengal & Pan-India';
  const canonicalPath = isCitySpecific ? `/hire/${trade.urlTradeSlug}-in-${cluster.slug}` : `/hire/${trade.urlTradeSlug}`;
  const liveCount = getClusterTradeDisplayCount(trade, cluster, isCitySpecific);

  const pageTitle = isCitySpecific
    ? formatITIMetaTitle(`Hire ${trade.name} in ${cluster.name} Directly | ₹0 Brokerage – MMT`)
    : formatITIMetaTitle(`Hire Verified ${trade.name} Directly | ₹0 Brokerage – MMT`);

  const pageDesc = isCitySpecific
    ? formatITIMetaDesc(`Book verified NCVT/SCVT ${trade.name} workers in ${cluster.name} (${cluster.industrialEstates[0]}) with zero broker commission. Direct contact & fast local hiring on Metro Mitra.`)
    : formatITIMetaDesc(`Hire NCVT/SCVT verified ${trade.name} professionals across Karnataka, Maharashtra, West Bengal & India with ₹0 brokerage and direct phone access on Metro Mitra.`);

  const h1Headline = isCitySpecific
    ? `Hire Verified ${trade.name} Directly in ${cluster.name} (Zero Brokerage)`
    : `Hire Verified ${trade.name} Professionals Directly Across India (₹0 Brokerage)`;

  const breadcrumbs = isCitySpecific
    ? [
        { label: 'Home', href: '/' },
        { label: 'Hire ITI Technicians', href: '/hire-iti-technicians' },
        { label: stateName, href: `/locations/${cluster.stateSlug}/iti-manpower` },
        { label: `${trade.shortName} in ${cluster.name}`, href: canonicalPath },
      ]
    : [
        { label: 'Home', href: '/' },
        { label: 'Hire ITI Technicians', href: '/hire-iti-technicians' },
        { label: trade.name, href: canonicalPath },
      ];

  const faqs = [
    {
      q: `How fast can I hire a verified ${trade.name} in ${cityName} without paying broker commission?`,
      a: `You can submit your requirement or unlock up to 10 verified ${trade.shortName} phone numbers for a flat ₹49 platform fee on Metro Mitra. Most workshops, warehouses, and homes in ${cityName} connect with available technicians within 2 to 4 hours without agency markups.`
    },
    {
      q: `Are ${trade.shortName} professionals on Metro Mitra NCVT or SCVT certified?`,
      a: `Yes. Technicians carry an ITI Verified badge after submitting their ${trade.certifications} credentials alongside Aadhaar identity verification. In ${stateName}, credentials align with ${stateWage.itiBoard}.`
    },
    {
      q: `What are the typical daily or monthly rates for ${trade.name} in ${cityName}?`,
      a: `Standard direct hiring rates run around ${trade.dailyHireRate} for daily call-outs, or ${trade.fresherMonthly} to ${trade.experiencedMonthly} for direct monthly workshop/facility engagement, aligned with ${stateWage.authorityName} skilled wage slabs.`
    },
    {
      q: `What equipment and floor tasks can a ${trade.shortName} handle in ${cluster.industrialEstates[0]}?`,
      a: `Verified technicians handle ${trade.coreRolesTable.map(r => r.equipment).join('; ')} across ${economyMod.shiftPattern}.`
    },
    {
      q: `Is there a minimum headcount requirement to hire via Metro Mitra?`,
      a: `No minimum headcount applies. Whether a homeowner or workshop needs 1 technician for a single breakdown repair or a factory supervisor needs 10 to 25 technicians for a rotational shift, you contact and hire directly at ₹0 brokerage.`
    },
    {
      q: `How does local replacement work if a hired technician is unavailable?`,
      a: `Metro Mitra maintains ${liveCount}+ active standby profiles across ${cluster.industrialEstates.slice(0, 2).join(' and ')} so you can immediately call alternate nearby verified technicians in the same industrial zone.`
    }
  ];

  const schemas = buildITIDemandSchemaGraph({
    trade,
    cluster: isCitySpecific ? cluster : { ...cluster, name: 'India', city: 'Bengaluru / Mumbai / Kolkata', state: 'India' },
    canonicalPath,
    title: pageTitle,
    description: pageDesc,
    breadcrumbs,
    faqs
  });

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDesc}
        canonicalPath={canonicalPath}
        audience="Hirers, Workshop Owners, Contractors, Warehouse Supervisors"
        searchIntent="Zero-Brokerage ITI Direct Hiring"
        schemas={schemas}
      />

      <div className="bg-slate-50 min-h-screen font-sans pb-24">
        {/* Breadcrumb Strip */}
        <div className="bg-slate-900 border-b border-slate-800 text-slate-400 text-xs py-3 px-4 pt-20">
          <div className="max-w-[1400px] mx-auto flex items-center gap-2 overflow-x-auto whitespace-nowrap">
            {breadcrumbs.map((b, i) => (
              <React.Fragment key={i}>
                {i > 0 && <span>/</span>}
                {i < breadcrumbs.length - 1 ? (
                  <Link to={b.href} className="hover:text-white transition-colors">{b.label}</Link>
                ) : (
                  <span className="text-white font-semibold">{b.label}</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* ── SECTION 1: Above-the-Fold Hero + Inline Lead Capture ─────────── */}
        <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white py-12 lg:py-16 px-4 border-b border-slate-800">
          <div className="max-w-[1400px] mx-auto grid lg:grid-cols-[1.25fr_420px] gap-10 items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20 mb-5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{isCitySpecific ? `${cluster.name} · ${cluster.state}` : 'Pan-India Direct ITI Network'} · {trade.pillarName}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-[1.12] mb-5 tracking-tight">
                {h1Headline}
              </h1>

              {/* 3-Bullet Trust Strip */}
              <div className="flex flex-wrap gap-2.5 mb-6 text-xs font-bold">
                <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg text-amber-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> ₹0 Brokerage
                </span>
                <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg text-emerald-300 flex items-center gap-1.5">
                  <PhoneCall className="w-4 h-4" /> Direct Worker Contact
                </span>
                <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg text-blue-300 flex items-center gap-1.5">
                  <Award className="w-4 h-4" /> Aadhaar + NCVT/SCVT Verified Badge
                </span>
              </div>

              {/* Quick Telemetry Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-800/70 border border-slate-700/80 rounded-2xl p-4 text-xs max-w-2xl">
                <div>
                  <span className="text-slate-400 block mb-0.5">Live Pool Nearby</span>
                  <strong className="text-emerald-400 text-sm">{liveCount} Verified Techs</strong>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Daily / Monthly Pay</span>
                  <strong className="text-white text-sm">{trade.dailyHireRate}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Turnaround</span>
                  <strong className="text-amber-300 text-sm">Same-Day Connect</strong>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Trade Code</span>
                  <strong className="text-blue-300 text-sm">{trade.ncvtCode.split('/')[0]}</strong>
                </div>
              </div>
            </div>

            {/* Inline Hirer Lead Capture (Desktop right, Mobile below fold) */}
            <div>
              <ITIHirerLeadForm trade={trade} cluster={cluster} />
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="max-w-[1400px] mx-auto px-4 py-10 space-y-10">

          {/* ── SECTION 2: Direct Answer / AI-Overview Summary Block ─────── */}
          <section className="bg-white rounded-2xl border-l-4 border-l-blue-600 border border-slate-200 p-6 sm:p-8 shadow-sm">
            <span className="text-[11px] font-black uppercase tracking-wider text-blue-600 block mb-2">
              Direct Hiring Summary · Answer-First Reference
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-3">
              How to Hire a Verified {trade.name} in {cityName}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              To hire an ITI-certified {trade.name} in {cityName} directly without agency fees, select your requirement above or unlock verified local technician contacts on Metro Mitra for ₹49. Technicians hold {trade.certifications} verification alongside Aadhaar KYC and typically respond for workshop, facility, or home deployment within 2 to 4 hours. Direct daily hiring ranges from {trade.dailyHireRate} with ₹0 ongoing middleman deductions.
            </p>
          </section>

          {/* ── SECTION 3: Localized Industrial & Demand Context ─────────── */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Why Workshops & Facilities in {cityName} Need Verified {trade.shortName} Staff
              </h2>
              <span className="text-xs font-bold bg-slate-100 text-slate-700 px-3 py-1 rounded-full">
                {economyMod.label}
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-6 text-sm text-slate-700 leading-relaxed">
              <div className="space-y-3">
                <p>
                  Across <strong>{cluster.industrialEstates.join(', ')}</strong>, operational demand centers on {economyMod.label.toLowerCase()}. {cluster.uniqueInsight}
                </p>
                <p>
                  <strong>Facility & Power Realities:</strong> {economyMod.powerProfile} Shift schedules typically run on <strong>{economyMod.shiftPattern}</strong>, making verified troubleshooting essential to avoid equipment downtime.
                </p>
              </div>
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-5 space-y-3">
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-blue-600" /> Local ITI Ecosystem & Supply Catchment
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {economyMod.hiringBehavior}
                </p>
                <div className="pt-2 border-t border-slate-200">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                    Primary Local Training Institutes in Belt:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cluster.nearestITIs.map((iti, i) => (
                      <span key={i} className="text-xs bg-white border border-slate-200 px-2.5 py-1 rounded-md font-semibold text-slate-800">
                        {iti}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── SECTION 4: Scope of Work & Technical Capabilities Table ────── */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
              Technical Scope & Equipment Handled by {trade.name}
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Common industrial and commercial systems handled by {trade.name} professionals (Ideal for: {trade.popularFor}).
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                    <th className="p-3.5 rounded-tl-xl">Trade Role</th>
                    <th className="p-3.5">Core Equipment & Technical Skills Handled</th>
                    <th className="p-3.5 rounded-tr-xl">Certification Standard</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 border border-slate-200">
                  {trade.coreRolesTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-3.5 font-bold text-slate-900">{row.role}</td>
                      <td className="p-3.5 text-slate-700">{row.equipment}</td>
                      <td className="p-3.5">
                        <span className="inline-block text-xs font-bold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md border border-blue-100">
                          {row.cert}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ── SECTION 5: MMT Zero-Brokerage Transparency Comparison ──── */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-5">
              Traditional Contractor / Broker vs. Metro Mitra Direct Hiring
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-100 text-slate-800 text-xs uppercase tracking-wider">
                    <th className="p-3.5 border border-slate-200">Hiring Factor</th>
                    <th className="p-3.5 border border-slate-200">Traditional Local Broker / Consultancy</th>
                    <th className="p-3.5 border border-emerald-200 bg-emerald-50 text-emerald-900">Metro Mitra Direct Hire</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                  <tr>
                    <td className="p-3.5 font-bold border border-slate-200">Commission / Margin</td>
                    <td className="p-3.5 text-slate-600 border border-slate-200">15% – 30% recurring monthly contractor markup or placement fee</td>
                    <td className="p-3.5 font-bold text-emerald-800 bg-emerald-50/40 border border-emerald-200">₹0 Brokerage (Flat ₹49 optional direct contact unlock for 10 profiles)</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold border border-slate-200">Turnaround Time</td>
                    <td className="p-3.5 text-slate-600 border border-slate-200">3 to 7 days of follow-ups with unverified intermediaries</td>
                    <td className="p-3.5 font-bold text-emerald-800 bg-emerald-50/40 border border-emerald-200">Immediate phone unlock or same-day local hub match</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold border border-slate-200">Worker Pay Retention</td>
                    <td className="p-3.5 text-slate-600 border border-slate-200">Worker receives lower net take-home due to broker cut, driving high attrition</td>
                    <td className="p-3.5 font-bold text-emerald-800 bg-emerald-50/40 border border-emerald-200">100% direct pay goes straight to the ITI technician via UPI or cash</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold border border-slate-200">Credential Verification</td>
                    <td className="p-3.5 text-slate-600 border border-slate-200">Verbal assurances with infrequent document checks</td>
                    <td className="p-3.5 font-bold text-emerald-800 bg-emerald-50/40 border border-emerald-200">Aadhaar KYC + {trade.certifications} trade verification badge</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* ── SECTION 6 & 7: Transparent Rate Benchmark + 4-Step Workflow */}
          <div className="grid lg:grid-cols-2 gap-8">
            <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider mb-2">
                <FileSpreadsheet className="w-4 h-4" /> Statutory Wage Reference ({stateWage.stateName})
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-3">
                {trade.shortName} Wage & Direct Hiring Benchmarks (2026)
              </h2>
              <p className="text-xs text-slate-600 mb-5 leading-relaxed">
                Aligned with {stateWage.authorityName} ({stateWage.wageBands.zonesSummary}) notifications:
              </p>

              <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block mb-1">Daily Call-Out / Shift Rate</span>
                  <strong className="text-base font-black text-slate-900">{trade.dailyHireRate}</strong>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block mb-1">Monthly Direct Payroll (Exp.)</span>
                  <strong className="text-base font-black text-emerald-700">{trade.experiencedMonthly}</strong>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block mb-1">State Skilled Min. Wage Band</span>
                  <strong className="text-sm font-bold text-slate-800">₹{stateWage.wageBands.skilledDailyMin} – ₹{stateWage.wageBands.skilledDailyMax}/day</strong>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block mb-1">Fresher ITI Monthly Band</span>
                  <strong className="text-sm font-bold text-slate-800">{trade.fresherMonthly}</strong>
                </div>
              </div>

              <Link
                to="/guides/zero-brokerage-iti-technician-hiring-benchmark-2026"
                className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1"
              >
                View Complete 2026–27 Metro Wage Benchmark Report <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </section>

            {/* 4-Step Hiring Workflow */}
            <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-wider mb-2">
                <Zap className="w-4 h-4" /> Fast Local Mobilization
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-5">
                4-Step Direct Hiring Workflow
              </h2>
              <div className="space-y-4">
                {[
                  { step: '01', title: 'Submit Trade & Hub Requirement', desc: `Enter mobile number & headcount for ${trade.shortName} in ${cityName}.` },
                  { step: '02', title: 'Trade & Certificate Screening', desc: `Access profiles verified for ${trade.certifications} and Aadhaar KYC.` },
                  { step: '03', title: 'Direct Call & Shop-Floor Trial', desc: 'Call technicians directly at ₹0 brokerage, verify practical tool skills, and confirm shift timing.' },
                  { step: '04', title: 'Fast Backup & Replacement Pool', desc: `Keep ${liveCount}+ nearby local profiles ready in ${cityName} for rapid shift continuity.` },
                ].map((s) => (
                  <div key={s.step} className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-black flex items-center justify-center shrink-0">
                      {s.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-black text-slate-900">{s.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ── SECTION 8: PM-SETU & New-Age Trade Readiness ────────────── */}
          <section className="bg-gradient-to-r from-slate-900 to-blue-950 text-white rounded-2xl p-6 sm:p-8 shadow-md">
            <span className="text-[11px] font-black uppercase tracking-wider text-amber-400 block mb-2">
              PM-SETU, Skill India & Practical Screening Standard
            </span>
            <h2 className="text-xl sm:text-2xl font-black mb-3">
              Practical Floor-Ready Screening Beyond Classroom Theory
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed max-w-4xl mb-4">
              {trade.pmSetuReadiness} Combined with {stateWage.itiBoard} recognition, Metro Mitra prioritizes technicians experienced on real diagnostic tools, industrial automation, and modern safety procedures.
            </p>
            <p className="text-xs text-blue-200">
              Compliance Reference: {stateWage.complianceNotes}
            </p>
          </section>

          {/* ── SECTION 9: Proof & Local ITI-Verified Preview Cards ──────── */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-2 text-emerald-700 bg-emerald-100 border border-emerald-200 px-3 py-1 rounded-full text-xs font-black mb-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  <span>{liveCount} Verified {trade.name} Professionals Active Near {cityName}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                  Preview Verified Local {trade.shortName} Profiles ({cityName})
                </h2>
              </div>
              <Link
                to={`/direct-contact?category=${encodeURIComponent(trade.legacyRoleSlug)}&city=${encodeURIComponent(cluster.city)}`}
                className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5"
              >
                Open Full Directory <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <ITILocalPreviewGrid trade={trade} cluster={cluster} />
          </section>

          {/* ── SECTION 10: Hyper-Targeted Local FAQ + Lateral Hub-and-Spoke ─ */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-5 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-blue-600" /> Frequently Asked Questions on Hiring {trade.shortName} in {cityName}
            </h2>
            <div className="space-y-3">
              {faqs.map((f, idx) => (
                <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full text-left p-4 bg-slate-50/70 hover:bg-slate-50 flex items-center justify-between font-bold text-sm text-slate-900"
                  >
                    <span>{f.q}</span>
                    {openFaq === idx ? <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />}
                  </button>
                  {openFaq === idx && (
                    <div className="p-4 bg-white text-sm text-slate-700 border-t border-slate-200 leading-relaxed">
                      {f.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Hub-and-Spoke Lateral Internal Linking Widgets */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-base font-black text-slate-900 mb-3">
                Other ITI Trades Available in {cityName}
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {relatedTrades.map((rt) => (
                  <Link
                    key={rt.slug}
                    to={isCitySpecific ? `/hire/${rt.urlTradeSlug}-in-${cluster.slug}` : `/hire/${rt.urlTradeSlug}`}
                    className="p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                  >
                    Hire {rt.shortName} in {cityName}
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-base font-black text-slate-900 mb-3">
                {trade.shortName} Hiring in Nearby Industrial Hubs
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {nearbyHubs.map((nh) => (
                  <Link
                    key={nh.slug}
                    to={`/hire/${trade.urlTradeSlug}-in-${nh.slug}`}
                    className="p-2.5 rounded-lg bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                  >
                    {trade.shortName} in {nh.name}
                  </Link>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <Link to={`/jobs/${trade.urlTradeSlug}-jobs-in-${cluster.slug}`} className="text-emerald-700 font-bold hover:underline">
                  Looking for a {trade.shortName} job in {cluster.name}? →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>

      <ITIStickyBottomBar mode="hirer" trade={trade} cluster={cluster} liveCount={liveCount} />
    </>
  );
}
