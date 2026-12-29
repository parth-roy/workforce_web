import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  FileText,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import SEO from '../../components/ui/SEO';
import Breadcrumbs from '../../components/shared/Breadcrumbs';
import UrgentHiringSection from '../../components/worker/UrgentHiringSection';
import { UrgentHiringHubSEO } from '../../seo/pageMetadata';
import { URGENT_HIRING_CONTACT, URGENT_HIRING_VACANCIES } from '../../data/urgentHiringJobs';

export default function UrgentHiringHubPage() {
  const breadcrumbs = [
    { label: 'Jobs', path: '/jobs' },
    { label: 'Urgent Hiring (WB & AP)' },
  ];

  return (
    <>
      <SEO {...UrgentHiringHubSEO()} />

      <div className="bg-gradient-to-b from-[#0B2241] to-[#13325b] text-white pt-24 sm:pt-28 pb-12 px-4">
        <div className="max-w-5xl mx-auto">
          <Breadcrumbs items={breadcrumbs} light />

          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-600 text-white text-xs font-black uppercase tracking-wider mb-4">
            <span className="w-2 h-2 rounded-full bg-amber-300 animate-ping" />
            <span>Urgent Direct Hiring · Advance Corporate Security (ACS)</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            Urgent Hiring: Shyamnagar / Barrackpore (WB) &amp; Sri City (AP)
          </h1>
          <p className="text-slate-200 text-sm sm:text-lg max-w-3xl leading-relaxed mb-6">
            Apply directly for ITI Turner, Mechanical Fitter &amp; Industrial Electrician positions at an Electric Cable Factory in Shyamnagar / Barrackpore, WB (₹18,000–₹28,000/mo + OT), plus 100 Female Packing Workers and Site Supervisor roles at Sri City, AP. 100% free joining with zero registration fees.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={URGENT_HIRING_CONTACT.telHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B2241] font-black text-sm transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call for Immediate Interview: {URGENT_HIRING_CONTACT.displayPhone}</span>
            </a>
            <a
              href={`https://wa.me/${URGENT_HIRING_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                'Hello MetroMitra / ACS Team, I am interested in the Urgent Hiring vacancies at Sri City Industrial Park, AP.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Apply on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 py-10 space-y-12">
        <UrgentHiringSection />

        {/* Candidate Walk-In Checklist & Nearby Catchments */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              <span>Documents &amp; Spot Selection Process</span>
            </h2>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                <span>Carry original Aadhaar Card, Bank Passbook copy, and 2 passport-size photos for Female Packing Worker spot selection.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                <span>Zero joining charges, zero agency commission, and no security deposit on either role.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                <span>On-time bank salary credit with statutory PF and ESIC medical cover for packing workers, and direct ACS payroll + petrol allowance for Site Supervisors.</span>
              </li>
            </ul>
          </div>

          <div className="bg-amber-50/60 border border-amber-200 rounded-2xl p-6 space-y-3">
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-rose-600" />
              <span>Sri City &amp; Tirupati Hiring Catchment Belt</span>
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              Both urgent openings prioritize local candidates commuting conveniently from surrounding Tirupati and northern Chennai industrial corridors:
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {['Sri City SEZ', 'Tada', 'Satyavedu', 'Sullurupeta', 'Varadaiahpalem', 'Gummidipoondi', 'Tirupati District'].map(
                (place) => (
                  <span
                    key={place}
                    className="px-3 py-1 rounded-full bg-white border border-amber-300 text-xs font-bold text-slate-800"
                  >
                    {place}
                  </span>
                )
              )}
            </div>
            <div className="pt-2 flex flex-wrap gap-3 text-xs font-bold">
              <Link to="/jobs/location/sri-city" className="text-emerald-700 underline">
                All Jobs in Sri City →
              </Link>
              <Link to="/jobs/location/tirupati" className="text-emerald-700 underline">
                All Jobs in Tirupati →
              </Link>
              <Link to="/hire/iti-technicians-in-visakhapatnam-sri-city" className="text-emerald-700 underline">
                Sri City Industrial Cluster →
              </Link>
            </div>
          </div>
        </section>

        {/* Official Posters */}
        <section className="space-y-4">
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
            <span>Official ACS Recruitment Flyers</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {URGENT_HIRING_VACANCIES.map((job) => (
              <div
                key={job.id}
                className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3"
              >
                <img
                  src={job.posterImage}
                  alt={job.posterAlt}
                  className="w-full h-auto rounded-xl border border-slate-100"
                  loading="lazy"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-black text-slate-900">{job.title}</span>
                  <Link
                    to={job.canonicalPath}
                    className="text-xs font-black text-emerald-700 underline"
                  >
                    Open Job Page →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
