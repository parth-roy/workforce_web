import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  Clock,
  FileCheck2,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Users,
} from 'lucide-react';
import SEO from '../../components/ui/SEO';
import Breadcrumbs from '../../components/shared/Breadcrumbs';
import { UrgentVacancySEO } from '../../seo/pageMetadata';
import {
  URGENT_HIRING_CONTACT,
  URGENT_HIRING_VACANCIES,
  getUrgentVacancyBySlug,
} from '../../data/urgentHiringJobs';

export default function UrgentVacancyPage({ vacancySlugProp }) {
  const vacancy = getUrgentVacancyBySlug(vacancySlugProp);

  if (!vacancy) {
    return (
      <div className="max-w-3xl mx-auto px-4 pt-28 pb-20 text-center space-y-4">
        <h1 className="text-2xl font-black text-slate-900">Vacancy Not Found</h1>
        <Link
          to="/jobs/urgent-hiring"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-sm"
        >
          View All Urgent Vacancies
        </Link>
      </div>
    );
  }

  const breadcrumbs = [
    { label: 'Jobs', path: '/jobs' },
    { label: 'Urgent Hiring', path: '/jobs/urgent-hiring' },
    { label: vacancy.title },
  ];

  const waUrl = `https://wa.me/${URGENT_HIRING_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    vacancy.whatsappPrefill
  )}`;
  const otherVacancy = URGENT_HIRING_VACANCIES.find((v) => v.id !== vacancy.id);

  return (
    <>
      <SEO {...UrgentVacancySEO(vacancy)} />

      {/* Top Hero */}
      <div className="bg-gradient-to-b from-[#0B2241] to-[#13325b] text-white pt-24 sm:pt-28 pb-10 px-4">
        <div className="max-w-5xl mx-auto">
          <Breadcrumbs items={breadcrumbs} light />

          <div className="mt-4 flex flex-wrap items-center gap-2.5 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-black uppercase tracking-wider">
              <AlertCircle className="w-3.5 h-3.5" />
              {vacancy.urgencyBadge}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-[#0B2241] text-xs font-black uppercase">
              {vacancy.categoryTag}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
            {vacancy.title} — {vacancy.location.city}, {vacancy.location.state === 'Andhra Pradesh' ? 'AP' : vacancy.location.state === 'West Bengal' ? 'WB' : vacancy.location.state}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-slate-200 font-semibold">
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-amber-300" />
              {vacancy.employerName}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-rose-400" />
              {vacancy.locationSummary}
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-emerald-300" />
              {vacancy.vacanciesCount}
            </span>
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.95fr] gap-8 items-start">
          {/* Left Detailed Content */}
          <div className="space-y-6">
            {/* Key Compensation Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
              <div>
                <p className="text-[11px] font-bold uppercase text-emerald-800">Salary / Pay</p>
                <p className="text-lg font-black text-emerald-950 mt-0.5">
                  {vacancy.compensationHeadline}
                </p>
                <p className="text-xs font-bold text-emerald-700">{vacancy.compensationSubtext}</p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase text-emerald-800">Work Type</p>
                <p className="text-sm font-black text-slate-900 mt-1 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                  {vacancy.employmentLabel}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase text-emerald-800">Joining Terms</p>
                <p className="text-sm font-black text-slate-900 mt-1 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  100% Free Joining
                </p>
              </div>
            </div>

            {/* Job Overview */}
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-xs">
              <h2 className="text-xl font-black text-slate-900">Job Role &amp; Hiring Summary</h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                {vacancy.description}
              </p>

              <h3 className="text-lg font-black text-slate-900 pt-2">
                Key Highlights &amp; Employee Benefits
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {vacancy.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Responsibilities & Eligibility */}
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xs">
              <div>
                <h2 className="text-xl font-black text-slate-900 mb-3">Key Responsibilities</h2>
                <ul className="space-y-2.5">
                  {vacancy.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-5">
                <h2 className="text-xl font-black text-slate-900 mb-3 flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-amber-600" />
                  <span>Eligibility &amp; Required Documents</span>
                </h2>
                <ul className="space-y-2.5">
                  {vacancy.requirementsList.map((req) => (
                    <li key={req} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-5">
                <h3 className="text-base font-black text-slate-900 mb-2">
                  Ideal For Candidates From
                </h3>
                <div className="flex flex-wrap gap-2">
                  {vacancy.catchmentAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-950"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* FAQs */}
            <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-xl font-black text-slate-900">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {vacancy.faqs.map((faq) => (
                  <div key={faq.q} className="bg-white border border-slate-200 rounded-xl p-4">
                    <h3 className="text-sm font-black text-slate-900">{faq.q}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sticky Apply Card + Flyer */}
          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="bg-white border-2 border-[#0B2241] rounded-2xl p-5 sm:p-6 shadow-lg space-y-4">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-rose-600">
                  Immediate Interview Desk
                </span>
                <h2 className="text-xl font-black text-slate-900 mt-0.5">
                  Call or WhatsApp to Apply Now
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  {vacancy.employerSubtext}. Speak directly with our Sri City coordination desk.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <p className="text-[11px] font-bold uppercase text-slate-500">
                  Official Hiring Helpline
                </p>
                <a
                  href={URGENT_HIRING_CONTACT.telHref}
                  className="text-2xl font-black text-[#0B2241] tracking-tight block mt-0.5"
                >
                  {URGENT_HIRING_CONTACT.displayPhone}
                </a>
              </div>

              <div className="space-y-2.5">
                <a
                  href={URGENT_HIRING_CONTACT.telHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0B2241] hover:bg-[#14335e] text-amber-300 font-black text-sm transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call Now for Spot Interview</span>
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Apply Directly on WhatsApp</span>
                </a>
              </div>
            </div>

            {vacancy.posterImage && (
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-2">
                <p className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Official Recruitment Flyer
                </p>
                <img
                  src={vacancy.posterImage}
                  alt={vacancy.posterAlt}
                  className="w-full h-auto rounded-xl border border-slate-100"
                />
              </div>
            )}

            {otherVacancy && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2">
                <p className="text-[11px] font-black uppercase tracking-wider text-amber-900">
                  Other Active Opening at Sri City
                </p>
                <Link
                  to={otherVacancy.canonicalPath}
                  className="block font-black text-slate-900 hover:text-emerald-700 text-sm"
                >
                  {otherVacancy.title} ({otherVacancy.compensationHeadline}) →
                </Link>
              </div>
            )}

            <Link
              to="/jobs/urgent-hiring"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Urgent Hiring Hub</span>
            </Link>
          </aside>
        </div>
      </main>
    </>
  );
}
