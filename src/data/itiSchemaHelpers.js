/**
 * src/data/itiSchemaHelpers.js
 * ─────────────────────────────────────────────────────────────────────────────
 * METRO MITRA — Production JSON-LD Schema Factory for ITI Demand & Worker Supply
 *
 * Strictly implements the Dual JSON-LD @graph templates specified for MMT:
 * 1. Hirer Demand Pages (/hire/iti-...): Service + EmploymentAgency/LocalBusiness + BreadcrumbList + FAQPage
 * 2. Worker Supply Pages (/jobs/iti-...): JobPosting (unlocks Google for Jobs + Google Indexing API) + MobileApplication + BreadcrumbList + FAQPage
 */

import {
  createOrganizationSchema,
  createWebSiteSchema,
  createBreadcrumbSchema,
  createFAQSchema,
} from './schema-helpers.js';

const BASE_URL = 'https://metromitra.com';
const ORG_ID = `${BASE_URL}/#organization`;
const WEBSITE_ID = `${BASE_URL}/#website`;

/**
 * MobileApplication entity shared across MMT worker & hirer pages (App Pack Signal)
 */
export function createMetroMitraAppSchema() {
  return {
    '@id': `${BASE_URL}/#mobileapp`,
    '@type': 'MobileApplication',
    name: 'Metro Mitra',
    operatingSystem: 'ANDROID',
    applicationCategory: 'BusinessApplication',
    downloadUrl: 'https://play.google.com/store/apps/details?id=com.gomytruck.workforce',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
  };
}

/**
 * Truncate meta titles cleanly to <= 60 characters as required by technical SEO guidelines.
 */
export function formatITIMetaTitle(rawTitle) {
  if (!rawTitle) return 'Metro Mitra — Hire ITI Workers & Direct Jobs';
  if (rawTitle.length <= 60) return rawTitle;
  // Cleanly shorten without clipping mid-word
  const shortened = rawTitle
    .replace(' Directly | ₹0 Brokerage', ' | ₹0 Brokerage')
    .replace(' | No Consultancy – MMT', ' – MMT')
    .replace(' | ₹0 Brokerage – MMT', ' | ₹0 Fee – MMT');
  if (shortened.length <= 60) return shortened;
  const trimmed = shortened.slice(0, 54).replace(/\s+\S*$/, '').trim();
  return `${trimmed} – MMT`;
}

/**
 * Format meta descriptions strictly around 145–155 chars.
 */
export function formatITIMetaDesc(rawDesc) {
  if (!rawDesc) return 'Hire verified NCVT/SCVT ITI technicians directly with ₹0 brokerage on Metro Mitra.';
  if (rawDesc.length <= 158) return rawDesc;
  return `${rawDesc.slice(0, 152).trim()}...`;
}

/**
 * Hirer Demand Page Schema Graph (/hire/iti-...)
 */
export function buildITIDemandSchemaGraph({
  trade,
  cluster,
  canonicalPath,
  title,
  description,
  breadcrumbs,
  faqs,
}) {
  const canonicalUrl = `${BASE_URL}${canonicalPath}`;
  const locationName = cluster?.name || 'India';
  const stateName = cluster?.state || 'India';
  const estatesStr = cluster?.industrialEstates?.slice(0, 3).join(', ') || locationName;

  const serviceNode = {
    '@id': `${canonicalUrl}#service`,
    '@type': 'Service',
    name: `Direct Hire Verified ${trade.name} in ${locationName} (₹0 Brokerage)`,
    serviceType: `Zero-Brokerage ${trade.name} Direct Hiring`,
    provider: { '@id': ORG_ID },
    areaServed: [
      { '@type': 'City', name: cluster?.city || locationName },
      { '@type': 'AdministrativeArea', name: stateName },
    ],
    description: `Hire NCVT/SCVT certified ${trade.name} professionals in ${locationName} (${estatesStr}) with zero broker commission, Aadhaar + ITI verification, and direct worker phone access on Metro Mitra.`,
    offers: {
      '@type': 'Offer',
      price: '49',
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      areaServed: `${locationName}, ${stateName}, India`,
    },
  };

  const webPageNode = {
    '@id': `${canonicalUrl}#webpage`,
    '@type': 'WebPage',
    url: canonicalUrl,
    name: title,
    description,
    isPartOf: { '@id': WEBSITE_ID },
  };

  return [
    ...createOrganizationSchema(),
    createWebSiteSchema(),
    webPageNode,
    serviceNode,
    createMetroMitraAppSchema(),
    createBreadcrumbSchema(breadcrumbs, canonicalPath),
    createFAQSchema(faqs),
  ].filter(Boolean);
}

