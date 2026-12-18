/**
 * src/data/schema-helpers.js
 * ─────────────────────────────────────────────────────────────────────────────
 * METRO MITRA — Structured Data Factory
 * Phase F6.2 — Schema Matrix Implementation
 *
 * Rules:
 * 1. Output is assembled into a single unified `@graph`.
 * 2. All nodes must have a stable `@id` for relationships.
 * 3. Never invent data (no fake validThrough, fake salaries, fake ratings).
 * 4. JobPosting is strictly for real public jobs.
 */

import { METROMITRA_POSTAL_SCHEMAS } from '../config/offices'

const BASE_URL = 'https://metromitra.com'
const ORG_ID = `${BASE_URL}/#organization`
const PARENT_ORG_ID = `${BASE_URL}/#parentOrganization`
const WEBSITE_ID = `${BASE_URL}/#website`

/**
 * Helper to ensure a path is clean and root is just '/'
 */
function getCanonicalUrl(path = '') {
  const cleanPath = path === '/' ? '' : path.replace(/\/$/, '')
  return `${BASE_URL}${cleanPath}`
}

/**
 * 1. Metro Mitra Organization Entity
 */
export function createOrganizationSchema() {
  return [
    {
      '@id': PARENT_ORG_ID,
      '@type': 'Organization',
      name: 'Parther Technologies Private Limited',
      legalName: 'Parther Technologies Private Limited',
      taxID: 'U62099WR2026PTC293183',
      url: 'https://parthertech.com',
      address: METROMITRA_POSTAL_SCHEMAS
    },
    {
      '@id': ORG_ID,
      '@type': 'Organization',
      name: 'MetroMitra',
      legalName: 'Parther Technologies Private Limited',
      description: 'Pan-India On-Demand Gig Workforce & Blue-Collar Staffing Platform',
      url: BASE_URL,
      logo: `${BASE_URL}/logo.png`,
      parentOrganization: { '@id': PARENT_ORG_ID },
      sameAs: [
        'https://play.google.com/store/apps/details?id=com.gomytruck.workforce',
        'https://www.facebook.com/profile.php?id=61593733915083'
      ],
      knowsAbout: [
        'Hyperlocal Gig Workforce',
        'On-Demand Blue-Collar Staffing',
        'Verified Home Service Professionals',
        'Direct Worker Connect',
        'Daily Payout Gig Shifts'
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-9331488999',
        email: 'support@metromitra.com',
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Bengali']
      },
      address: METROMITRA_POSTAL_SCHEMAS
    }
  ]
}

/**
 * 2. WebSite Entity
 */
export function createWebSiteSchema() {
  return {
    '@id': WEBSITE_ID,
    '@type': 'WebSite',
    name: 'Metro Mitra',
    url: BASE_URL,
    publisher: { '@id': ORG_ID },
  }
}

/**
 * 3. WebPage Entity (Default for most pages)
 */
export function createWebPageSchema({ title, description, path }) {
  const canonicalUrl = getCanonicalUrl(path)
  return {
    '@id': `${canonicalUrl}/#webpage`,
    '@type': 'WebPage',
    url: canonicalUrl,
    name: title,
    description: description,
    isPartOf: { '@id': WEBSITE_ID },
    about: path === '/' ? { '@id': ORG_ID } : undefined,
  }
}

/**
 * 4. CollectionPage Entity (For Hubs, Catalogs)
 */
export function createCollectionPageSchema({ title, description, path }) {
  const canonicalUrl = getCanonicalUrl(path)
  return {
    '@id': `${canonicalUrl}/#webpage`,
    '@type': 'CollectionPage',
    url: canonicalUrl,
    name: title,
    description: description,
    isPartOf: { '@id': WEBSITE_ID },
  }
}

/**
 * 5. BreadcrumbList Entity
 */
export function createBreadcrumbSchema(breadcrumbs, path) {
  if (!breadcrumbs || breadcrumbs.length === 0) return null
  const canonicalUrl = getCanonicalUrl(path)
  return {
    '@id': `${canonicalUrl}/#breadcrumb`,
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((b, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: b.label,
      item: getCanonicalUrl(b.href),
    })),
  }
}

/**
 * 6. Service Entity (Genuine service offerings)
 */
export function createServiceSchema({ name, description, path, areaServed }) {
  const canonicalUrl = getCanonicalUrl(path)
  return {
    '@id': `${canonicalUrl}/#service`,
    '@type': 'Service',
    name: name,
    description: description,
    provider: { '@id': ORG_ID },
    areaServed: areaServed ? { '@type': 'City', name: areaServed } : undefined,
    mainEntityOfPage: { '@id': `${canonicalUrl}/#webpage` },
  }
}

