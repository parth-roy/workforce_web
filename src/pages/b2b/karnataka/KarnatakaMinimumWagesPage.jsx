import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../../components/ui/SEO';
import { 
  FileSpreadsheet, ShieldCheck, Download, Calculator, 
  ArrowRight, CheckCircle2, ChevronRight, HelpCircle
} from 'lucide-react';
import { KARNATAKA_MINIMUM_WAGES_2026 } from '../../../data/karnatakaMinimumWages';

export default function KarnatakaMinimumWagesPage() {
  const [selectedZone, setSelectedZone] = useState('zone1');
  const rates = KARNATAKA_MINIMUM_WAGES_2026.rates;

  const wageSchema = {
    "@context": "https://schema.org",
    "@type": "Table",
    "about": "Karnataka Minimum Wages 2026-27 for Contract Labour",
    "name": "Karnataka Minimum Wages Revision Rates (Zones I, II, III)"
  };

  return (
    <>
      <SEO 
        title="Karnataka Minimum Wages 2026-27 | Contract Labour Statutory Rates"
        description="Official Karnataka Minimum Wages revision 2026-27 for Unskilled, Semi-Skilled, Skilled, and Highly Skilled blue-collar staff across Zone I, II, and III. Full EPF, ESIC, and CTC breakdown."
        canonical="https://metromitra.com/karnataka/guides/karnataka-minimum-wages-2026-contract-labour"
        schema={wageSchema}
      />

      <div className="bg-slate-50 min-h-screen font-sans pb-20">
        
        {/* ── Breadcrumb Bar ────────────────────────────────────────────── */}
        <div className="bg-slate-900 border-b border-slate-800 text-slate-400 text-xs py-3 px-4">
          <div className="max-w-[1200px] mx-auto flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/karnataka" className="hover:text-white">Karnataka B2B</Link>
            <span>/</span>
            <span className="text-white font-medium">Minimum Wages 2026</span>
          </div>
        </div>

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <div className="bg-slate-900 text-white py-16 px-4">
          <div className="max-w-[1200px] mx-auto">
            <span className="text-emerald-400 font-bold uppercase tracking-wider text-xs block mb-3">Statutory Compliance Guide &bull; 2026 Revisions</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
              Karnataka Minimum Wages 2026–2027 for Contract Labour
            </h1>
            <p className="text-slate-300 max-w-3xl text-sm sm:text-base leading-relaxed">
              Complete breakdown of Basic, VDA, Gross Monthly, Daily Wage, EPF, and ESIC rates across Zone I (BBMP/Bengaluru Urban), Zone II (District HQs), and Zone III (Taluks).
            </p>
          </div>
        </div>

        {/* ── Zone Selector & Wage Tables ───────────────────────────────── */}
        <div className="max-w-[1200px] mx-auto px-4 -mt-6">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-8">
            
            <div className="flex flex-col sm:flex-row items-center justify-between pb-6 border-b border-slate-200 gap-4">
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase">Select Applicable Wage Zone</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {[
                    { id: 'zone1', label: 'Zone I (BBMP / Bengaluru)' },
                    { id: 'zone2', label: 'Zone II (District HQs / Corporations)' },
                    { id: 'zone3', label: 'Zone III (Taluks / Rural KIADB)' }
                  ].map((z) => (
                    <button
                      key={z.id}
                      onClick={() => setSelectedZone(z.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        selectedZone === z.id 
                          ? 'bg-blue-600 text-white shadow-md' 
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {z.label}
                    </button>
                  ))}
                </div>
              </div>

              <Link 
                to="/karnataka/calculators/bulk-manpower-cost" 
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shrink-0 shadow-md"
              >
                <Calculator className="w-4 h-4" /> Open Manpower Cost Calculator
              </Link>
            </div>

            {/* Table */}
            <div className="overflow-x-auto mt-6">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-bold uppercase tracking-wider border-b border-slate-300">
                    <th className="py-3 px-4">Skill Category</th>
                    <th className="py-3 px-4">Representative Roles</th>
                    <th className="py-3 px-4">Basic Wage (₹)</th>
                    <th className="py-3 px-4">VDA (₹)</th>
                    <th className="py-3 px-4">Gross Monthly (₹)</th>
                    <th className="py-3 px-4">Daily Wage (₹)</th>
                    <th className="py-3 px-4">Est. Total CTC (₹)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {Object.values(rates).map((cat) => {
                    const zData = cat[selectedZone];
                    return (
                      <tr key={cat.category} className="hover:bg-slate-50 transition-colors">
                        <td className="py-4 px-4 font-bold text-slate-900">{cat.category}</td>
                        <td className="py-4 px-4 text-slate-500 max-w-xs">{cat.designations}</td>
                        <td className="py-4 px-4 font-mono">₹{zData.basicMonthly.toLocaleString()}</td>
                        <td className="py-4 px-4 font-mono">₹{zData.vdaMonthly.toLocaleString()}</td>
                        <td className="py-4 px-4 font-bold text-blue-600 font-mono">₹{zData.grossMonthly.toLocaleString()}</td>
                        <td className="py-4 px-4 font-mono">₹{zData.dailyWage.toFixed(2)}</td>
                        <td className="py-4 px-4 font-bold text-emerald-600 font-mono">₹{zData.estimatedCTC.toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Statutory Compliance Explanations */}
            <div className="mt-8 pt-6 border-t border-slate-200 grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-xs text-slate-600">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <strong className="block text-slate-900 mb-1">Employer EPF (13%)</strong>
                <span>Calculated on Basic + VDA up to the statutory wage ceiling of ₹15,000 (12% Provident Fund + 0.5% Admin + 0.5% EDLI).</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <strong className="block text-slate-900 mb-1">Employer ESIC (3.25%)</strong>
                <span>Mandatory for all employees whose gross monthly wages are ₹21,000 or below. Provides complete medical and disability coverage.</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <strong className="block text-slate-900 mb-1">Bonus & Gratuity Provisions</strong>
                <span>Statutory annual bonus under Payment of Bonus Act (minimum 8.33%) and Gratuity provision (4.81%) for continuous contract service.</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}
