import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, PhoneCall, AlertCircle } from 'lucide-react';
import { useWorkforce } from '../../data/mock/WorkforceProvider';
import { routes } from '../../routes/registry';
import Breadcrumbs from '../../components/shared/Breadcrumbs';
import SEO from '../../components/ui/SEO';
import { JobDetailSEO } from '../../seo/pageMetadata';
import { RelatedRoles, RelatedLocations, RelatedServices } from '../../components/seo/RelatedLinks';
import DirectContactBanner from '../../components/common/DirectContactBanner';
import { URGENT_HIRING_CONTACT } from '../../data/urgentHiringJobs';

export default function JobDetailPage() {
  const { jobId } = useParams();
  const { getJobById } = useWorkforce();

  const job = getJobById(jobId);

  if (!job) return <div className="text-center py-20 text-2xl font-bold">Job not found or has expired.</div>;

  const breadcrumbs = [
    { label: 'Jobs', path: '/jobs' },
    { label: job.role?.name || 'Role', path: job.role ? routes.role.builder(job.role.slug) : '#' },
    { label: job.title }
  ];

  const isUrgent = Boolean(job.urgencyBadge);
  const waHref = job.whatsappPrefill
    ? `https://wa.me/${URGENT_HIRING_CONTACT.whatsappNumber}?text=${encodeURIComponent(job.whatsappPrefill)}`
    : null;

  return (
    <>
      <SEO {...JobDetailSEO(job)} />
      <div className="container mx-auto px-4 pt-24 sm:pt-28 pb-12 max-w-4xl">
        <Breadcrumbs items={breadcrumbs} />

        {job.isDemo && (
          <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 mb-6 rounded-r">
            <p className="font-bold">Development Mode</p>
            <p className="text-sm">This is a mock job for frontend architecture validation. Do not index.</p>
          </div>
        )}

        {/* Direct Worker Contact Banner — Right After Breadcrumbs / Header */}
        <DirectContactBanner
          serviceName={job.role?.name || 'Workers'}
          cityName={job.location?.name || 'your city'}
          serviceSlug={job.role?.slug}
          citySlug={job.location?.slug}
          variant="default"
        />

        <div className="bg-white border rounded-2xl shadow-sm p-6 sm:p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
            <div>
              {isUrgent && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-black uppercase tracking-wider mb-3">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {job.urgencyBadge}
                </span>
              )}
              <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-2 leading-tight">{job.title}</h1>
              <p className="text-xl text-slate-600 font-medium">{job.employerName}</p>
            </div>
            <span className="uppercase text-sm tracking-wider font-bold bg-green-100 text-green-800 px-3 py-1 rounded-full self-start">
              {job.status}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 bg-slate-50 p-6 rounded-xl border mb-8">
            <div>
              <p className="text-sm text-slate-500 mb-1 font-semibold">Location</p>
              <p className="font-bold text-slate-900 capitalize">
                {job.locationDetails?.streetAddress || job.location?.name}
                {job.locationDetails?.state ? `, ${job.locationDetails.state}` : ''}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1 font-semibold">Compensation</p>
              <p className="font-bold text-slate-900">{job.compensation}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1 font-semibold">Shift</p>
              <p className="font-bold text-slate-900">{job.shift}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500 mb-1 font-semibold">Job Type</p>
              <p className="font-bold text-slate-900">{job.employmentLabel || job.employmentType}</p>
            </div>
          </div>

          <div className="prose max-w-none mb-8">
            <h2 className="text-2xl font-bold mb-4 text-slate-900">Job Description</h2>
            <p className="text-slate-700 whitespace-pre-line leading-relaxed">{job.description}</p>

            {Array.isArray(job.highlights) && job.highlights.length > 0 && (
              <>
                <h3 className="text-xl font-bold mt-7 mb-3 text-slate-900">Benefits &amp; Highlights</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 not-prose">
                  {job.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-sm font-semibold text-slate-800 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            <h3 className="text-xl font-bold mt-7 mb-3 text-slate-900">Requirements &amp; Eligibility</h3>
            <p className="text-slate-700">{job.requirements}</p>
          </div>

          <div className="border-t pt-6 flex flex-wrap gap-3">
            {isUrgent ? (
              <>
                <a
                  href={URGENT_HIRING_CONTACT.telHref}
                  className="inline-flex items-center justify-center gap-2 bg-[#0B2241] hover:bg-[#14335e] text-amber-300 px-7 py-3.5 rounded-xl font-black text-sm transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call {URGENT_HIRING_CONTACT.displayPhone}</span>
                </a>
                {waHref && (
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-7 py-3.5 rounded-xl font-black text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Apply on WhatsApp</span>
                  </a>
                )}
              </>
            ) : (
              <Link
                to="/get-a-job"
                className="w-full md:w-auto bg-green-600 text-white px-12 py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-colors shadow-sm text-center"
              >
                Apply in Worker App
              </Link>
            )}
          </div>
        </div>

        <div className="space-y-12">
          {job.role && <RelatedRoles currentRoleSlug={job.role.slug} />}
          {job.location && <RelatedLocations currentLocationSlug={job.location.slug} />}
          {job.role && <RelatedServices currentServiceSlug={job.role.slug} />}
        </div>
      </div>
    </>
  );
}
