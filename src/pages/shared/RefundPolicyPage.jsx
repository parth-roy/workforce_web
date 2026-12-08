import React from 'react';
import LegalPageShell, { COMPANY_LEGAL } from '../../components/shared/LegalPageShell';

export default function RefundPolicyPage() {
  return (
    <LegalPageShell
      title="Refund & Cancellation Policy | Metro Mitra"
      description="Clear ₹49 Direct Contact Unlock replacement and UPI refund policy for Metro Mitra users and workers."
      canonicalPath="/refund-cancellation"
      badge="Refund & Replacement Guarantee"
      heading="Refund &amp; Cancellation Policy"
      subtitle="Clear protection for failed transactions, duplicate debits, or unreachable technician contact numbers."
    >
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">1. Duplicate or Failed UPI Payments</h2>
        <p>
          If ₹49 is debited from your bank account due to a network timeout and no contacts are unlocked on your screen or WhatsApp, our payment gateway reconciles the status automatically. Any failed or duplicate capture is refunded in full to the original UPI/bank source within 5–7 working days (or expedited upon sharing the Order ID / UTR at{' '}
          <a href={`mailto:${COMPANY_LEGAL.supportEmail}`} className="text-emerald-700 font-semibold underline">{COMPANY_LEGAL.supportEmail}</a>).
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">2. Unreachable or Non-Responding Unlocked Contacts</h2>
        <p>
          If unlocked technician numbers fail to connect or are unavailable in your locality within 24 hours of purchase, contact our support desk on WhatsApp ({COMPANY_LEGAL.phoneDisplay}) or email with your Order ID and registered mobile number to receive verified replacement contacts at zero extra cost or a refund review.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">3. Non-Refundable Scenarios</h2>
        <p>
          Once valid, reachable technician contact details have been delivered and viewed for the selected category and city, the ₹49 digital contact-access fee is generally non-refundable unless all delivered numbers are unreachable or invalid.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">4. How to Request Support</h2>
        <p>
          WhatsApp: <a href={COMPANY_LEGAL.whatsappHref} className="text-emerald-700 font-semibold underline">{COMPANY_LEGAL.phoneDisplay}</a> · Email:{' '}
          <a href={`mailto:${COMPANY_LEGAL.supportEmail}`} className="text-emerald-700 font-semibold underline">{COMPANY_LEGAL.supportEmail}</a>
        </p>
      </section>
    </LegalPageShell>
  );
}
