import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../../components/ui/SEO';
import { 
  Calculator, ShieldCheck, CheckCircle2, ArrowRight, 
  HelpCircle, RefreshCw, FileText, PhoneCall
} from 'lucide-react';
import { KARNATAKA_MINIMUM_WAGES_2026 } from '../../../data/karnatakaMinimumWages';

export default function BulkManpowerCostCalculator() {
  const [skillCategory, setSkillCategory] = useState('unskilled');
  const [zone, setZone] = useState('zone1');
  const [workerCount, setWorkerCount] = useState(25);
  const [shiftCount, setShiftCount] = useState(1);
  const [managementMargin, setManagementMargin] = useState(8.5); // %

  const rates = KARNATAKA_MINIMUM_WAGES_2026.rates[skillCategory][zone];
  const grossMonthly = rates.grossMonthly;
  const epfEmployer = rates.epfAmount;
  const esicEmployer = rates.esicAmount;
  const statutoryCTCPerWorker = rates.estimatedCTC;

  // Management Fee per worker
  const agencyFeePerWorker = Math.round(statutoryCTCPerWorker * (managementMargin / 100));
  const totalPerWorkerMonthly = statutoryCTCPerWorker + agencyFeePerWorker;

  // Total for the entire batch
  const totalWorkers = workerCount * shiftCount;
  const totalMonthlyBilling = totalWorkers * totalPerWorkerMonthly;

  return (
    <>
      <SEO 
        title="Karnataka Bulk Manpower Cost & Compliance Calculator | MetroMitra"
        description="Instant interactive B2B blue-collar manpower cost calculator for Karnataka. Compute monthly CTC, EPF (13%), ESIC (3.25%), and statutory management fees across Zone I, II, and III."
        canonical="https://metromitra.com/karnataka/calculators/bulk-manpower-cost"
      />

      <div className="bg-slate-50 min-h-screen font-sans pb-20">
        
        {/* ── Breadcrumbs ────────────────────────────────────────────── */}
        <div className="bg-slate-900 border-b border-slate-800 text-slate-400 text-xs py-3 px-4">
          <div className="max-w-[1200px] mx-auto flex items-center gap-2">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/karnataka" className="hover:text-white">Karnataka B2B</Link>
            <span>/</span>
            <span className="text-white font-medium">Cost Calculator</span>
          </div>
        </div>

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <div className="bg-slate-900 text-white py-16 px-4">
          <div className="max-w-[1200px] mx-auto">
            <span className="text-blue-400 font-bold uppercase tracking-wider text-xs block mb-3">Enterprise Costing Engine</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
              Karnataka Bulk Manpower Cost & Statutory Estimator
            </h1>
            <p className="text-slate-300 max-w-2xl text-sm sm:text-base leading-relaxed">
              Calculate accurate monthly billing, employer statutory liabilities (EPF, ESIC, Bonus, Gratuity), and vendor service charges compliant with Karnataka Labour Department 2026 revisions.
            </p>
          </div>
        </div>

        {/* ── Calculator Main Box ───────────────────────────────────────── */}
        <div className="max-w-[1200px] mx-auto px-4 -mt-6">
          <div className="grid lg:grid-cols-[1fr_420px] gap-8">
            
            {/* Input Controls */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 md:p-8 space-y-6">
              
              {/* 1. Skill Category */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">1. Select Skill Level</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'unskilled', label: 'Unskilled', sub: 'Loaders, Helpers' },
                    { id: 'semiSkilled', label: 'Semi-Skilled', sub: 'Packers, Assistants' },
                    { id: 'skilled', label: 'Skilled', sub: 'Electricians, Fitters' },
                    { id: 'highlySkilled', label: 'Highly Skilled', sub: 'CNC, Automation' },
                  ].map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSkillCategory(cat.id)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        skillCategory === cat.id 
                          ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-sm' 
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <strong className="block text-xs">{cat.label}</strong>
                      <span className="text-[10px] text-slate-500 block truncate">{cat.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Wage Zone */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">2. Plant / Warehouse Location Zone</label>
                <div className="grid sm:grid-cols-3 gap-2">
                  {[
                    { id: 'zone1', label: 'Zone I: BBMP / Bengaluru', sub: 'Peenya, Hoskote, Bommasandra' },
                    { id: 'zone2', label: 'Zone II: District HQs', sub: 'Mysuru, Belagavi, Hubballi' },
                    { id: 'zone3', label: 'Zone III: Taluks / Rural', sub: 'Remote Industrial KIADB plots' },
                  ].map((z) => (
                    <button
                      key={z.id}
                      onClick={() => setZone(z.id)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        zone === z.id 
                          ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-sm' 
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <strong className="block text-xs">{z.label}</strong>
                      <span className="text-[10px] text-slate-500 block">{z.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Number of Workers Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">3. Worker Count Per Shift</label>
                  <span className="text-base font-black text-blue-600 font-mono">{workerCount} Workers</span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="500" 
                  step="5"
                  value={workerCount}
                  onChange={(e) => setWorkerCount(parseInt(e.target.value, 10))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>5 (MSME)</span>
                  <span>100 (Medium Plant)</span>
                  <span>500+ (Enterprise)</span>
                </div>
              </div>

              {/* 4. Shifts */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">4. Number of Shifts</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3].map((s) => (
                      <button
                        key={s}
                        onClick={() => setShiftCount(s)}
                        className={`py-2 rounded-xl border text-xs font-bold transition-all ${
                          shiftCount === s 
                            ? 'bg-blue-600 text-white shadow-sm' 
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        {s} {s === 1 ? 'Shift' : 'Shifts'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">5. Third-Party Payroll Service Fee</label>
                  <div className="flex items-center gap-2">
                    <input 
                      type="number" 
                      min="5" 
                      max="15" 
                      step="0.5" 
                      value={managementMargin}
                      onChange={(e) => setManagementMargin(parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono font-bold"
                    />
                    <span className="text-xs font-bold text-slate-500">%</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Cost Breakdown & Output Card */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-2xl p-6 shadow-xl border border-slate-800">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">Estimated Monthly Cost</span>
                <div className="text-3xl sm:text-4xl font-black text-white font-mono mb-4">
                  ₹{totalMonthlyBilling.toLocaleString()}
                </div>
                <div className="text-xs text-slate-400 pb-4 border-b border-slate-800 mb-4">
                  For <strong>{totalWorkers} Total Workers</strong> ({workerCount} workers &times; {shiftCount} shift{shiftCount > 1 ? 's' : ''})
                </div>

                {/* Per-Worker Breakdown */}
                <div className="space-y-2 text-xs text-slate-300 mb-6">
                  <div className="flex justify-between">
                    <span>Gross Minimum Monthly Wage:</span>
                    <span className="font-mono text-white">₹{grossMonthly.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Employer EPF (13%):</span>
                    <span className="font-mono text-white">₹{epfEmployer.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Employer ESIC (3.25%):</span>
                    <span className="font-mono text-white">₹{esicEmployer.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Statutory Total CTC / Worker:</span>
                    <span className="font-mono text-emerald-400 font-bold">₹{statutoryCTCPerWorker.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-800 text-slate-400">
                    <span>Third-Party Management Fee ({managementMargin}%):</span>
                    <span className="font-mono text-white">₹{agencyFeePerWorker.toLocaleString()}</span>
                  </div>
                </div>

                <Link 
                  to="/contact" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-all text-xs flex items-center justify-center gap-2 shadow-lg"
                >
                  Generate Official Formal Quotation <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="bg-white rounded-2xl p-5 border border-slate-200 text-xs text-slate-600 space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>100% Statutory Immunity</span>
                </div>
                <p>Includes CLRA registration, monthly EPF/ESIC ECR filing receipts, and zero principal employer liability for your business.</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </>
  );
}
