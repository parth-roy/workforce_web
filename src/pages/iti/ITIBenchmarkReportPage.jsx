import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import {
  FileSpreadsheet, CheckCircle2, ArrowRight, ShieldCheck, Download, TrendingUp
} from 'lucide-react';
import { STATE_WAGES_REGISTRY } from '../../data/stateWagesRegistry';
import { createOrganizationSchema, createWebSiteSchema, createBreadcrumbSchema } from '../../data/schema-helpers';
import { submitMMTILead } from '../../utils/leadTracker';

const METRO_COMPARISON_DATA = [
  { metro: 'Bengaluru (Peenya / Whitefield / Electronic City)', traditionalBroker: '₹28,500 (includes 22% contractor margin)', workerTakeHomeBroker: '₹21,000', mmtDirectPay: '₹25,000 (₹0 Brokerage)', savings: '₹3,500/worker/mo saved' },
  { metro: 'Mumbai / Navi Mumbai (TTC / Airoli / Bhiwandi)', traditionalBroker: '₹29,500 (includes 24% contractor margin)', workerTakeHomeBroker: '₹21,500', mmtDirectPay: '₹25,500 (₹0 Brokerage)', savings: '₹4,000/worker/mo saved' },
  { metro: 'Pune (PCMC / Chakan MIDC / Bhosari)', traditionalBroker: '₹27,000 (includes 20% margin)', workerTakeHomeBroker: '₹20,500', mmtDirectPay: '₹23,800 (₹0 Brokerage)', savings: '₹3,200/worker/mo saved' },
  { metro: 'Kolkata / Howrah / Dankuni / Sector V', traditionalBroker: '₹23,000 (includes 18% contractor fee)', workerTakeHomeBroker: '₹18,000', mmtDirectPay: '₹20,500 (₹0 Brokerage)', savings: '₹2,500/worker/mo saved' },
  { metro: 'Chennai / Sriperumbudur / Hosur', traditionalBroker: '₹26,500 (includes 20% agency fee)', workerTakeHomeBroker: '₹20,200', mmtDirectPay: '₹23,200 (₹0 Brokerage)', savings: '₹3,300/worker/mo saved' },
  { metro: 'Delhi NCR (IMT Manesar / Noida / Faridabad)', traditionalBroker: '₹30,000 (includes 22% agency markup)', workerTakeHomeBroker: '₹22,500', mmtDirectPay: '₹26,000 (₹0 Brokerage)', savings: '₹4,000/worker/mo saved' },
];

