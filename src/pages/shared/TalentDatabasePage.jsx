import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Search,
  MapPin,
  ShieldCheck,
  Users,
  Filter,
  ChevronLeft,
  ChevronRight,
  PhoneCall,
  X,
  CheckCircle2,
  Briefcase,
  Sparkles,
} from 'lucide-react';
import { useCity } from '../../context/CityContext';

const API_BASE =
  (typeof import.meta !== 'undefined' &&
    (import.meta.env?.VITE_API_URL || import.meta.env?.VITE_API_BASE)) ||
  'https://api.gomytruck.com/api/v1';

const BASE_URL = 'https://metromitra.com';

function slugToTitle(slug) {
  if (!slug) return '';
  return slug
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function getBadgeStyle(status) {
  switch (status) {
    case 'KYC_VERIFIED':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'PAYROLL_ACTIVE':
      return 'bg-sky-50 text-sky-700 border-sky-200';
    case 'DOCS_SUBMITTED':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    default:
      return 'bg-slate-100 text-slate-600 border-slate-200';
  }
}

export default function TalentDatabasePage() {
  const { state: stateParam, city: cityParam, category: categoryParam } = useParams();
  const navigate = useNavigate();
  const { currentCity } = useCity();

  const [facets, setFacets] = useState({
    total: 0,
    verifiedTotal: 0,
    states: [],
    cities: [],
    categories: [],
  });
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [verifiedCount, setVerifiedCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [indexable, setIndexable] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedState, setSelectedState] = useState(stateParam || 'all');
  const [selectedCity, setSelectedCity] = useState(cityParam || 'all');
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'all');
  const [verificationFilter, setVerificationFilter] = useState('ALL');
  const [searchInput, setSearchInput] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [page, setPage] = useState(1);

  const [modalProfile, setModalProfile] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formState, setFormState] = useState({
    requesterName: '',
    requesterPhone: '',
    companyName: '',
    workersNeeded: '1',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    setSelectedState(stateParam || 'all');
    setSelectedCity(cityParam || 'all');
    setSelectedCategory(categoryParam || 'all');
    setPage(1);
  }, [stateParam, cityParam, categoryParam]);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_BASE}/talent/facets`)
      .then((r) => r.json())
      .then((json) => {
        if (!cancelled && json?.success && json.data) {
          setFacets(json.data);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const fetchTalent = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const qs = new URLSearchParams();
      if (selectedState && selectedState !== 'all') qs.set('state', selectedState);
      if (selectedCity && selectedCity !== 'all') qs.set('city', selectedCity);
      if (selectedCategory && selectedCategory !== 'all') qs.set('category', selectedCategory);
      if (verificationFilter && verificationFilter !== 'ALL') {
        qs.set('verificationStatus', verificationFilter);
      }
      if (activeSearch) qs.set('search', activeSearch);
      qs.set('page', String(page));
      qs.set('limit', '18');

      const resp = await fetch(`${API_BASE}/talent?${qs.toString()}`);
      const json = await resp.json();
      if (!resp.ok || !json?.success) {
        throw new Error(json?.message || 'Unable to load talent directory.');
      }
      setItems(json.data.items || []);
      setTotal(json.data.total || 0);
      setVerifiedCount(json.data.verifiedCount || 0);
      setTotalPages(json.data.totalPages || 1);
      setIndexable(Boolean(json.data.indexable || (!stateParam && !cityParam)));
    } catch (err) {
      setError(err?.message || 'Could not fetch workforce profiles right now.');
    } finally {
      setLoading(false);
    }
  }, [selectedState, selectedCity, selectedCategory, verificationFilter, activeSearch, page, stateParam, cityParam]);

  useEffect(() => {
    fetchTalent();
  }, [fetchTalent]);

  const filteredCityOptions = useMemo(() => {
    if (!selectedState || selectedState === 'all') return facets.cities || [];
    return (facets.cities || []).filter((c) => c.stateSlug === selectedState);
  }, [facets.cities, selectedState]);

  const handleStateChange = (nextState) => {
    setSelectedState(nextState);
    setSelectedCity('all');
    setPage(1);
    if (nextState === 'all') navigate('/talent-database');
  };

  const handleCityChange = (nextCity) => {
    setSelectedCity(nextCity);
    setPage(1);
    if (nextCity !== 'all' && selectedState !== 'all') {
      navigate(`/talent-database/${selectedState}/${nextCity}`);
    } else if (nextCity !== 'all') {
      const match = (facets.cities || []).find((c) => c.citySlug === nextCity);
      if (match) navigate(`/talent-database/${match.stateSlug}/${match.citySlug}`);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setActiveSearch(searchInput.trim());
    setPage(1);
  };

  const openCallbackModal = (profile = null) => {
    setModalProfile(profile);
    setIsModalOpen(true);
    setSubmitMessage('');
    setSubmitError('');
    setFormState({
      requesterName: '',
      requesterPhone: '',
      companyName: '',
      workersNeeded: '1',
      notes: '',
    });
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    setSubmitMessage('');
    try {
      const resp = await fetch(`${API_BASE}/talent/inquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formState,
          workersNeeded: Number(formState.workersNeeded) || 1,
          city: modalProfile?.city || (selectedCity !== 'all' ? slugToTitle(selectedCity) : ''),
          state: modalProfile?.state || (selectedState !== 'all' ? slugToTitle(selectedState) : ''),
          category:
            modalProfile?.primaryCategory ||
            (selectedCategory !== 'all' ? slugToTitle(selectedCategory) : ''),
          talentId: modalProfile?.talentId || undefined,
        }),
      });
      const json = await resp.json();
      if (!resp.ok || !json?.success) {
        throw new Error(json?.message || 'Failed to submit callback request.');
      }
      setSubmitMessage(
        json.data?.message || 'Callback request received. Our team will reach out shortly.',
      );
    } catch (err) {
      setSubmitError(err?.message || 'Could not submit request.');
    } finally {
      setSubmitting(false);
    }
  };

  const locationLabel = cityParam
    ? `${slugToTitle(cityParam)}, ${slugToTitle(stateParam)}`
    : stateParam
      ? slugToTitle(stateParam)
      : 'India';
  const categoryLabel = categoryParam ? slugToTitle(categoryParam) : '';

  const pageTitle = categoryLabel
    ? `${categoryLabel} Talent Directory in ${locationLabel} | Metro Mitra`
    : cityParam
      ? `Verified Workforce & Talent Directory in ${locationLabel} | Metro Mitra`
      : 'Unified Talent Directory — Verified Skilled Workers Across India | Metro Mitra';

  const pageDesc = `Browse privacy-protected, verified ${categoryLabel || 'skilled workforce'} profiles in ${locationLabel}. Filter by state, city, trade, and verification status, then request a direct hiring callback.`;

  const canonicalPath = categoryParam
    ? `/talent-database/${stateParam}/${cityParam}/${categoryParam}`
    : cityParam
      ? `/talent-database/${stateParam}/${cityParam}`
      : '/talent-database';
  const canonicalUrl = `${BASE_URL}${canonicalPath}`;

  const suggestedCitySlug = currentCity?.slug;
  const suggestedCityMatch = suggestedCitySlug
    ? (facets.cities || []).find((c) => c.citySlug === suggestedCitySlug)
    : null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Talent Directory',
            item: `${BASE_URL}/talent-database`,
          },
          ...(cityParam
            ? [
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: locationLabel,
                  item: `${BASE_URL}/talent-database/${stateParam}/${cityParam}`,
                },
              ]
            : []),
        ],
      },
      {
        '@type': 'EmploymentAgency',
        name: 'Metro Mitra Workforce Network',
        url: canonicalUrl,
        areaServed: locationLabel,
      },
      {
        '@type': 'ItemList',
        name: `${categoryLabel || 'Workforce'} Profiles in ${locationLabel}`,
        numberOfItems: total,
        itemListElement: items.slice(0, 12).map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${item.displayName} — ${item.primaryCategory} (${item.city}, ${item.state})`,
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20 pb-16">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta name="robots" content={indexable ? 'index, follow' : 'noindex, follow'} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-300 mb-3">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link to="/talent-database" className="hover:underline">Talent Directory</Link>
            {cityParam && (
              <>
                <span>/</span>
                <span className="text-white">{locationLabel}</span>
              </>
            )}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-bold mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                Privacy-Protected First-Party Workforce Pool
              </span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
                {categoryLabel
                  ? `${categoryLabel} in ${locationLabel}`
                  : cityParam
                    ? `Talent Directory — ${locationLabel}`
                    : 'Verified Talent Directory'}
              </h1>
              <p className="text-slate-300 mt-2 max-w-2xl text-sm sm:text-base">
                Explore active, deduplicated workers and skilled technicians across India. Contact details remain masked for candidate privacy — request a callback to hire directly.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="bg-white/10 backdrop-blur border border-white/15 rounded-xl px-4 py-3">
                <div className="text-2xl font-black">{facets.total.toLocaleString('en-IN')}</div>
                <div className="text-xs text-slate-300">Active Profiles</div>
              </div>
              <div className="bg-emerald-500/20 backdrop-blur border border-emerald-400/30 rounded-xl px-4 py-3">
                <div className="text-2xl font-black text-emerald-300">
                  {facets.verifiedTotal.toLocaleString('en-IN')}
                </div>
                <div className="text-xs text-emerald-100">KYC / Payroll Verified</div>
              </div>
              <button
                type="button"
                onClick={() => openCallbackModal(null)}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-5 py-3 rounded-xl text-sm flex items-center gap-2 transition cursor-pointer"
              >
                <PhoneCall className="w-4 h-4" />
                Request Bulk Callback
              </button>
            </div>
          </div>

          {!cityParam && suggestedCityMatch && (
            <div className="mt-5 inline-flex flex-wrap items-center gap-2 bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>
                Browsing from <strong>{suggestedCityMatch.city}</strong>?
              </span>
              <Link
                to={`/talent-database/${suggestedCityMatch.stateSlug}/${suggestedCityMatch.citySlug}`}
                className="text-emerald-300 font-bold underline hover:text-emerald-200"
              >
                View {suggestedCityMatch.count} profiles in {suggestedCityMatch.city} →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 -mt-5">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 sm:p-5">
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3">
            <div className="lg:col-span-2 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search skill, city, or name..."
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <select
              value={selectedState}
              onChange={(e) => handleStateChange(e.target.value)}
              className="py-2.5 px-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Filter by state"
            >
              <option value="all">All States</option>
              {(facets.states || []).map((st) => (
                <option key={st.slug} value={st.slug}>
                  {st.name} ({st.count})
                </option>
              ))}
            </select>

            <select
              value={selectedCity}
              onChange={(e) => handleCityChange(e.target.value)}
              className="py-2.5 px-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Filter by city"
            >
              <option value="all">All Cities</option>
              {filteredCityOptions.map((c) => (
                <option key={`${c.stateSlug}-${c.citySlug}`} value={c.citySlug}>
                  {c.city} ({c.count})
                </option>
              ))}
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setPage(1);
              }}
              className="py-2.5 px-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Filter by category"
            >
              <option value="all">All Categories</option>
              {(facets.categories || []).map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name} ({cat.count})
                </option>
              ))}
            </select>

            <select
              value={verificationFilter}
              onChange={(e) => {
                setVerificationFilter(e.target.value);
                setPage(1);
              }}
              className="py-2.5 px-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Filter by verification status"
            >
              <option value="ALL">All Statuses</option>
              <option value="KYC_VERIFIED">KYC Verified</option>
              <option value="PAYROLL_ACTIVE">Verified & Active</option>
              <option value="DOCS_SUBMITTED">Docs Submitted</option>
              <option value="UNVERIFIED">Registered</option>
            </select>
          </form>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-emerald-600" />
              <span>
                Showing <strong>{items.length}</strong> of <strong>{total}</strong> matching profiles ({verifiedCount} verified)
              </span>
            </div>
            {(selectedState !== 'all' || selectedCity !== 'all' || selectedCategory !== 'all' || verificationFilter !== 'ALL' || activeSearch) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedState('all');
                  setSelectedCity('all');
                  setSelectedCategory('all');
                  setVerificationFilter('ALL');
                  setSearchInput('');
                  setActiveSearch('');
                  setPage(1);
                  navigate('/talent-database');
                }}
                className="text-emerald-700 font-bold hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 mt-8">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 p-5 animate-pulse h-48" />
            ))}
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center text-red-700 text-sm">
            {error}
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
            <Users className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-slate-800">No profiles match these filters</h2>
            <p className="text-sm text-slate-500 mt-1">
              Request a callback and our hiring desk will source verified staff in your selected location.
            </p>
            <button
              type="button"
              onClick={() => openCallbackModal(null)}
              className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm cursor-pointer"
            >
              Request Sourcing Callback
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((person) => (
              <article
                key={person.talentId}
                className="bg-white rounded-2xl border border-slate-200 hover:border-emerald-300 hover:shadow-md transition p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-base font-black text-slate-900">{person.displayName}</h2>
                      <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1 mt-0.5">
                        <Briefcase className="w-3.5 h-3.5" />
                        {person.primaryCategory}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border shrink-0 ${getBadgeStyle(person.verificationStatus)}`}
                    >
                      {person.verificationLabel}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-600">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>
                      {person.city !== 'Unspecified' ? person.city : 'India'}
                      {person.state !== 'Unspecified' ? `, ${person.state}` : ''}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(person.categories || []).slice(0, 3).map((cat) => (
                      <span
                        key={cat}
                        className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                    {person.availabilityStatus}
                  </span>
                  <button
                    type="button"
                    onClick={() => openCallbackModal(person)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-emerald-600 text-white text-xs font-bold transition cursor-pointer"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    Request Callback
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold disabled:opacity-40 flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Prev
            </button>
            <span className="text-sm text-slate-600 font-medium">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold disabled:opacity-40 flex items-center gap-1 cursor-pointer"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>

      {/* Popular Cities */}
      {(facets.cities || []).filter((c) => c.indexable).length > 0 && (
        <section className="max-w-7xl mx-auto px-4 mt-14">
          <h2 className="text-xl font-black text-slate-900 mb-4">Active City Talent Hubs</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {facets.cities
              .filter((c) => c.indexable)
              .slice(0, 20)
              .map((c) => (
                <Link
                  key={`${c.stateSlug}-${c.citySlug}`}
                  to={`/talent-database/${c.stateSlug}/${c.citySlug}`}
                  className="bg-white border border-slate-200 hover:border-emerald-400 rounded-xl px-4 py-3 flex items-center justify-between text-xs font-bold text-slate-800 transition"
                >
                  <span className="truncate">{c.city}</span>
                  <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full ml-2">
                    {c.count}
                  </span>
                </Link>
              ))}
          </div>
        </section>
      )}

      {/* Callback Modal */}
      {isModalOpen ? (
        <div className="fixed inset-0 z-[200] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                setModalProfile(null);
                setSubmitMessage('');
                setSubmitError('');
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-black text-slate-900">Request Hiring Callback</h3>
            <p className="text-xs text-slate-500 mt-1">
              {modalProfile?.talentId
                ? `Inquiring about ${modalProfile.displayName} (${modalProfile.primaryCategory}, ${modalProfile.city}).`
                : 'Share your manpower requirement — our team connects you with verified candidates.'}
            </p>

            {submitMessage ? (
              <div className="mt-5 bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-emerald-800 text-sm flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Request Received</div>
                  <p className="mt-0.5 text-xs">{submitMessage}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="mt-4 space-y-3">
                <input
                  required
                  type="text"
                  placeholder="Your Name *"
                  value={formState.requesterName}
                  onChange={(e) => setFormState((s) => ({ ...s, requesterName: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  required
                  type="tel"
                  placeholder="10-digit Mobile Number *"
                  value={formState.requesterPhone}
                  onChange={(e) => setFormState((s) => ({ ...s, requesterPhone: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  type="text"
                  placeholder="Company / Site Name (optional)"
                  value={formState.companyName}
                  onChange={(e) => setFormState((s) => ({ ...s, companyName: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  type="number"
                  min="1"
                  max="500"
                  placeholder="Workers Needed"
                  value={formState.workersNeeded}
                  onChange={(e) => setFormState((s) => ({ ...s, workersNeeded: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <textarea
                  rows={2}
                  placeholder="Shift / requirement details (optional)"
                  value={formState.notes}
                  onChange={(e) => setFormState((s) => ({ ...s, notes: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                {submitError && <p className="text-xs text-red-600 font-medium">{submitError}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-black py-2.5 rounded-xl text-sm cursor-pointer"
                >
                  {submitting ? 'Submitting...' : 'Submit Callback Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
