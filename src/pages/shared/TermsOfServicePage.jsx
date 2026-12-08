import React from 'react';
import LegalPageShell, { COMPANY_LEGAL } from '../../components/shared/LegalPageShell';

export default function TermsOfServicePage() {
  return (
    <LegalPageShell
      title="Terms of Service | Metro Mitra (Parther Technologies Pvt. Ltd.)"
      description="Terms of Service for Metro Mitra ₹49 Direct Worker Contact Pass, marketplace intermediary status, pricing scope, and ranking transparency."
      canonicalPath="/terms"
      badge="Terms & Marketplace Rules"
      heading="Terms of Service"
      subtitle="Platform terms governing direct technician contact access, transparent pricing, intermediary scope, and listing criteria."
    >
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">1. Platform Role &amp; Marketplace Scope</h2>
        <p>
          Metro Mitra (operated by <strong>{COMPANY_LEGAL.legalEntity}</strong>, CIN: {COMPANY_LEGAL.cin}) is a digital contact-discovery and lead marketplace connecting customers and businesses directly with independent technicians and skilled workers. Metro Mitra charges a flat platform access fee (<strong>₹49 inclusive of 18% GST</strong> under SAC 998599 for Direct Contact Unlock) solely for contact access.
        </p>
        <p>
          Metro Mitra does <strong>not</strong> fix, collect, or take any percentage commission from repair labour charges, spare parts, or wages negotiated directly between the customer and technician.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">2. Pricing Transparency &amp; No Hidden Fees</h2>
        <p>
          The Direct Contact Unlock fee is a transparent flat <strong>₹49 (inclusive of GST)</strong> displayed upfront prior to UPI or digital checkout. No hidden platform commissions or recurring subscription charges are added automatically.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">3. Technician Listing &amp; Ranking Criteria</h2>
        <p>
          In accordance with Consumer Protection (E-Commerce) Rules, technician listings displayed on Metro Mitra are ordered using objective marketplace signals:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>City &amp; Locality Match:</strong> Active presence in the hirer&rsquo;s selected city or industrial cluster.</li>
          <li><strong>Trade Relevance:</strong> Alignment with the selected service trade (e.g., Electrician, Plumber, AC Repair, ITI trades).</li>
          <li><strong>Verification Tier &amp; Recency:</strong> KYC/document verification status and most recent profile activity.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">4. Prohibited Use &amp; Fair Conduct</h2>
        <p>
          Automated scraping, bulk harvesting of phone numbers across unlocks, payment tampering, or impersonation is strictly prohibited and may result in immediate account termination and legal action.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">5. Governing Law &amp; Jurisdiction</h2>
        <p>
          These Terms are governed by the laws of India, subject to the jurisdiction of competent courts in North 24 Parganas / Kolkata, West Bengal. For support, email{' '}
          <a href={`mailto:${COMPANY_LEGAL.supportEmail}`} className="text-emerald-700 font-semibold underline">{COMPANY_LEGAL.supportEmail}</a>{' '}
          or call <a href={COMPANY_LEGAL.phoneHref} className="text-emerald-700 font-semibold underline">{COMPANY_LEGAL.phoneDisplay}</a>.
        </p>
      </section>
    </LegalPageShell>
  );
}