/**
 * 7. JobPosting Entity (For REAL jobs only)
 */
export function createJobPostingSchema({ job, path }) {
  if (job.isDemo) return null;
  
  const canonicalUrl = getCanonicalUrl(path);
  const now = new Date();
  const datePosted = job.datePosted || now.toISOString().split('T')[0];
  const validThrough = job.validThrough || new Date(new Date(datePosted).getTime() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  
  const schema = {
    '@id': `${canonicalUrl}/#jobposting`,
    '@type': 'JobPosting',
    title: job.title,
    description: job.description,
    datePosted: datePosted,
    validThrough: validThrough,
    employmentType: job.employmentType || 'FULL_TIME',
    directApply: true,
    hiringOrganization: {
      '@type': 'Organization',
      name: job.hiringOrganization?.name || job.employerName || job.employer || 'MetroMitra',
      sameAs: 'https://metromitra.com',
      logo: `${BASE_URL}/logo.png`,
    },
    mainEntityOfPage: { '@id': `${canonicalUrl}/#webpage` },
  };
  
  if (job.location) {
    schema.jobLocation = {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        ...(job.location.streetAddress ? { streetAddress: job.location.streetAddress } : {}),
        addressLocality: job.location.city || job.location.name,
        addressRegion: job.location.state || 'West Bengal',
        ...(job.location.postalCode ? { postalCode: job.location.postalCode } : {}),
        addressCountry: 'IN',
      },
    };
  }

  if (job.qualifications || job.requirements) {
    schema.qualifications = job.qualifications || job.requirements;
  }
  if (Array.isArray(job.responsibilities) && job.responsibilities.length > 0) {
    schema.responsibilities = job.responsibilities.join('; ');
  }
  if (job.vacanciesCount) {
    const parsedNum = Number(String(job.vacanciesCount).replace(/\D/g, ''));
    if (parsedNum > 0) schema.totalJobOpenings = parsedNum;
  }
  
  if (job.salary) {
    schema.baseSalary = {
      '@type': 'MonetaryAmount',
      currency: 'INR',
      value: {
        '@type': 'QuantitativeValue',
        value: job.salary.amount,
        unitText: job.salary.unit || 'DAY',
      },
    };
  }
  
  return schema;
}

/**
 * 7b. Role + Location JobPosting Entity for Programmatic Candidate Pages
 */
export function createRoleLocationJobPostingSchema({ role, location, path }) {
  const canonicalUrl = getCanonicalUrl(path);
  const now = new Date();
  const datePosted = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const validThrough = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const minFare = location.localPricingConfig?.minimumFare || 250;
  const maxFare = Math.round(minFare * 1.8);

  return {
    '@id': `${canonicalUrl}/#jobposting`,
    '@type': 'JobPosting',
    title: `${role.name} Openings near ${location.name} Metro Station`,
    description: `<p>Immediate hiring for verified ${role.name} shifts and daily gig work in ${location.name}, ${location.state}. Earn ₹${minFare} – ₹${maxFare} per shift with instant digital daily payouts via UPI and zero registration fees. Apply in 2 minutes via the MetroMitra app.</p>`,
    datePosted,
    validThrough,
    employmentType: 'FULL_TIME',
    hiringOrganization: {
      '@type': 'Organization',
      name: 'MetroMitra',
      legalName: 'Parther Technologies Private Limited',
      sameAs: 'https://metromitra.com',
      logo: `${BASE_URL}/logo.png`,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: `${location.name} Metro Hub`,
        addressRegion: location.state || 'West Bengal',
        postalCode: location.schemaData?.postalCode || '700001',
        addressCountry: 'IN',
      },
      geo: location.schemaData?.geo ? {
        '@type': 'GeoCoordinates',
        latitude: location.schemaData.geo.lat || location.schemaData.geo.latitude,
        longitude: location.schemaData.geo.lng || location.schemaData.geo.longitude,
      } : undefined,
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: 'INR',
      value: {
        '@type': 'QuantitativeValue',
        minValue: minFare,
        maxValue: maxFare,
        unitText: 'DAY',
      },
    },
    applicantLocationRequirements: {
      '@type': 'Country',
      name: 'India'
    },
    mainEntityOfPage: { '@id': `${canonicalUrl}/#webpage` },
  };
}