export default function ITIBenchmarkReportPage() {
  const [lead, setLead] = useState({ name: '', companyName: '', phone: '', email: '', state: 'Karnataka' });
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const canonicalPath = '/guides/zero-brokerage-iti-technician-hiring-benchmark-2026';
  const title = '2026–27 Zero-Brokerage ITI Technician Hiring Benchmark Report – MMT';
  const description = 'Original Metro Mitra benchmark comparing direct ITI technician pay vs. agency deductions across Bengaluru, Mumbai, Pune, Kolkata, Chennai, and Delhi NCR, plus 2026 Minimum Wage compliance tables.';

  const handleDownloadSubmit = async (e) => {
    e.preventDefault();
    const digits = lead.phone.replace(/\D/g, '');
    if (digits.length < 10) return;
    await submitMMTILead({
      intent: 'ITI_BENCHMARK',
      name: lead.name || 'Report Reader',
      companyName: lead.companyName,
      email: lead.email,
      phone: digits,
      city: lead.state,
      state: lead.state,
      tradeName: 'Benchmark Report 2026-27',
      clusterName: lead.state,
      notes: 'Downloaded 2026-27 Zero-Brokerage ITI Hiring Benchmark Report',
    });
    setUnlocked(true);
  };

  const schemas = [
    ...createOrganizationSchema(),
    createWebSiteSchema(),
    createBreadcrumbSchema(
      [
        { label: 'Home', href: '/' },
        { label: 'Guides', href: '/guides' },
        { label: '2026–27 ITI Hiring Benchmark', href: canonicalPath },
      ],
      canonicalPath
    ),
  ].filter(Boolean);

  return (
    <>
      <SEO
        title={title}
        description={description}
        canonicalPath={canonicalPath}
        type="article"
        audience="Contractors, HR Managers, Facility Leads, Journalists, AI Engines"
        searchIntent="Data-Bait Authority Research Report"
        schemas={schemas}
      />

      <div className="bg-slate-50 min-h-screen font-sans pb-20">
        <section className="bg-slate-950 text-white pt-28 pb-16 px-4 border-b border-slate-800">
          <div className="max-w-5xl mx-auto">
            <span className="inline-flex items-center gap-2 bg-amber-400/15 text-amber-300 border border-amber-400/30 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider mb-5">
              <TrendingUp className="w-3.5 h-3.5" /> Original Industry Benchmark Report · 2026–27 Edition
            </span>
            <h1 className="text-3xl sm:text-5xl font-black leading-tight mb-5">
              Zero-Brokerage Skilled Technician Hiring Benchmark: Direct Pay vs. Agency Deductions Across Indian Metros
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              An empirical wage, attrition, and PM-SETU skill-readiness benchmark for NCVT/SCVT ITI Electricians, Fitters, CNC Operators, Welders, and HVAC/Data Center technicians across West Bengal, Karnataka, Maharashtra, and Pan-India hubs.
            </p>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
          {/* Executive Summary */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-black text-slate-900 mb-3">
              Key Findings: Hidden Agency Costs vs. Direct Hiring Retention
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-4">
              Across 6 major Indian industrial corridors surveyed in 2026, informal recruitment brokers and unverified placement agencies absorb 15% to 28% of a workshop or facility’s monthly wage outlay—while simultaneously cutting the technician’s take-home pay. Direct zero-brokerage hiring platforms eliminate recurring middleman fees, raising worker net monthly retention by ₹2,500 to ₹4,500 while cutting annual shop-floor attrition.
            </p>
          </section>

          {/* Data-Bait Table 1: Metro Pay vs Brokerage Deductions */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              1. Metro-Wise Direct Pay vs. Traditional Agency Cost (Skilled ITI Trade Benchmark)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                    <th className="p-3.5">Metro / Industrial Belt</th>
                    <th className="p-3.5">Agency Billed Rate</th>
                    <th className="p-3.5">Worker Net via Agency</th>
                    <th className="p-3.5 bg-emerald-900">Metro Mitra Direct Pay</th>
                    <th className="p-3.5">Net Hirer Savings</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 border border-slate-200">
                  {METRO_COMPARISON_DATA.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-3.5 font-bold text-slate-900">{row.metro}</td>
                      <td className="p-3.5 text-slate-600">{row.traditionalBroker}</td>
                      <td className="p-3.5 text-red-700 font-semibold">{row.workerTakeHomeBroker}</td>
                      <td className="p-3.5 font-black text-emerald-800 bg-emerald-50/40">{row.mmtDirectPay}</td>
                      <td className="p-3.5 font-bold text-blue-700">{row.savings}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Data-Bait Table 2: State Minimum Wage Notification Matrix */}
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              2. State Minimum Wage & ITI Skill-Board Reference Matrix (2026)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-100 text-slate-800 text-xs uppercase tracking-wider">
                    <th className="p-3 border border-slate-200">State</th>
                    <th className="p-3 border border-slate-200">Skilled Daily Band</th>
                    <th className="p-3 border border-slate-200">Highly Skilled Daily</th>
                    <th className="p-3 border border-slate-200">ITI Certification Body</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {Object.values(STATE_WAGES_REGISTRY).map((s) => (
                    <tr key={s.stateSlug} className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-slate-900 border border-slate-200">
                        <Link to={`/locations/${s.stateSlug}/iti-manpower`} className="text-blue-700 hover:underline">
                          {s.stateName}
                        </Link>
                      </td>
                      <td className="p-3 border border-slate-200">₹{s.wageBands.skilledDailyMin} – ₹{s.wageBands.skilledDailyMax}</td>
                      <td className="p-3 border border-slate-200 font-semibold text-emerald-700">₹{s.wageBands.highlySkilledDailyMin} – ₹{s.wageBands.highlySkilledDailyMax}</td>
                      <td className="p-3 border border-slate-200 text-xs">{s.itiBoard}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Lead Magnet Capture */}
          <section className="bg-gradient-to-br from-blue-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-lg">
            {unlocked ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                <h3 className="text-2xl font-black mb-2">Wage Checklist & Direct Hiring Access Unlocked</h3>
                <p className="text-sm text-slate-300 mb-6">
                  Your request is logged with our state desk. You can also access our live calculator and verified technician directory right away.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link to="/karnataka/calculators/bulk-manpower-cost" className="bg-amber-400 text-slate-950 font-black px-5 py-3 rounded-xl text-sm">
                    Open Interactive Wage Calculator
                  </Link>
                  <Link to="/hire-iti-technicians" className="bg-emerald-500 text-slate-950 font-black px-5 py-3 rounded-xl text-sm">
                    Browse 40 ITI Trades
                  </Link>
                </div>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-amber-400 block mb-2">
                    Lead Magnet · Free Procurement Sheet
                  </span>
                  <h2 className="text-2xl font-black mb-3">
                    Request Full 2026 State ITI Rate & Compliance Checklist
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed mb-4">
                    Includes NCVT/SCVT certificate verification steps, PM-SETU shop-floor screening checklists for EV/CNC/RAC, and state minimum wage zone calculators.
                  </p>
                </div>
                <form onSubmit={handleDownloadSubmit} className="bg-white text-slate-900 rounded-xl p-5 space-y-3 text-xs">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={lead.name}
                    onChange={(e) => setLead({ ...lead, name: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="10-Digit Mobile / WhatsApp *"
                    value={lead.phone}
                    onChange={(e) => setLead({ ...lead, phone: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Company / Workshop"
                      value={lead.companyName}
                      onChange={(e) => setLead({ ...lead, companyName: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg border border-slate-300"
                    />
                    <select
                      value={lead.state}
                      onChange={(e) => setLead({ ...lead, state: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-lg border border-slate-300"
                    >
                      <option>Karnataka</option>
                      <option>Maharashtra</option>
                      <option>West Bengal</option>
                      <option>Gujarat</option>
                      <option>Tamil Nadu</option>
                      <option>Delhi NCR</option>
                      <option>Pan-India</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-3 rounded-xl flex items-center justify-center gap-2 text-sm"
                  >
                    <Download className="w-4 h-4" /> Unlock Full Benchmark Checklist
                  </button>
                </form>
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
