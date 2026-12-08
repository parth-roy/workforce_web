import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../ui/SEO';

export const COMPANY_LEGAL = {
  brand: 'Metro Mitra',
  legalEntity: 'Parther Technologies Private Limited',
  cin: 'U62099WR2026PTC293183',
  wbOffice:
    '1/2, Bhattacharjee Para, Ghosh Para Road, Barrackpore, North 24 Parganas, West Bengal - 700120, India',
  kaOffice:
    'No. 2, 3rd Floor, Khata No. 41/2, Near Service Road, Outer Ring Road, 6th Sector (Near JSS Public School), HSR Layout, Bengaluru, Karnataka - 560102, India',
  phoneDisplay: '+91 93314 88999',
  phoneHref: 'tel:+919331488999',
  whatsappHref: 'https://wa.me/919331488999',
  supportEmail: 'support@metromitra.com',
  grievanceEmail: 'grievance@metromitra.com',
  privacyEmail: 'privacy@metromitra.com',
};

export default function LegalPageShell({
  title,
  description,
  canonicalPath,
  badge,
  heading,
  subtitle,
  lastUpdated = 'December 2026',
  children,
}) {
  return (
    <>
      <SEO title={title} description={description} canonicalPath={canonicalPath} indexable={true} />
      <section className="bg-slate-900 text-white pt-28 pb-12 px-4 border-b border-slate-800">
        <div className="container mx-auto max-w-4xl">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4">
            {badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black mb-3">{heading}</h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">{subtitle}</p>
          <p className="text-xs text-slate-400 mt-4">
            Operated by <strong>{COMPANY_LEGAL.legalEntity}</strong> (CIN: {COMPANY_LEGAL.cin}) · Last Updated: {lastUpdated}
          </p>
        </div>
      </section>

      <main className="container mx-auto max-w-4xl px-4 py-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed">
          {children}

          <div className="pt-6 border-t border-slate-200 flex flex-wrap gap-4 text-xs font-semibold text-emerald-700">
            <Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            <Link to="/terms" className="hover:underline">Terms of Service</Link>
            <Link to="/refund-cancellation" className="hover:underline">Refund &amp; Cancellation Policy</Link>
            <Link to="/grievance" className="hover:underline">Grievance Redressal</Link>
          </div>
        </div>
      </main>
    </>
  );
}