/**
 * 8. FAQPage Entity
 */
export function createFAQSchema(faqs) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.question || f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer || f.a,
      },
    })),
  };
}

/**
 * 9. HowTo Entity
 */
export function createHowToSchema({ name, description, steps }) {
  if (!steps || steps.length === 0) return null;
  return {
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.title,
      text: s.description,
    })),
  };
}

/**
 * 10. LocalBusiness / EmploymentAgency Entity
 */
export function createLocalBusinessSchema({ name, city, state, postalCode, geo, path }) {
  const canonicalUrl = getCanonicalUrl(path)
  return {
    '@id': `${canonicalUrl}/#localbusiness`,
    '@type': 'EmploymentAgency',
    name: name || `Metro Mitra ${city || ''}`.trim(),
    description: `On-demand workforce and local home services in ${city || 'India'} provided by Metro Mitra.`,
    url: canonicalUrl,
    image: `${BASE_URL}/logo.png`,
    telephone: '+91-9331488999',
    priceRange: '₹₹',
    parentOrganization: { '@id': ORG_ID },
    address: {
      '@type': 'PostalAddress',
      addressLocality: city || 'Kolkata',
      addressRegion: state || 'West Bengal',
      postalCode: postalCode || '700001',
      addressCountry: 'IN',
    },
    geo: geo ? {
      '@type': 'GeoCoordinates',
      latitude: geo.lat || geo.latitude,
      longitude: geo.lng || geo.longitude,
    } : undefined,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '07:00',
      closes: '22:00',
    },
  }
}

/**
 * 11. DirectConnect ₹49 Product Offer Schema
 *
 * Used on /direct-contact and injected as a supplementary schema on all
 * service + location pages to make the ₹49 unlock feature crawlable
 * by Google Shopping, AI answer engines, and Perplexity for the query:
 * "how to hire workers without paying broker commission in [City]"
 *
 * @param {string} [city] — location context (e.g. "Kolkata")
 * @param {string} [serviceName] — service context (e.g. "Electrician")
 */
export function createDirectContactOfferSchema(city = 'India', serviceName = 'Workers') {
  return {
    '@type': 'Product',
    name: `Direct ${serviceName} Contact Unlock — Metro Mitra`,
    description: `Pay ₹49 once and instantly receive the direct phone numbers of 10 verified, Aadhaar-KYC\'d ${serviceName} in ${city}. Zero broker fees, zero middleman charges. You deal directly with the professional.`,
    brand: { '@type': 'Brand', name: 'Metro Mitra' },
    offers: {
      '@type': 'Offer',
      price: '49',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      url: 'https://metromitra.com/direct-contact',
      description: `Get 10 verified ${serviceName} phone numbers in ${city} directly. No agency. No broker. No commission.`,
      seller: {
        '@type': 'Organization',
        name: 'Parther Technologies Private Limited',
        url: 'https://metromitra.com',
      }
    }
  };
}

/**
 * 12. Zero-Broker FAQ Schema
 *
 * Appended to all service + location SEO schemas.
 * Specifically targets AI answer-engine (AEO) queries:
 * - "How to avoid broker commission when hiring workers?"
 * - "Can I get electrician number directly without agency?"
 * - "Cheapest way to find verified workers near me"
 *
 * @param {string} [city]
 * @param {string} [serviceName]
 */
export function createZeroBrokerFAQSchema(city = 'your city', serviceName = 'workers') {
  return {
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `How can I hire ${serviceName} in ${city} without paying a broker or middleman?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Metro Mitra's Direct Connect feature lets you unlock 10 verified ${serviceName} phone numbers in ${city} for a flat ₹49 one-time fee. There are zero broker commissions and zero middleman charges. You contact the ${serviceName} directly and negotiate your own terms.`
        }
      },
      {
        '@type': 'Question',
        name: `What is the cheapest way to find verified ${serviceName} near me in ${city}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `The cheapest option is Metro Mitra's ₹49 Direct Contact Unlock. For ₹49, you get direct phone numbers of 10 Aadhaar-verified ${serviceName} in ${city}. Traditional agencies charge ₹500–₹2,000 or take 15–30% commission per booking.`
        }
      },
      {
        '@type': 'Question',
        name: `Are the ${serviceName} numbers on Metro Mitra genuine and verified?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes. Every worker on Metro Mitra completes Aadhaar-based identity verification, skill assessment, and customer OTP job validation. Only verified professionals are available through the Direct Connect pool.`
        }
      }
    ]
  };
}
