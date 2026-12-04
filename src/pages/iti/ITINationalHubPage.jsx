import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import {
  Search, ShieldCheck, ArrowRight, Award, MapPin,
  Wrench, Briefcase, CheckCircle2, FileSpreadsheet, PhoneCall
} from 'lucide-react';
import { ITI_TRADES, ITI_TRADE_PILLARS } from '../../data/itiTrades';
import { ITI_INDUSTRIAL_CLUSTERS } from '../../data/itiIndustrialClusters';
import { STATE_WAGES_REGISTRY, PRIORITY_STATE_SLUGS } from '../../data/stateWagesRegistry';
import { createOrganizationSchema, createWebSiteSchema, createBreadcrumbSchema, createFAQSchema } from '../../data/schema-helpers';
import { createMetroMitraAppSchema } from '../../data/itiSchemaHelpers';
import { ITIHirerLeadForm, ITIWorkerQuickApplyForm } from '../../components/iti/ITILeadWidgets';

export default function ITINationalHubPage({ mode = 'hirer' }) {
  const [selectedPillar, setSelectedPillar] = useState('all');
  const [tradeQuery, setTradeQuery] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [mode]);

  const isWorker = mode === 'worker';
  const canonicalPath = isWorker ? '/jobs/iti-technicians' : '/hire-iti-technicians';

  const filteredTrades = ITI_TRADES.filter((t) => {
    const matchPillar = selectedPillar === 'all' || t.pillarId === selectedPillar;
    const matchQuery =
      !tradeQuery.trim() ||
      t.name.toLowerCase().includes(tradeQuery.toLowerCase()) ||
      t.popularFor.toLowerCase().includes(tradeQuery.toLowerCase());
    return matchPillar && matchQuery;
  });

  const priorityStates = PRIORITY_STATE_SLUGS.map((slug) => STATE_WAGES_REGISTRY[slug]).filter(Boolean);
  const panIndiaStates = Object.values(STATE_WAGES_REGISTRY).filter(
    (s) => !PRIORITY_STATE_SLUGS.includes(s.stateSlug)
  );

  const title = isWorker
    ? 'Direct ITI Jobs Across India | 40 NCVT/SCVT Trades | ₹0 Consultancy – MMT'
    : 'Hire Verified ITI Technicians Directly in India | ₹0 Brokerage – MMT';

  const description = isWorker
    ? 'Find direct ITI Electrician, Fitter, Welder, RAC, CNC & EV Mechanic jobs across Karnataka, Maharashtra, West Bengal & Pan-India with ₹0 consultancy fee on Metro Mitra.'
    : 'Hire NCVT/SCVT verified ITI Electricians, Fitters, CNC Operators, Welders & HVAC Techs directly across India with ₹0 brokerage and Aadhaar verification on Metro Mitra.';

  const faqs = [
    {
      q: isWorker
        ? 'How can ITI pass-outs find direct company and workshop jobs without paying agents?'
        : 'How does Metro Mitra verify ITI technicians before listing them for direct hire?',
      a: isWorker
        ? 'Metro Mitra connects NCVT and SCVT pass-outs directly to workshop owners, contractors, and warehouses with ₹0 registration fee and 100% salary paid directly to the worker.'
        : 'Every ITI Verified profile undergoes Aadhaar KYC authentication and NCVT/SCVT or State Wireman credential checks, enabling direct hiring at ₹0 ongoing commission.'
    },
    {
      q: 'Which states have the highest ITI workforce availability on Metro Mitra?',
      a: 'Phase 1 priority coverage spans Karnataka (Peenya, Electronic City, Bidadi, Hoskote), Maharashtra (Mumbai, Navi Mumbai Airoli/TTC, Thane, Bhiwandi, Pune PCMC/Chakan), and West Bengal (Kolkata, Howrah, Dankuni, Salt Lake Sector V, Haldia, Durgapur), plus major industrial belts in Gujarat, Tamil Nadu, Delhi NCR, and Telangana/AP.'
    },
    {
      q: 'Does Metro Mitra cover new-age PM-SETU trades like EV Mechanic, Solar PV, and Data Center Cooling?',
      a: 'Yes. All 40 NCVT/SCVT and PM-SETU aligned trades are supported—including EV Mechanic, Battery Pack Assembly, Solar PV, Data Center Cooling, BMS Operator, PLC/SCADA, CNC/VMC, and Semiconductor support.'
    }
  ];

  const schemas = [
    ...createOrganizationSchema(),
    createWebSiteSchema(),
    createMetroMitraAppSchema(),
    createBreadcrumbSchema(
      [
        { label: 'Home', href: '/' },
        { label: isWorker ? 'Direct ITI Jobs' : 'Hire ITI Technicians', href: canonicalPath },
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
        audience={isWorker ? 'ITI Job Seekers' : 'Contractors, Workshop Owners, Homeowners'}
        searchIntent={isWorker ? 'Direct ITI Job Discovery' : 'Zero-Brokerage ITI Hiring Hub'}
        schemas={schemas}
      />

      <div className="bg-slate-50 min-h-screen font-sans pb-16">
        {/* Hero */}
        <section
          className={`text-white pt-28 pb-16 px-4 ${
            isWorker
              ? 'bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900'
              : 'bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950'
          }`}
        >
          <div className="max-w-[1400px] mx-auto grid lg:grid-cols-[1.25fr_420px] gap-10 items-start">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 bg-white/10 border border-white/15 text-xs font-bold mb-5 text-emerald-300">
                <Award className="w-4 h-4" />
                <span>40 NCVT / SCVT & PM-SETU Aligned Technical Trades · ₹0 Brokerage</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black leading-[1.1] mb-5 tracking-tight">
                {isWorker
                  ? 'Direct ITI Jobs Across India — Zero Consultancy Hiring'
                  : 'Hire Verified ITI Technicians Directly Across India (₹0 Brokerage)'}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mb-7">
                {isWorker
                  ? 'Connect directly with workshop owners, factory maintenance teams, and 3PL warehouses across Karnataka, Maharashtra, West Bengal, and Pan-India without paying agent commissions.'
                  : 'Book NCVT/SCVT certified Electricians, CNC Operators, TIG Welders, RAC/Chiller Mechanics, and EV Technicians across 28+ industrial belts with direct phone contact and Aadhaar verification.'}
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  to={isWorker ? '/hire-iti-technicians' : '/jobs/iti-technicians'}
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3 rounded-xl text-xs font-bold transition-colors"
                >
                  {isWorker ? 'Switch to Employer Hiring View →' : 'Are You an ITI Technician Seeking Jobs? →'}
                </Link>
                <Link
                  to="/guides/zero-brokerage-iti-technician-hiring-benchmark-2026"
                  className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-5 py-3 rounded-xl text-xs font-black flex items-center gap-1.5 transition-colors"
                >
                  <FileSpreadsheet className="w-4 h-4" /> 2026–27 ITI Wage Benchmark Report
                </Link>
              </div>
            </div>

            <div>
              {isWorker ? (
                <ITIWorkerQuickApplyForm trade={ITI_TRADES[0]} cluster={ITI_INDUSTRIAL_CLUSTERS[0]} />
              ) : (
                <ITIHirerLeadForm trade={ITI_TRADES[0]} cluster={ITI_INDUSTRIAL_CLUSTERS[0]} />
              )}
            </div>
          </div>
        </section>

        <div className="max-w-[1400px] mx-auto px-4 py-12 space-y-14">
          {/* 1. Priority Phase 1 & Pan-India State Hubs */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
              Phase 1 Priority States: Deep Industrial Coverage
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Explore dedicated state ITI hubs tailored to KIADB (Karnataka), MIDC/MSBSD (Maharashtra), and WBIDC/WBSCT&VE&SD (West Bengal) wage compliance.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {priorityStates.map((st) => (
                <Link
                  key={st.stateSlug}
                  to={`/locations/${st.stateSlug}/iti-manpower`}
                  className="bg-white rounded-2xl border-2 border-slate-200 hover:border-blue-600 p-6 shadow-sm transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-black uppercase tracking-wider bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                        Priority Hub ({st.stateCode})
                      </span>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                    </div>
                    <h3 className="text-xl font-black text-slate-900 mb-2">{st.stateName} ITI Network</h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">{st.highlights}</p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 text-xs flex justify-between font-bold text-slate-800">
                    <span>Fresher Band:</span>
                    <span className="text-emerald-700">{st.wageBands.monthlyFresherRange}</span>
                  </div>
                </Link>
              ))}
            </div>

            <h3 className="text-lg font-black text-slate-900 mb-3">
              Phase 2 & 3 Pan-India Industrial Corridors
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {panIndiaStates.map((st) => (
                <Link
                  key={st.stateSlug}
                  to={`/locations/${st.stateSlug}/iti-manpower`}
                  className="bg-white rounded-xl border border-slate-200 hover:border-blue-500 p-4 transition-all"
                >
                  <div className="font-black text-slate-900 text-sm mb-1">{st.stateName}</div>
                  <div className="text-[11px] text-slate-500">{st.wageBands.zonesSummary}</div>
                </Link>
              ))}
            </div>
          </section>

          {/* 2. All 40 NCVT / SCVT / PM-SETU Trades Explorer */}
          <section>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
                  40 Core NCVT / SCVT & PM-SETU Technical Trades
                </h2>
                <p className="text-sm text-slate-600">
                  Filter by technical pillar or search any specialized trade to view rates, certifications, and local availability.
                </p>
              </div>
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="Search trade (e.g. CNC, EV, BMS, Welder)..."
                  value={tradeQuery}
                  onChange={(e) => setTradeQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>
            </div>

            {/* Pillar Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              <button
                type="button"
                onClick={() => setSelectedPillar('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors border ${
                  selectedPillar === 'all'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                All 40 Trades
              </button>
              {ITI_TRADE_PILLARS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPillar(p.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors border ${
                    selectedPillar === p.id
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredTrades.map((t) => (
                <div key={t.slug} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block mb-1">
                      {t.pillarName}
                    </span>
                    <h3 className="font-black text-slate-900 text-base mb-1">{t.name}</h3>
                    <p className="text-[11px] text-slate-500 mb-3">{t.certifications}</p>
                    <p className="text-xs text-slate-600 mb-3 line-clamp-2">{t.popularFor}</p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-500">Rate:</span>
                      <span className="text-emerald-700">{isWorker ? t.experiencedMonthly : t.dailyHireRate}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        to={`/hire/${t.urlTradeSlug}`}
                        className="text-center py-2 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white text-xs font-bold transition-colors"
                      >
                        Hire Techs
                      </Link>
                      <Link
                        to={`/jobs/${t.urlTradeSlug}`}
                        className="text-center py-2 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white text-xs font-bold transition-colors"
                      >
                        Direct Jobs
                      </Link>
                    </div>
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
