import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import { useCity } from '../../context/CityContext';
import {
  ShieldCheck, ArrowRight, MapPin, Award, Users,
  Clock, ChevronDown, ChevronUp, HelpCircle, Briefcase,
  Smartphone, Building2, IndianRupee, CheckCircle2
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
  buildITIWorkerJobSchemaGraph,
  formatITIMetaTitle,
  formatITIMetaDesc
} from '../../data/itiSchemaHelpers';
import {
  ITIWorkerQuickApplyForm,
  ITIStickyBottomBar
} from '../../components/iti/ITILeadWidgets';
import { APP_DOWNLOAD_URL } from '../../config/constants';

export default function ITIWorkerJobPage({ roleSlugProp }) {
  const params = useParams();
  const rawSlug = roleSlugProp || params.role || params.itiSlug || '';
  const { currentCity, setCity } = useCity();
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [rawSlug]);

  // Parse formats:
  // 1) "iti-fitter-jobs-in-howrah"
  // 2) "iti-electrician-in-bengaluru"
  // 3) "iti-electrician" (Trade Job Hub)
  let trade = null;
  let cluster = null;
  let isCitySpecific = false;

  if (rawSlug) {
    const clean = rawSlug.toLowerCase().trim();
    if (clean.includes('-jobs-in-')) {
      const [tradePart, locPart] = clean.split('-jobs-in-');
      trade = getITITradeBySlug(tradePart);
      cluster = getITIClusterBySlug(locPart);
      isCitySpecific = true;
    } else if (clean.includes('-in-')) {
      const [tradePart, locPart] = clean.split('-in-');
      trade = getITITradeBySlug(tradePart);
      cluster = getITIClusterBySlug(locPart);
      isCitySpecific = true;
    } else {
      trade = getITITradeBySlug(clean);
    }
  }

  if (!trade) trade = ITI_TRADES[0];
  if (!cluster) cluster = ITI_INDUSTRIAL_CLUSTERS[0];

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
  const stateName = isCitySpecific ? cluster.state : 'Karnataka, Maharashtra & West Bengal';
  const canonicalPath = isCitySpecific
    ? `/jobs/${trade.urlTradeSlug}-jobs-in-${cluster.slug}`
    : `/jobs/${trade.urlTradeSlug}`;

  const activeVacancies = isCitySpecific ? Math.max(12, Math.round(cluster.liveWorkerBaseCount * 0.25) + (trade.rank % 9)) : 310;

  const pageTitle = isCitySpecific
    ? formatITIMetaTitle(`Direct ${trade.name} Jobs in ${cluster.name} | No Consultancy – MMT`)
    : formatITIMetaTitle(`Direct ${trade.name} Jobs Across India | ₹0 Consultancy – MMT`);

  const pageDesc = isCitySpecific
    ? formatITIMetaDesc(`Apply for direct ${trade.name} vacancies in ${cluster.name} (${cluster.industrialEstates[0]}). Zero brokerage fee, verified employers & pay up to ${trade.experiencedMonthly}. Join Metro Mitra App.`)
    : formatITIMetaDesc(`Direct zero-brokerage ${trade.name} jobs for NCVT/SCVT ITI pass-outs across Karnataka, Maharashtra, West Bengal & Pan-India on Metro Mitra.`);

  const h1Headline = isCitySpecific
    ? `Direct ${trade.name} Jobs in ${cityName} — Zero Commission Hiring`
    : `Direct ${trade.name} Jobs Across India — ₹0 Consultancy Hiring`;

  const breadcrumbs = isCitySpecific
    ? [
        { label: 'Home', href: '/' },
        { label: 'ITI Direct Jobs', href: '/jobs/iti-technicians' },
        { label: stateName, href: `/locations/${cluster.stateSlug}/iti-manpower` },
        { label: `${trade.shortName} Jobs in ${cluster.name}`, href: canonicalPath },
      ]
    : [
        { label: 'Home', href: '/' },
        { label: 'ITI Direct Jobs', href: '/jobs/iti-technicians' },
        { label: `${trade.name} Jobs`, href: canonicalPath },
      ];

  const faqs = [
    {
      q: `Is there any consultancy fee or registration charge for ${trade.name} jobs in ${cityName}?`,
      a: `No. Metro Mitra charges ₹0 brokerage and ₹0 job placement consultancy fee to ITI technicians. Employers and contractors pay directly to workers without middleman salary cuts.`
    },
    {
      q: `What is the salary for an ITI ${trade.shortName} fresher and experienced technician in ${cityName}?`,
      a: `Fresher NCVT/SCVT pass-outs in ${cityName} earn around ${trade.fresherMonthly} per month, while experienced ${trade.shortName} staff with ${trade.certifications} skills earn ${trade.experiencedMonthly} per month.`
    },
    {
      q: `Which industrial areas around ${cityName} are hiring ${trade.shortName} workers?`,
      a: `Active workshops, warehouses, and plants across ${cluster.industrialEstates.join(', ')} regularly post direct shift and monthly requirements on Metro Mitra.`
    },
    {
      q: `Which documents do I need to unlock the ITI Verified badge on Metro Mitra?`,
      a: `Complete mobile OTP registration, upload Aadhaar KYC, and attach your ${trade.certifications} mark sheet or trade certificate (${stateWage.itiBoard} or NCVT) to receive priority calls.`
    },
    {
      q: `Can PM-SETU and Tata Technologies–upgraded ITI pass-outs apply directly?`,
      a: `Yes. Upgraded ITI batches trained in EV systems, CNC/VMC programming, BMS/Chiller operations, and PLC automation receive high-demand placement priority across ${stateName}.`
    }
  ];

  const schemas = buildITIWorkerJobSchemaGraph({
    trade,
    cluster,
    stateWage,
    canonicalPath,
    title: pageTitle,
    description: pageDesc,
    breadcrumbs,
    faqs
  });

  // Realistic local employer vacancy cards (Section 9)
  const localVacancies = [
    {
      title: `${trade.name} — Day Shift Maintenance`,
      hub: cluster.industrialEstates[0],
      pay: `${trade.experiencedMonthly}/month`,
      shift: '8-Hr Day Shift · Weekly Off',
      req: `${trade.certifications} · 1+ Yr Exp`
    },
    {
      title: `Junior / Fresher ${trade.shortName} Trainee`,
      hub: cluster.industrialEstates[1] || cluster.industrialEstates[0],
      pay: `${trade.fresherMonthly}/month`,
      shift: 'Rotational Shift · Direct Company Pay',
      req: `NCVT / SCVT Freshers Welcome`
    },
    {
      title: `Urgent Call-Out / Breakdown ${trade.shortName}`,
      hub: cluster.name,
      pay: `${trade.dailyHireRate}`,
      shift: 'Daily Paid Shift via UPI',
      req: `Own Tool Kit + Aadhaar Verified`
    }
  ];

  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDesc}
        canonicalPath={canonicalPath}
        audience="ITI Pass-outs, Technicians, Blue-Collar Workers"
        searchIntent="Zero-Consultancy ITI Direct Job Application"
        schemas={schemas}
      />

      <div className="bg-slate-50 min-h-screen font-sans pb-24">
        {/* Breadcrumbs */}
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

        {/* ── SECTION 1: Hero + 1-Tap Quick Apply Widget ─────────────────── */}
        <section className="bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white py-12 lg:py-16 px-4 border-b border-slate-800">
          <div className="max-w-[1400px] mx-auto grid lg:grid-cols-[1.25fr_420px] gap-10 items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 bg-emerald-500/15 text-emerald-300 text-xs font-bold border border-emerald-400/30 mb-5">
                <Briefcase className="w-3.5 h-3.5" />
                <span>{activeVacancies} Active Direct Openings · {isCitySpecific ? `${cluster.name}, ${cluster.state}` : 'Pan-India'}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-[1.12] mb-5 tracking-tight">
                {h1Headline}
              </h1>

              {/* 3-Bullet Worker Trust Strip */}
              <div className="flex flex-wrap gap-2.5 mb-6 text-xs font-bold">
                <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg text-emerald-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> ₹0 Consultancy Fee
                </span>
                <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg text-amber-300 flex items-center gap-1.5">
                  <IndianRupee className="w-4 h-4" /> 100% Salary Paid Directly
                </span>
                <span className="bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg text-cyan-300 flex items-center gap-1.5">
                  <Award className="w-4 h-4" /> NCVT / SCVT Verified Priority
                </span>
              </div>

              {/* Pay Highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-900/80 border border-slate-700/80 rounded-2xl p-4 text-xs max-w-2xl">
                <div>
                  <span className="text-slate-400 block mb-0.5">Fresher Monthly</span>
                  <strong className="text-emerald-400 text-sm">{trade.fresherMonthly}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Experienced Monthly</span>
                  <strong className="text-white text-sm">{trade.experiencedMonthly}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Joining Fee</span>
                  <strong className="text-amber-300 text-sm">₹0 Free Joining</strong>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">App Access</span>
                  <a href={APP_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" className="text-cyan-300 text-sm font-bold hover:underline flex items-center gap-1">
                    Android App <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            <div>
              <ITIWorkerQuickApplyForm trade={trade} cluster={cluster} />
            </div>
          </div>
        </section>

        <div className="max-w-[1400px] mx-auto px-4 py-10 space-y-10">

          {/* ── SECTION 2: Direct Answer Block ───────────────────────────── */}
          <section className="bg-white rounded-2xl border-l-4 border-l-emerald-600 border border-slate-200 p-6 sm:p-8 shadow-sm">
            <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700 block mb-2">
              Direct ITI Placement Guide
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-3">
              How to Get a Direct {trade.name} Job in {cityName} Without Brokerage
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              ITI {trade.name} pass-outs and experienced technicians in {cityName} can join direct industrial, facility, and home-service shifts on Metro Mitra without paying any consultancy fee. Register with your mobile number, upload your {trade.certifications} trade certificate and Aadhaar, and receive direct calls from employers in {cluster.industrialEstates.slice(0, 2).join(' and ')} offering {trade.fresherMonthly} to {trade.experiencedMonthly} monthly.
            </p>
          </section>

          {/* ── SECTION 3: Local Employers & Training Catchment ──────────── */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 pb-3 border-b border-slate-100">
              Industrial Estates & Direct Employers Hiring {trade.shortName} in {cityName}
            </h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-slate-700 leading-relaxed">
              <div className="space-y-3">
                <p>
                  Key employment hubs around {cityName} include <strong>{cluster.industrialEstates.join(', ')}</strong>. {cluster.uniqueInsight}
                </p>
                <p>
                  <strong>Work Environment & Shifts:</strong> {economyMod.powerProfile} Workplaces operate on <strong>{economyMod.shiftPattern}</strong>.
                </p>
              </div>
              <div className="bg-emerald-50/60 rounded-xl border border-emerald-200 p-5 space-y-2.5">
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-emerald-700" /> Recognized Institutes & Skill Boards
                </h3>
                <p className="text-xs text-slate-700">
                  Graduates and pass-outs from local centers including <strong>{cluster.nearestITIs.join(', ')}</strong> ({stateWage.itiBoard}) get instant ITI Verified badge activation.
                </p>
                <p className="text-xs text-slate-600">
                  <strong>Statutory Protection:</strong> {stateWage.complianceNotes}
                </p>
              </div>
            </div>
          </section>

          {/* ── SECTION 4: Job Responsibilities & Machinery Handled ──────── */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-4">
              Core Shop-Floor & Site Responsibilities for {trade.name}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                    <th className="p-3.5 rounded-tl-xl">Job Role Title</th>
                    <th className="p-3.5">Tools, Machinery & Practical Work</th>
                    <th className="p-3.5 rounded-tr-xl">Preferred Qualification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 border border-slate-200">
                  {trade.coreRolesTable.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-3.5 font-bold text-slate-900">{row.role}</td>
                      <td className="p-3.5 text-slate-700">{row.equipment}</td>
                      <td className="p-3.5 text-xs font-bold text-emerald-700">{row.cert}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ── SECTION 5: Zero Consultancy Fee Comparison + Monthly Pay ─── */}
          <div className="grid lg:grid-cols-2 gap-8">
            <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-black text-slate-900 mb-4">
                Why Apply via Metro Mitra vs. Local Job Consultancies
              </h2>
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-100 text-red-900">
                  <strong>Informal Consultancies:</strong> Often demand ₹1,500–₹5,000 upfront registration charges or deduct 10–15 days from your first month salary.
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
                  <strong>Metro Mitra Direct Hiring:</strong> ₹0 registration fee, ₹0 salary commission, and direct phone calls from verified factory/workshop owners and homeowners.
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-black text-slate-900 mb-4">
                {trade.shortName} Monthly & Daily Pay Range in {stateWage.stateName}
              </h2>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block mb-1">Fresher ITI Starting Pay</span>
                  <strong className="text-base font-black text-emerald-700">{trade.fresherMonthly}</strong>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block mb-1">Experienced (2+ Yrs)</span>
                  <strong className="text-base font-black text-slate-900">{trade.experiencedMonthly}</strong>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block mb-1">On-Demand Daily Shift</span>
                  <strong className="text-sm font-bold text-slate-800">{trade.dailyHireRate}</strong>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-500 block mb-1">Minimum Wage Floor</span>
                  <strong className="text-sm font-bold text-slate-800">₹{stateWage.wageBands.skilledDailyMin}+ / day</strong>
                </div>
              </div>
            </section>
          </div>

          {/* ── SECTION 8: PM-SETU Readiness & App Link ──────────────────── */}
          <section className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400 block mb-2">
                PM-SETU & ITI Skill Advantage
              </span>
              <h2 className="text-xl sm:text-2xl font-black mb-2">Get Priority Calls With Your NCVT/SCVT Badge</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {trade.pmSetuReadiness} Upload your ITI trade certificate inside the Metro Mitra Android app to rank higher in local employer searches in {cityName}.
              </p>
            </div>
            <a
              href={APP_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-3.5 rounded-xl text-sm flex items-center gap-2 shrink-0 transition-colors"
            >
              <Smartphone className="w-4 h-4" /> Download Worker App
            </a>
          </section>

          {/* ── SECTION 9: Live Local Vacancies ──────────────────────────── */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                Active Local {trade.shortName} Vacancies in {cityName} ({activeVacancies} Open)
              </h2>
              <Link to="/get-a-job" className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1">
                Complete Full Onboarding <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {localVacancies.map((vac, i) => (
                <div key={i} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[11px] font-bold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-md border border-emerald-100 mb-2">
                      Direct Employer · ₹0 Fee
                    </span>
                    <h3 className="font-black text-slate-900 text-base mb-2">{vac.title}</h3>
                    <div className="text-xs text-slate-600 space-y-1 mb-4">
                      <p><strong>Location:</strong> {vac.hub}</p>
                      <p><strong>Pay:</strong> <span className="text-emerald-700 font-bold">{vac.pay}</span></p>
                      <p><strong>Shift:</strong> {vac.shift}</p>
                      <p><strong>Requirement:</strong> {vac.req}</p>
                    </div>
                  </div>
                  <Link
                    to="/get-a-job"
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-xl text-center transition-colors"
                  >
                    Apply Now (1-Tap OTP)
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* ── SECTION 10: Worker FAQs + Hub-and-Spoke Links ────────────── */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-5 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-emerald-600" /> Frequently Asked Questions ({trade.shortName} Jobs in {cityName})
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

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-base font-black text-slate-900 mb-3">
                Other ITI Jobs Hiring in {cityName}
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {relatedTrades.map((rt) => (
                  <Link
                    key={rt.slug}
                    to={isCitySpecific ? `/jobs/${rt.urlTradeSlug}-jobs-in-${cluster.slug}` : `/jobs/${rt.urlTradeSlug}`}
                    className="p-2.5 rounded-lg bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 font-semibold text-slate-700 hover:text-emerald-800 transition-colors"
                  >
                    {rt.shortName} Jobs in {cityName}
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h3 className="text-base font-black text-slate-900 mb-3">
                {trade.shortName} Vacancies in Nearby Industrial Hubs
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {nearbyHubs.map((nh) => (
                  <Link
                    key={nh.slug}
                    to={`/jobs/${trade.urlTradeSlug}-jobs-in-${nh.slug}`}
                    className="p-2.5 rounded-lg bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 font-semibold text-slate-700 hover:text-emerald-800 transition-colors"
                  >
                    {trade.shortName} Jobs in {nh.name}
                  </Link>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 text-xs">
                <Link to={`/hire/${trade.urlTradeSlug}-in-${cluster.slug}`} className="text-blue-600 font-bold hover:underline">
                  Are you an employer hiring {trade.shortName} in {cluster.name}? →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>

      <ITIStickyBottomBar mode="worker" trade={trade} cluster={cluster} />
    </>
  );
}
