import React from 'react';
import LegalPageShell, { COMPANY_LEGAL } from '../../components/shared/LegalPageShell';

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      title="Privacy Policy | Metro Mitra (Parther Technologies Pvt. Ltd.)"
      description="Privacy Policy explaining how Metro Mitra collects, masks, protects, and deletes customer and technician data under India's DPDP Act, 2023."
      canonicalPath="/privacy-policy"
      badge="Legal & Data Protection"
      heading="Privacy Policy"
      subtitle="How Parther Technologies Private Limited collects, safeguards, masks, and processes user and worker information on Metro Mitra."
    >
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">1. Data Fiduciary &amp; Scope</h2>
        <p>
          <strong>{COMPANY_LEGAL.legalEntity}</strong> (CIN: {COMPANY_LEGAL.cin}) operates the{' '}
          <strong>Metro Mitra</strong> web platform (<code>metromitra.com</code>) and associated workforce mobile applications.
          This policy applies to homeowners, commercial hirers, contractors, and service professionals using our platform across India.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">2. Information We Collect</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Hirers / Customers:</strong> Mobile/WhatsApp number (to deliver unlocked technician contacts and payment receipts), optional name/email/GSTIN, selected city/locality, and payment transaction references from authorized payment gateways (we never store full card, UPI PIN, or net-banking credentials).</li>
          <li><strong>Workers / Technicians:</strong> Name, contact number, service trade, experience, city/operational localities, Aadhaar/PAN/trade KYC metadata for verification, and profile status.</li>
          <li><strong>Technical &amp; Security Logs:</strong> IP address, user-agent, session identifiers, and rate-limiting telemetry to prevent unauthorized phone-number scraping and payment abuse.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">3. Phone Number Masking &amp; Contact Access Window</h2>
        <p>
          Before a verified contact-unlock payment completes, public directory previews never publish raw technician mobile numbers or unmasked last names. Upon server-verified payment, the hirer receives temporary direct access (valid up to 72 hours for retrieval in the active unlock session) strictly to contact matched technicians for legitimate service work. Bulk harvesting, reselling, or unsolicited telemarketing of unlocked contact numbers is strictly prohibited.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">4. Consent, Location &amp; Your Rights (DPDP Act, 2023)</h2>
        <p>
          Browser GPS geolocation is never triggered without explicit user action (such as clicking &ldquo;Auto Detect City&rdquo; inside the location selector). You may request access, correction, consent withdrawal, or erasure of your personal data at any time by writing to{' '}
          <a href={`mailto:${COMPANY_LEGAL.privacyEmail}`} className="text-emerald-700 font-semibold underline">{COMPANY_LEGAL.privacyEmail}</a>{' '}
          or calling <a href={COMPANY_LEGAL.phoneHref} className="text-emerald-700 font-semibold underline">{COMPANY_LEGAL.phoneDisplay}</a>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">5. Registered &amp; Operational Offices</h2>
        <p><strong>West Bengal Registered HQ:</strong> {COMPANY_LEGAL.wbOffice}</p>
        <p><strong>Karnataka Operational Office:</strong> {COMPANY_LEGAL.kaOffice}</p>
      </section>
    </LegalPageShell>
  );
}
