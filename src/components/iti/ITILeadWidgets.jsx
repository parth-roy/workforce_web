import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PhoneCall, CheckCircle2, ShieldCheck, Unlock, Lock,
  MessageCircle, ArrowRight, BadgeCheck, Smartphone, Users, Clock, Send
} from 'lucide-react';
import { APP_DOWNLOAD_URL } from '../../config/constants';
import { buildLocalITIPreviews, getClusterTradeDisplayCount, submitMMTILead } from '../../utils/leadTracker';

/**
 * 1. Above-the-Fold Inline Hirer Lead Form (Right side on desktop, below fold mobile)
 */
export function ITIHirerLeadForm({ trade, cluster, compact = false }) {
  const tradeName = trade?.name || 'ITI Technician';
  const cityName = cluster?.name || 'India';
  const stateName = cluster?.state || '';

  const [form, setForm] = useState({
    name: '',
    companyName: '',
    phone: '',
    headcount: '1 - 5 Workers (Direct Hire)',
  });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!form.name.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }
    setErrorMsg('');
    setStatus('submitting');
    try {
      await submitMMTILead({
        intent: 'ITI_HIRE',
        name: form.name,
        companyName: form.companyName,
        phone: digits,
        city: cluster?.city || cityName,
        state: stateName,
        tradeName,
        clusterName: cityName,
        headcount: form.headcount,
        timing: 'Immediate',
        notes: `Inline Hirer Form submission from ${cityName}`,
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    const waText = `Hi MetroMitra team, I submitted a direct hiring request for ${tradeName} in ${cityName} (${form.headcount}). Please share verified profiles.`;
    return (
      <div className="bg-white rounded-2xl border-2 border-emerald-500 p-6 shadow-xl text-slate-900">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-black text-slate-900 mb-2">Direct Match Request Logged</h3>
        <p className="text-sm text-slate-600 mb-5 leading-relaxed">
          Our local hub coordinator in <strong>{cityName}</strong> has received your requirement for <strong>{tradeName}</strong> and will send NCVT/SCVT verified profiles shortly.
        </p>
        <div className="space-y-2.5">
          <Link
            to={`/direct-contact?category=${encodeURIComponent(trade?.legacyRoleSlug || 'electrician')}&city=${encodeURIComponent(cluster?.city || cityName)}`}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <Unlock className="w-4 h-4" /> Unlock Direct Phone Numbers (₹49)
          </Link>
          <a
            href={`https://wa.me/919331488999?text=${encodeURIComponent(waText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" /> Fast-Track on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-2xl border border-slate-200 ${compact ? 'p-5' : 'p-6'} shadow-xl text-slate-900`}>
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          ₹0 Brokerage · Direct Contact
        </span>
        <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-blue-600" /> Same-Day Callback
        </span>
      </div>

      <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-1">
        Hire Verified {trade?.shortName || 'ITI Technician'} in {cityName}
      </h3>
      <p className="text-xs text-slate-500 mb-4">
        Pre-filled for <strong>{tradeName}</strong> · NCVT/SCVT + Aadhaar Checked
      </p>

      <form onSubmit={handleSubmit} className="space-y-3 text-xs">
        <div>
          <label className="block font-bold text-slate-700 mb-1">Your Name *</label>
          <input
            type="text"
            required
            placeholder="e.g. Rajesh Sharma"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-blue-600 focus:outline-none font-medium"
          />
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">10-Digit Mobile / WhatsApp *</label>
          <input
            type="tel"
            required
            placeholder="e.g. 9876543210"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-blue-600 focus:outline-none font-medium"
          />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Workshop / Company</label>
            <input
              type="text"
              placeholder="Optional"
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-blue-600 focus:outline-none font-medium"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Technicians Needed</label>
            <select
              value={form.headcount}
              onChange={(e) => setForm({ ...form, headcount: e.target.value })}
              className="w-full px-2.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-blue-600 focus:outline-none font-medium"
            >
              <option>1 - 5 Workers (Direct Hire)</option>
              <option>5 - 20 Workers (Workshop/Site)</option>
              <option>20 - 50 Workers (Shift Roster)</option>
              <option>50+ Workers (Plant Scale)</option>
            </select>
          </div>
        </div>

        {errorMsg && <p className="text-xs font-semibold text-red-600">{errorMsg}</p>}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-3.5 px-4 rounded-xl shadow-lg shadow-blue-600/20 text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {status === 'submitting' ? 'Submitting...' : 'Get Verified Worker Contacts'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center gap-1 font-semibold text-emerald-700">
          <ShieldCheck className="w-3.5 h-3.5" /> Zero Middleman Fee
        </span>
        <Link to="/direct-contact" className="text-blue-600 font-bold hover:underline">
          Or Instant Unlock ₹49 →
        </Link>
      </div>
    </div>
  );
}

/**
 * 2. Hirer Preview Cards (3-4 local ITI technicians with masked numbers & unlock CTA)
 */
export function ITILocalPreviewGrid({ trade, cluster }) {
  const previews = buildLocalITIPreviews(trade, cluster);
  const directContactUrl = `/direct-contact?category=${encodeURIComponent(trade?.legacyRoleSlug || 'electrician')}&city=${encodeURIComponent(cluster?.city || 'India')}`;

  return (
    <div data-nosnippet className="grid sm:grid-cols-2 gap-4">
      {previews.map((p) => (
        <div key={p.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-blue-300 transition-all">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <h4 className="font-black text-slate-900 text-base">{p.name}</h4>
                <BadgeCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              </div>
              <span className="inline-block text-[11px] font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md border border-blue-100">
                {p.certBadge}
              </span>
            </div>
            <div className="text-right">
              <div className="text-xs font-black text-slate-900">{p.expectedRate}</div>
              <div className="text-[11px] text-slate-500">{p.experience} · Sample Pool</div>
            </div>
          </div>

          <div className="text-xs text-slate-600 space-y-1 mb-4">
            <p><strong>Trade:</strong> {p.tradeName}</p>
            <p><strong>Hub Area:</strong> {p.locality}</p>
            <p><strong>Institute Reference:</strong> {p.itiSource}</p>
          </div>

          <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-700">
              <Lock className="w-3.5 h-3.5 text-amber-600" />
              <span>{p.maskedPhone}</span>
            </div>
            <Link
              to={directContactUrl}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
            >
              View Phone (₹0 Brokerage)
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * 3. Worker One-Tap Quick Apply / Onboarding Form (/jobs/iti-...)
 */
export function ITIWorkerQuickApplyForm({ trade, cluster }) {
  const tradeName = trade?.name || 'ITI Technician';
  const cityName = cluster?.name || 'India';
  const stateName = cluster?.state || '';

  const [form, setForm] = useState({ name: '', phone: '', experience: 'Fresher (0-1 Yr)' });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleApply = async (e) => {
    e.preventDefault();
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setErrorMsg('Enter valid 10-digit mobile number.');
      return;
    }
    if (!form.name.trim()) {
      setErrorMsg('Enter your full name.');
      return;
    }
    setErrorMsg('');
    setStatus('submitting');
    try {
      await submitMMTILead({
        intent: 'ITI_JOB_APPLY',
        name: form.name,
        phone: digits,
        city: cluster?.city || cityName,
        state: stateName,
        tradeName,
        clusterName: cityName,
        headcount: '1 Worker',
        timing: 'Immediate Joining',
        notes: `Worker 1-Tap ITI Application | Experience: ${form.experience}`,
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-white rounded-2xl border-2 border-emerald-500 p-6 shadow-xl text-slate-900">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-black text-slate-900 mb-2">Profile Registered — ₹0 Consultancy</h3>
        <p className="text-sm text-slate-600 mb-5 leading-relaxed">
          Your {tradeName} application in <strong>{cityName}</strong> is active. Complete NCVT/SCVT badge verification to unlock priority direct employer calls.
        </p>
        <div className="space-y-2.5">
          <Link
            to="/get-a-job"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-2"
          >
            Complete Trade Profile & Upload ITI Certificate <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={APP_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2"
          >
            <Smartphone className="w-4 h-4 text-emerald-400" /> Open in MetroMitra Android App
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xl text-slate-900">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
          ₹0 Consultancy Fee · Direct Jobs
        </span>
        <span className="text-[11px] font-bold text-slate-500">NCVT / SCVT</span>
      </div>

      <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-1">
        Apply for {trade?.shortName || 'ITI'} Jobs in {cityName}
      </h3>
      <p className="text-xs text-slate-500 mb-4">
        Monthly Pay: <strong className="text-emerald-700">{trade?.fresherMonthly || '₹16,000 – ₹24,000'}</strong> (Fresher) to <strong className="text-slate-900">{trade?.experiencedMonthly || '₹24,000 – ₹36,000'}</strong>
      </p>

      <form onSubmit={handleApply} className="space-y-3 text-xs">
        <div>
          <label className="block font-bold text-slate-700 mb-1">Full Name (As per ITI / Aadhaar) *</label>
          <input
            type="text"
            required
            placeholder="e.g. Suresh Mondal"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-emerald-600 focus:outline-none font-medium"
          />
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">10-Digit Mobile Number *</label>
          <input
            type="tel"
            required
            placeholder="e.g. 9876543210"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-emerald-600 focus:outline-none font-medium"
          />
        </div>
        <div>
          <label className="block font-bold text-slate-700 mb-1">Trade Experience</label>
          <select
            value={form.experience}
            onChange={(e) => setForm({ ...form, experience: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white focus:border-emerald-600 focus:outline-none font-medium"
          >
            <option>Fresher (0-1 Yr / ITI Pass-Out)</option>
            <option>1 - 3 Years Shop Floor Exp</option>
            <option>3 - 5 Years Senior Technician</option>
            <option>5+ Years Supervisor / Foreman</option>
          </select>
        </div>

        {errorMsg && <p className="text-xs font-semibold text-red-600">{errorMsg}</p>}

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-600/20 text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {status === 'submitting' ? 'Registering...' : 'Join Direct Hiring Pool (₹0 Fee)'}
          <Send className="w-4 h-4" />
        </button>
      </form>

      <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center gap-1 font-semibold text-slate-700">
          <Users className="w-3.5 h-3.5 text-emerald-600" /> Direct Employer Calls
        </span>
        <a href={APP_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer" className="text-emerald-700 font-bold hover:underline">
          Install App →
        </a>
      </div>
    </div>
  );
}

/**
 * 4. Sticky Bottom Conversion Bar (WhatsApp + Call + Action)
 */
export function ITIStickyBottomBar({ mode = 'hirer', trade, cluster, liveCount }) {
  const tradeName = trade?.shortName || 'ITI Technician';
  const cityName = cluster?.name || 'India';
  const displayCount = typeof liveCount === 'number'
    ? liveCount
    : getClusterTradeDisplayCount(trade, cluster, Boolean(cluster?.slug));
  const waMsg =
    mode === 'worker'
      ? `Hi MetroMitra Team, I am an ITI ${tradeName} looking for direct jobs in ${cityName} with zero brokerage.`
      : `Hi MetroMitra Team, I need verified ITI ${tradeName} in ${cityName} (${cluster?.state || 'India'}). Please share direct contacts.`;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 px-3 py-2.5 sm:px-6 shadow-2xl">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
        <div className="hidden md:flex items-center gap-3 text-white">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-bold">
            {mode === 'worker'
              ? `${tradeName} Direct Openings Active in ${cityName} · ₹0 Brokerage`
              : `${displayCount}+ Verified ${tradeName} Professionals Near ${cityName}`}
          </span>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <a
            href={`https://wa.me/919331488999?text=${encodeURIComponent(waMsg)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 md:flex-none bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp {mode === 'worker' ? 'Job Desk' : 'Quote'}
          </a>
          <a
            href="tel:+919331488999"
            className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-500 text-white text-xs font-black px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
          >
            <PhoneCall className="w-4 h-4" /> Call Desk
          </a>
          <Link
            to={mode === 'worker' ? '/get-a-job' : `/direct-contact?category=${encodeURIComponent(trade?.legacyRoleSlug || 'electrician')}`}
            className="hidden sm:flex bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black px-4 py-2.5 rounded-xl items-center gap-1.5 transition-colors"
          >
            {mode === 'worker' ? '1-Tap Join' : 'Unlock Contacts'} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
