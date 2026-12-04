import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import { useCity } from '../../context/CityContext';
import {
  MapPin, ShieldCheck, ArrowRight, Award, Building2, FileSpreadsheet, Wrench, Briefcase
} from 'lucide-react';
import { ITI_TRADES } from '../../data/itiTrades';
import { getITIClustersByState } from '../../data/itiIndustrialClusters';
import { getStateWageConfig, STATE_WAGES_REGISTRY } from '../../data/stateWagesRegistry';
import { createOrganizationSchema, createWebSiteSchema, createBreadcrumbSchema, createFAQSchema } from '../../data/schema-helpers';
import { createMetroMitraAppSchema } from '../../data/itiSchemaHelpers';
import { ITIHirerLeadForm } from '../../components/iti/ITILeadWidgets';

export default function ITIStateHubPage() {
  const { state } = useParams();
  const { currentCity, setCity } = useCity();
  const stateSlug = (state || 'karnataka').toLowerCase().trim();
  const stateWage = STATE_WAGES_REGISTRY[stateSlug] || getStateWageConfig('karnataka');
  const clusters = getITIClustersByState(stateWage.stateSlug);
  const primaryCluster = clusters[0] || {
    slug: 'bengaluru',
    name: stateWage.stateName,
    city: stateWage.stateName,
    state: stateWage.stateName,
    stateSlug: stateWage.stateSlug,
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    if (primaryCluster && currentCity?.slug !== primaryCluster.slug) {
      setCity({
        name: primaryCluster.city || primaryCluster.name,
        slug: primaryCluster.slug,
        state: stateWage.stateName,
        region: stateWage.regionZone,
      }, true);
    }
  }, [stateSlug, primaryCluster, stateWage.stateName, stateWage.regionZone, currentCity?.slug, setCity]);

  const canonicalPath = `/locations/${stateWage.stateSlug}/iti-manpower`;
  const title = `ITI Technicians & Skilled Manpower in ${stateWage.stateName} | ₹0 Brokerage – MMT`;
  const description = `Hire NCVT/SCVT verified ITI Electricians, Fitters, CNC Operators, Welders & HVAC Techs across ${stateWage.stateName} (${stateWage.wageBands.zonesSummary}). ₹0 brokerage direct hiring & ITI jobs on Metro Mitra.`;

  const faqs = [
    {
      q: `Which industrial estates are covered across ${stateWage.stateName} on Metro Mitra?`,
      a: `Metro Mitra connects hirers and ITI job-seekers across ${clusters.map((c) => `${c.name} (${c.industrialEstates[0]})`).join(', ')}, providing direct phone access with zero consultancy fees.`
    },
    {
      q: `What are the 2026 skilled minimum wage bands in ${stateWage.stateName}?`,
      a: `Aligned with ${stateWage.authorityName}, skilled daily bands run ₹${stateWage.wageBands.skilledDailyMin}–₹${stateWage.wageBands.skilledDailyMax}/day, with direct monthly hiring ranging ${stateWage.wageBands.monthlyFresherRange} (freshers) to ${stateWage.wageBands.monthlyExperiencedRange} (experienced).`
    },
    {
      q: `How are state ITI credentials verified in ${stateWage.stateName}?`,
      a: `Profiles verify Aadhaar KYC alongside ${stateWage.itiBoard} trade certificates so workshops, contractors, and homes hire authentic trade-certified professionals.`
    }
  ];

  const schemas = [
    ...createOrganizationSchema(),
    createWebSiteSchema(),
    createMetroMitraAppSchema(),
    createBreadcrumbSchema(
      [
        { label: 'Home', href: '/' },
        { label: 'Hire ITI Technicians', href: '/hire-iti-technicians' },
        { label: `${stateWage.stateName} ITI Hub`, href: canonicalPath },
      ],
      canonicalPath
    ),
    createFAQSchema(faqs),
  ].filter(Boolean);

  return (
    <>
      <SEO
        title={title}
        description={description}
        canonicalPath={canonicalPath}
        audience="Regional Hirers & ITI Workers"
        searchIntent="Statewide ITI Manpower & Jobs Hub"
        schemas={schemas}
      />

      <div className="bg-slate-50 min-h-screen font-sans pb-16">
        <div className="bg-slate-900 border-b border-slate-800 text-slate-400 text-xs py-3 px-4 pt-20">
          <div className="max-w-[1400px] mx-auto flex items-center gap-2 overflow-x-auto whitespace-nowrap">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/hire-iti-technicians" className="hover:text-white">ITI Technicians Hub</Link>
            <span>/</span>
            <span className="text-white font-semibold">{stateWage.stateName}</span>
          </div>
        </div>

        {/* Hero */}
        <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white py-14 px-4">
          <div className="max-w-[1400px] mx-auto grid lg:grid-cols-[1.25fr_420px] gap-10 items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 bg-blue-500/15 text-blue-300 text-xs font-bold border border-blue-500/25 mb-5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{stateWage.industrialBody} · {stateWage.itiBoard}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight mb-5 tracking-tight">
                Verified ITI Technicians & Direct Jobs Across {stateWage.stateName}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mb-7">
                {stateWage.highlights} Book certified Electricians, CNC Operators, Fitters, RAC/Chiller Techs, and Welders directly with ₹0 brokerage.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 bg-slate-800/70 border border-slate-700 rounded-2xl p-4 text-xs max-w-2xl">
                <div>
                  <span className="text-slate-400 block mb-0.5">Skilled Daily Wage</span>
                  <strong className="text-white text-sm">₹{stateWage.wageBands.skilledDailyMin} – ₹{stateWage.wageBands.skilledDailyMax}/day</strong>
                </div>
                <div>
                  <span className="text-slate-400 block mb-0.5">Highly Skilled Daily</span>
                  <strong className="text-emerald-400 text-sm">₹{stateWage.wageBands.highlySkilledDailyMin} – ₹{stateWage.wageBands.highlySkilledDailyMax}/day</strong>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <span className="text-slate-400 block mb-0.5">Monthly Exp. Range</span>
                  <strong className="text-amber-300 text-sm">{stateWage.wageBands.monthlyExperiencedRange}</strong>
                </div>
              </div>
            </div>

            <div>
              <ITIHirerLeadForm trade={ITI_TRADES[0]} cluster={primaryCluster} />
            </div>
          </div>
        </section>

        <div className="max-w-[1400px] mx-auto px-4 py-12 space-y-12">
          {/* Statutory & Training Overview */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-black text-slate-900 mb-3 flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-blue-600" /> {stateWage.stateName} Statutory Compliance & Skill Alignment
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-4">{stateWage.complianceNotes}</p>
            <div className="text-xs font-bold text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-200">
              Applicable Wage Zones: {stateWage.wageBands.zonesSummary} · Recognized Training Ecosystem: {stateWage.itiBoard}
            </div>
          </section>

          {/* Industrial Zones Grid */}
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-5 flex items-center gap-2">
              <Building2 className="w-6 h-6 text-blue-600" /> Industrial Belts & Clusters Covered in {stateWage.stateName}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clusters.map((c) => (
                <div key={c.slug} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-black text-slate-900">{c.name}</h3>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                        {c.liveWorkerBaseCount}+ Techs
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mb-3 leading-relaxed">{c.uniqueInsight}</p>
                    <p className="text-[11px] text-slate-500 mb-4">
                      <strong>Key Estates:</strong> {c.industrialEstates.join(', ')}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
                    <Link
                      to={`/hire/iti-electrician-in-${c.slug}`}
                      className="text-center py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold"
                    >
                      Hire ITI Staff
                    </Link>
                    <Link
                      to={`/jobs/iti-electrician-jobs-in-${c.slug}`}
                      className="text-center py-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold border border-emerald-200"
                    >
                      Direct ITI Jobs
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Top 15 Trades Matrix for this State */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-black text-slate-900 mb-5 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-blue-600" /> Direct ITI Hiring & Job Pages in {primaryCluster.name} ({stateWage.stateName})
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {ITI_TRADES.slice(0, 24).map((t) => (
                <div key={t.slug} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-black text-slate-900">{t.name}</div>
                    <div className="text-slate-500">{t.dailyHireRate}</div>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <Link
                      to={`/hire/${t.urlTradeSlug}-in-${primaryCluster.slug}`}
                      className="px-2.5 py-1.5 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700"
                    >
                      Hire
                    </Link>
                    <Link
                      to={`/jobs/${t.urlTradeSlug}-jobs-in-${primaryCluster.slug}`}
                      className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-bold hover:bg-emerald-700"
                    >
                      Jobs
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
