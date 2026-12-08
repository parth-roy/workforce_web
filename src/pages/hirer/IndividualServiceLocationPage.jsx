import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import { IndividualServiceLocationSEO } from '../../seo/pageMetadata';
import { mockServices } from '../../data/mock/services';
import { mockLocations } from '../../data/mock/locations';
import { useCity } from '../../context/CityContext';
import Breadcrumbs from '../../components/shared/Breadcrumbs';
import ServiceBookingWizard from '../../components/hirer/ServiceBookingWizard';
import { RelatedServices } from '../../components/seo/RelatedLinks';
import { ArrowRight, Lock, BadgeCheck, MapPin, MessageSquare } from 'lucide-react';
import DirectContactBanner from '../../components/common/DirectContactBanner';
import { getRoleSlugForService } from '../../utils/slugMapper';

const API_BASE =
  (typeof import.meta !== 'undefined' && (import.meta.env?.VITE_API_URL || import.meta.env?.VITE_API_BASE)) ||
  'https://api.gomytruck.com/api/v1';

function indefiniteArticle(phrase = '') {
  const trimmed = String(phrase).trim();
  if (!trimmed) return 'a';
  const upper = trimmed.toUpperCase();
  if (/^(AC|HVAC|ITI)\b/.test(upper)) return 'an';
  return /^[AEIOU]/i.test(trimmed) ? 'an' : 'a';
}

