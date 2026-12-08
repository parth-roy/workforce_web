import React from 'react';
import LegalPageShell, { COMPANY_LEGAL } from '../../components/shared/LegalPageShell';

export default function GrievanceRedressalPage() {
  return (
    <LegalPageShell
      title="Grievance Redressal & Consumer Compliance | Metro Mitra"
      description="Consumer grievance redressal desk, SLA timelines, and corporate compliance details for Metro Mitra (Parther Technologies Pvt. Ltd.)."
      canonicalPath="/grievance"
      badge="Consumer Protection & Grievance Desk"
      heading="Grievance Redressal"
      subtitle="Dedicated customer grievance channel with statutory acknowledgement and resolution timelines."
    >
      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">1. Grievance Officer Contact Desk</h2>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-1.5">
          <p><strong>Designation:</strong> Grievance Officer — Customer Support &amp; Compliance</p>
          <p><strong>Company:</strong> {COMPANY_LEGAL.legalEntity} (CIN: {COMPANY_LEGAL.cin})</p>
          <p><strong>Grievance Email:</strong> <a href={`mailto:${COMPANY_LEGAL.grievanceEmail}`} className="text-emerald-700 font-semibold underline">{COMPANY_LEGAL.grievanceEmail}</a></p>
          <p><strong>Support Helpline / WhatsApp:</strong> <a href={COMPANY_LEGAL.phoneHref} className="text-emerald-700 font-semibold underline">{COMPANY_LEGAL.phoneDisplay}</a></p>
          <p><strong>Registered HQ Address:</strong> {COMPANY_LEGAL.wbOffice}</p>
          <p><strong>Bengaluru Office:</strong> {COMPANY_LEGAL.kaOffice}</p>
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">2. Redressal Timelines (Statutory SLA)</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong>Acknowledgement:</strong> Every complaint or refund ticket is acknowledged with a reference ID within <strong>48 hours</strong> of receipt.</li>
          <li><strong>Resolution:</strong> Payment, refund, replacement, or privacy grievances are resolved within <strong>1 month</strong> from the date of receipt (urgent payment issues are prioritized within 24–48 business hours).</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">3. Transparency &amp; Fair Interface Commitment</h2>
        <p>
          Metro Mitra does not impose hidden drip charges, crossed-out fictional fee anchors, forced account registration traps on informational pages, or pre-ticked paid add-ons during checkout. Report any UI or billing discrepancy directly to{' '}
          <a href={`mailto:${COMPANY_LEGAL.grievanceEmail}`} className="text-emerald-700 font-semibold underline">{COMPANY_LEGAL.grievanceEmail}</a>.
        </p>
      </section>
    </LegalPageShell>
  );
}
