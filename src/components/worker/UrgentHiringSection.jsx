import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  MessageCircle,
  PhoneCall,
  Users,
} from 'lucide-react';
import { URGENT_HIRING_CONTACT, URGENT_HIRING_VACANCIES } from '../../data/urgentHiringJobs';

export default function UrgentHiringSection({ variant = 'full' }) {
  const isCompact = variant === 'compact';

  return (
    <section
      id="urgent-hiring"
      className={
        isCompact
          ? 'py-10 sm:py-12 px-4 bg-gradient-to-b from-amber-50/70 via-white to-slate-50 border-y border-amber-200/70'
          : 'mb-14 scroll-mt-24'
      }
      aria-labelledby="urgent-hiring-heading"
    >
      <div className={isCompact ? 'max-w-[1400px] mx-auto' : ''}>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-600 text-white text-xs font-black tracking-wide uppercase mb-3 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-amber-300 animate-ping" />
              <span>Urgent Hiring · Direct Factory &amp; Field Openings</span>
            </div>
            <h2
              id="urgent-hiring-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight"
            >
              Immediate Joining — Sri City, AP &amp; Shyamnagar / Barrackpore, WB
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-3xl font-medium">
              Direct recruitment by <strong>Advance Corporate Security (ACS)</strong> — zero joining fee, no security deposit, and spot interview scheduling on{' '}
              <a
                href="tel:+919339988999"
                className="font-black text-emerald-700 underline hover:text-emerald-800"
              >
                +91 93399 88999
              </a>{' '}
              /{' '}
              <a
                href={URGENT_HIRING_CONTACT.telHref}
                className="font-black text-emerald-700 underline hover:text-emerald-800"
              >
                {URGENT_HIRING_CONTACT.displayPhone}
              </a>.
            </p>
          </div>

          <Link
            to="/jobs/urgent-hiring"
            className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors shrink-0"
          >
            <span>View All Urgent Vacancies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Vacancy Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {URGENT_HIRING_VACANCIES.map((job) => {
            const waUrl = `https://wa.me/${URGENT_HIRING_CONTACT.whatsappNumber}?text=${encodeURIComponent(
              job.whatsappPrefill
            )}`;

            return (
              <article
                key={job.id}
                className="bg-white rounded-2xl border-2 border-slate-200 hover:border-emerald-500/70 shadow-sm hover:shadow-xl transition-all duration-200 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Dark Navy Brand Bar */}
                  <div className="bg-[#0B2241] px-5 py-3.5 text-white flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-amber-300 uppercase tracking-wider">
                      <Building2 className="w-4 h-4 shrink-0" />
                      <span>{job.employerName}</span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[11px] font-black uppercase tracking-wide">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      {job.urgencyBadge}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-6 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <Link
                          to={job.canonicalPath}
                          className="group inline-block"
                        >
                          <h3 className="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                            {job.title}
                          </h3>
                        </Link>
                        <p className="text-xs sm:text-sm text-slate-600 font-semibold mt-1 flex items-start gap-1.5">
                          <MapPin className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          <span>{job.locationSummary}</span>
                        </p>
                      </div>

                      {job.posterImage && (
                        <Link
                          to={job.canonicalPath}
                          className="hidden sm:block w-20 h-24 rounded-xl overflow-hidden border border-slate-200 shadow-xs shrink-0 hover:scale-105 transition-transform"
                          title={`View ${job.title} Hiring Poster`}
                        >
                          <img
                            src={job.posterImage}
                            alt={job.posterAlt}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </Link>
                      )}
                    </div>

                    {/* Salary Highlight */}
                    <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                          Monthly Compensation
                        </p>
                        <p className="text-lg sm:text-xl font-black text-emerald-900">
                          {job.compensationHeadline}
                        </p>
                        <p className="text-xs font-bold text-emerald-700">
                          {job.compensationSubtext}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-emerald-300 text-emerald-800 text-xs font-black">
                        <Users className="w-3.5 h-3.5" />
                        {job.vacanciesCount}
                      </span>
                    </div>

                    {/* Key Highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {job.highlights.slice(0, 4).map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200/70"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Eligibility */}
                    <div className="text-xs text-slate-600 bg-amber-50/70 border border-amber-200/70 rounded-xl p-3 space-y-1">
                      <p>
                        <strong className="text-slate-900">Eligibility:</strong>{' '}
                        {job.eligibilitySummary}
                      </p>
                      <p>
                        <strong className="text-slate-900">Preferred Areas:</strong>{' '}
                        {job.catchmentAreas.join(' · ')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-5 sm:px-6 pb-5 pt-2 flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={URGENT_HIRING_CONTACT.telHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0B2241] hover:bg-[#14335e] text-amber-300 text-xs sm:text-sm font-black transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    <span>Call {URGENT_HIRING_CONTACT.displayPhone}</span>
                  </a>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-black transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>WhatsApp Apply</span>
                  </a>
                  <Link
                    to={job.canonicalPath}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold transition-colors"
                  >
                    <span>Full Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