/**
 * Worker Job Supply Schema Graph (/jobs/iti-...)
 * Includes valid JobPosting schema for Google for Jobs & Google Indexing API eligibility.
 */
export function buildITIWorkerJobSchemaGraph({
  trade,
  cluster,
  stateWage,
  canonicalPath,
  title,
  description,
  breadcrumbs,
  faqs,
}) {
  const canonicalUrl = `${BASE_URL}${canonicalPath}`;
  const locationName = cluster?.name || 'India';
  const stateName = cluster?.state || stateWage?.stateName || 'India';
  const stateCode = stateWage?.stateCode || 'IN';
  const estatesStr = cluster?.industrialEstates?.slice(0, 3).join(', ') || locationName;

  const now = new Date();
  const datePosted = now.toISOString().split('T')[0];
  const validThrough = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const minMonthly = trade.monthlyMin || 16000;
  const maxMonthly = trade.monthlyMax || 28000;

  const jobPostingNode = {
    '@id': `${canonicalUrl}#jobposting`,
    '@type': 'JobPosting',
    title: `${trade.name} (NCVT/SCVT) – Direct Company Hire (${locationName})`,
    description: `Direct zero-brokerage hiring for verified ${trade.name} technicians in ${locationName} (${estatesStr}), ${stateName}. Monthly salary range ₹${minMonthly.toLocaleString('en-IN')} – ₹${maxMonthly.toLocaleString('en-IN')}. Zero consultancy fee — immediate onboarding with verified employers on Metro Mitra.`,
    datePosted,
    validThrough,
    employmentType: ['FULL_TIME', 'CONTRACTOR'],
    hiringOrganization: {
      '@type': 'Organization',
      name: 'Metro Mitra',
      sameAs: 'https://metromitra.com/',
      logo: `${BASE_URL}/logo.png`,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        streetAddress: cluster?.industrialEstates?.[0] || locationName,
        addressLocality: cluster?.city || locationName,
        addressRegion: stateCode,
        postalCode: cluster?.postalCode || '700001',
        addressCountry: 'IN',
      },
    },
    baseSalary: {
      '@type': 'MonetaryAmount',
      currency: 'INR',
      value: {
        '@type': 'QuantitativeValue',
        minValue: minMonthly,
        maxValue: maxMonthly,
        unitText: 'MONTH',
      },
    },
    qualifications: `ITI Certificate (${trade.certifications}) in ${trade.name}`,
    applicantLocationRequirements: {
      '@type': 'Country',
      name: 'India',
    },
    mainEntityOfPage: `${canonicalUrl}#webpage`,
  };

  const webPageNode = {
    '@id': `${canonicalUrl}#webpage`,
    '@type': 'WebPage',
    url: canonicalUrl,
    name: title,
    description,
    isPartOf: { '@id': WEBSITE_ID },
  };

  return [
    ...createOrganizationSchema(),
    createWebSiteSchema(),
    webPageNode,
    jobPostingNode,
    createMetroMitraAppSchema(),
    createBreadcrumbSchema(breadcrumbs, canonicalPath),
    createFAQSchema(faqs),
  ].filter(Boolean);
}