export default function IndividualServiceLocationPage() {
  const navigate = useNavigate();
  const { service: serviceSlug, location: locSlug } = useParams();
  const { currentCity, setCity } = useCity();
  const [openFaq, setOpenFaq] = useState(null);
  const [livePreviews, setLivePreviews] = useState([]);
  const [loadingPreviews, setLoadingPreviews] = useState(true);

  const svc = mockServices.find(s => s.slug === serviceSlug);
  const loc = mockLocations.find(l => l.slug === locSlug) || (locSlug ? {
    id: `loc-${locSlug}`,
    slug: locSlug,
    name: locSlug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
    state: 'India',
    localPricingConfig: { minimumFare: 299 },
    description: `Verified doorstep ${svc?.name || 'home'} services available across ${locSlug.replace(/-/g, ' ')}.`,
    context: `${locSlug.replace(/-/g, ' ')} has active daily demand for verified home service professionals, fast repairs, and experienced technicians.`,
    industries: ['Home Services', 'Retail', 'Trade Services', 'Logistics']
  } : null);

  // Synchronize global CityContext with viewed location
  useEffect(() => {
    if (loc && currentCity?.slug !== loc.slug) {
      setCity({
        name: loc.name,
        slug: loc.slug,
        state: loc.state || 'India',
        region: loc.state || 'India',
      }, true);
    }
  }, [loc, currentCity?.slug, setCity]);

  // Fetch up to 3 real local masked previews (honest empty waitlist when 0 in this city)
  useEffect(() => {
    let active = true;
    if (!svc?.slug || !loc?.name) {
      setLoadingPreviews(false);
      return;
    }
    setLoadingPreviews(true);
    fetch(`${API_BASE}/form-gig-leads/direct-preview?service=${encodeURIComponent(svc.slug)}&city=${encodeURIComponent(loc.name)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.success && Array.isArray(data.data)) {
          setLivePreviews(data.data.slice(0, 3));
        } else {
          setLivePreviews([]);
        }
      })
      .catch(() => {
        if (active) setLivePreviews([]);
      })
      .finally(() => {
        if (active) setLoadingPreviews(false);
      });
    return () => { active = false; };
  }, [svc?.slug, loc?.name]);

  if (!svc || !loc) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Page Not Found</h1>
        <Link to="/services" className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-emerald-700 transition-colors">
          Browse Services
        </Link>
      </div>
    </div>
  );

  const breadcrumbs = [
    { label: 'Services', path: '/services' },
    { label: svc.name, path: `/services/${svc.slug}` },
    { label: loc.name },
  ];

  const minFare = loc.localPricingConfig?.minimumFare || 299;
  const articleSvc = `${indefiniteArticle(svc.name)} ${svc.name}`;

  const faqs = [
    {
      q: `How much does ${articleSvc} service cost in ${loc.name}?`,
      a: `In ${loc.name}, verified ${svc.name.toLowerCase()} doorstep inspection starts from ₹${minFare}. Upfront itemized pricing is confirmed before any work begins with zero hidden broker markups.`
    },
    {
      q: `How quickly can ${articleSvc} arrive at my home in ${loc.name}?`,
      a: `MetroMitra helps connect you with verified ${svc.name.toLowerCase()} professionals in ${loc.name}, with same-day doorstep arrival based on local technician availability.`
    },
    {
      q: `Can I get direct phone numbers of ${svc.name} workers in ${loc.name} without paying commission?`,
      a: `Yes! MetroMitra offers a ₹49 Direct Worker Contact Pass (incl. 18% GST). You can unlock verified ${svc.name.toLowerCase()} phone numbers in ${loc.name} to talk, negotiate rates, and hire directly with 0% ongoing commission.`
    },
    {
      q: `Are ${svc.name} professionals in ${loc.name} background verified?`,
      a: `Technicians on MetroMitra undergo government ID (Aadhaar) KYC verification and skill screening before receiving a Verified badge in ${loc.name}.`
    },
    {
      q: `What if I am ${articleSvc} looking for jobs in ${loc.name}?`,
      a: `Skilled ${svc.name.toLowerCase()} technicians in ${loc.name} can download the MetroMitra Worker App or join online to receive local customer enquiries with 0% platform commission deductions.`
    }
  ];

  return (
    <>
      <SEO {...IndividualServiceLocationSEO(svc, loc)} />

      {/* Hero */}
      <section className="bg-slate-900 text-white pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <Breadcrumbs items={breadcrumbs} light />
          <div className="mt-6 flex items-center gap-2 text-emerald-400 mb-3">
            <img src="/google-maps-icon.webp" alt="Location" width={20} height={20} className="w-5 h-5 object-contain" />
            <span className="font-semibold">{loc.name}, {loc.state}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">
            {svc.name} in {loc.name}
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mb-8">
            {svc.description} Available across all residential and commercial localities in {loc.name}, {loc.state}.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => navigate(`/direct-contact?service=${encodeURIComponent(svc.slug)}&city=${encodeURIComponent(loc.slug)}`)}
              className="inline-flex items-center gap-2 bg-amber-500 text-white px-7 py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20"
            >
              View Verified {svc.name} Contacts · ₹49 <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate(`/services/${svc.slug}/hire`)}
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-7 py-4 rounded-xl font-bold text-base sm:text-lg hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-500/20"
            >
              Book in {loc.name} <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <main className="container mx-auto px-4 max-w-5xl py-12">

        {/* AI DIRECT ANSWER FACT BOX (GEO / AEO Engine) */}
        <section className="mb-10 bg-gradient-to-br from-emerald-50 via-white to-blue-50 border border-emerald-200 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>AI Overview & Local Service Fact Sheet — {loc.name}</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
            <div className="bg-white p-4 rounded-xl border border-emerald-100">
              <span className="text-xs text-slate-500 font-semibold block mb-1">Standard Rate</span>
              <span className="text-lg font-black text-slate-900">From ₹{minFare}</span>
              <span className="text-[11px] text-slate-500 block mt-0.5">Doorstep Inspection</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-emerald-100">
              <span className="text-xs text-slate-500 font-semibold block mb-1">Arrival SLA</span>
              <span className="text-lg font-black text-emerald-700">45-60 Mins</span>
              <span className="text-[11px] text-slate-500 block mt-0.5">Across {loc.name}</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-emerald-100">
              <span className="text-xs text-slate-500 font-semibold block mb-1">Direct Unlock</span>
              <span className="text-lg font-black text-blue-700">₹49 Only</span>
              <span className="text-[11px] text-slate-500 block mt-0.5">10 Verified Phones</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-emerald-100">
              <span className="text-xs text-slate-500 font-semibold block mb-1">Commission</span>
              <span className="text-lg font-black text-purple-700">0% Cut</span>
              <span className="text-[11px] text-slate-500 block mt-0.5">Worker Keeps 100%</span>
            </div>
          </div>
        </section>

        {/* Live Verified Local Technician Preview (data-nosnippet) */}
        <section data-nosnippet className="mb-10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Verified {svc.name} Professionals in {loc.name}
            </h2>
            <Link
              to={`/direct-contact?service=${encodeURIComponent(svc.slug)}&city=${encodeURIComponent(loc.slug)}`}
              className="text-sm font-bold text-emerald-700 hover:underline"
            >
              Open Full {loc.name} Directory →
            </Link>
          </div>

          {loadingPreviews ? (
            <div className="grid sm:grid-cols-3 gap-4">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-32 bg-slate-100 rounded-2xl animate-pulse border border-slate-200" />
              ))}
            </div>
          ) : livePreviews.length > 0 ? (
            <div className="grid sm:grid-cols-3 gap-4">
              {livePreviews.map((w) => (
                <div key={w.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-bold text-slate-900 text-base truncate">{w.name}</h3>
                      {w.status === 'Aadhaar Verified' && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0">
                          <BadgeCheck className="w-3 h-3" /> KYC
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600">{w.jobType} · {w.experience}</p>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1 truncate">
                      <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      {w.area || loc.name}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-slate-700">
                      <Lock className="w-3 h-3 text-amber-600" />
                      {w.phoneMasked || '98XXXXXX01'}
                    </span>
                    <Link
                      to={`/direct-contact?service=${encodeURIComponent(svc.slug)}&city=${encodeURIComponent(loc.slug)}`}
                      className="text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-lg"
                    >
                      Unlock · ₹49
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base mb-1">
                  Request Verified {svc.name} Availability in {loc.name}
                </h3>
                <p className="text-sm text-slate-600">
                  Live local technician supply in {loc.name} is being updated. Message our dispatch desk on WhatsApp at zero cost to check immediate availability.
                </p>
              </div>
              <a
                href={`https://wa.me/919331488999?text=${encodeURIComponent(`Hi MetroMitra, I need a verified ${svc.name} in ${loc.name}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-5 py-3 rounded-xl"
              >
                <MessageSquare className="w-4 h-4" /> Free WhatsApp Check
              </a>
            </div>
          )}
        </section>

        {/* ₹49 Direct Contact Banner — Zero Broker / Hire Direct */}
        <div className="mb-10">
          <DirectContactBanner
            serviceName={svc.name}
            cityName={loc.name}
            serviceSlug={svc.slug}
            citySlug={loc.slug}
            variant="default"
          />
        </div>

        {/* Local Context */}
        {loc.context && (
          <section className="mb-10">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">About {svc.name} in {loc.name}</h2>
              <p className="text-slate-600 leading-relaxed">{loc.context}</p>
            </div>
          </section>
        )}

        {/* Service in this location */}
        <section className="mb-10">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">{svc.name} Service Details in {loc.name}</h2>
            <p className="text-slate-600 leading-relaxed mb-6">{svc.longDescription || svc.description}</p>
            {svc.whatThisCovers && (
              <ul className="space-y-2">
                {svc.whatThisCovers.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-700 text-sm">
                    <span className="text-emerald-500 mt-0.5">✓</span> {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* HYPER-LOCAL FAQ ACCORDION (AEO Structured Answer Engine) */}
        <section className="mb-10 bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Frequently Asked Questions in {loc.name}</h2>
          <div className="space-y-4">
            {faqs.map((f, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full text-left p-4 bg-slate-50 hover:bg-slate-100 transition-colors flex items-center justify-between font-semibold text-slate-900 text-base"
                  >
                    <span>{f.q}</span>
                    <span className="text-emerald-600 font-bold ml-4">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="p-4 bg-white text-slate-600 text-sm leading-relaxed border-t border-slate-200">
                      {f.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="mb-10 bg-emerald-600 text-white rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold mb-1">Book {svc.name} in {loc.name}</h2>
            <p className="text-emerald-100 text-sm">Instant doorstep technician dispatch with guaranteed pricing.</p>
          </div>
          <button
            onClick={() => navigate(`/services/${svc.slug}/hire`)}
            className="shrink-0 bg-white text-emerald-700 px-6 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-colors shadow"
          >
            Book Now
          </button>
        </section>

        {/* Related & Internal Siloing */}
        <section className="pt-8 border-t border-slate-200">
          <div className="mb-6 flex items-center justify-between">
            <Link to={`/services/${svc.slug}`} className="text-emerald-600 hover:underline font-semibold text-sm">
              ← All {svc.name} Hubs
            </Link>
            <Link to={`/jobs/${getRoleSlugForService(svc.slug)}/${loc.slug}`} className="text-blue-600 hover:underline font-semibold text-sm">
              Daily {svc.name} Jobs in {loc.name} →
            </Link>
          </div>
          <RelatedServices audience="individual" basePath="/services" currentSlug={svc.slug} max={4} title={`Other Home Services in ${loc.name}`} />
        </section>
      </main>
    </>
  );
}





