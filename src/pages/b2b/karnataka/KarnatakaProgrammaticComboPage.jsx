import React from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../../../components/ui/SEO';
import { 
  Building2, ShieldCheck, CheckCircle2, ArrowRight, 
  MapPin, PhoneCall, Award, Users, HardHat, FileSpreadsheet, ChevronRight, Clock, Truck
} from 'lucide-react';
import { KARNATAKA_INDUSTRIAL_CLUSTERS } from '../../../data/karnatakaIndustrialClusters';
import { B2B_SERVICES_TAXONOMY } from '../../../data/b2bServicesTaxonomy';
import { KARNATAKA_MINIMUM_WAGES_2026 } from '../../../data/karnatakaMinimumWages';

export default function KarnatakaProgrammaticComboPage() {
  const { comboSlug } = useParams();

  // Parse service and location from comboSlug format: [serviceSlug]-in-[locationSlug]
  let service = null;
  let location = null;

  if (comboSlug) {
    const parts = comboSlug.split('-in-');
    if (parts.length === 2) {
      const serviceSlug = parts[0];
      const locationSlug = parts[1];
      service = B2B_SERVICES_TAXONOMY.find(s => s.slug === serviceSlug);
      location = KARNATAKA_INDUSTRIAL_CLUSTERS.find(l => l.slug === locationSlug);
    }
  }

  // Fallbacks if not strictly matched
  if (!service) service = B2B_SERVICES_TAXONOMY[0];
  if (!location) location = KARNATAKA_INDUSTRIAL_CLUSTERS[0];

  // Dynamic Variables
  const wageZone = location.wageZone;
  const localEstates = location.clusters.join(', ');
  const highwayCorridor = location.highways;
  const dominantSectors = location.keySectors;
  const mobilizationSLA = location.sla;
  const serviceName = service.name;
  const locationName = location.name;
  const districtName = location.district;

  // Nearby clusters for lateral linking
  const nearbyClusters = KARNATAKA_INDUSTRIAL_CLUSTERS.filter(c => 
    c.slug !== location.slug && (c.district === location.district || c.tier === location.tier)
  ).slice(0, 5);

  // Other services in same location
  const otherServices = B2B_SERVICES_TAXONOMY.filter(s => s.slug !== service.slug);

  const pageTitle = `Bulk ${serviceName} in ${locationName}, Karnataka | MetroMitra B2B`;
  const metaDescription = `Hire 5 to 500+ verified ${serviceName} in ${locationName}, Karnataka. MetroMitra brings 25+ years of CLRA, PF & ESIC compliant industrial staffing. ${mobilizationSLA} SLA.`;
  const canonicalUrl = `https://metromitra.com/karnataka/manpower/${service.slug}-in-${location.slug}/`;

  // Production JSON-LD Schema
  const comboSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "EmploymentAgency", "LocalBusiness"],
        "@id": "https://metromitra.com/#organization",
        "name": "MetroMitra",
        "url": "https://metromitra.com/",
        "foundingDate": "2001",
        "slogan": "25+ Years Legacy of Industrial Staffing & Blue-Collar Manpower Contracting"
      },
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        "serviceType": serviceName,
        "name": `Bulk ${serviceName} Supply in ${locationName}, Karnataka`,
        "provider": { "@id": "https://metromitra.com/#organization" },
        "areaServed": [
          { "@type": "Place", "name": `${locationName}, Karnataka` },
          { "@type": "AdministrativeArea", "name": districtName }
        ],
        "audience": {
          "@type": "BusinessAudience",
          "audienceType": "Warehouses, 3PL Logistics Parks, Factories, MSMEs and Distribution Centers"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://metromitra.com/" },
          { "@type": "ListItem", "position": 2, "name": "Karnataka B2B", "item": "https://metromitra.com/karnataka" },
          { "@type": "ListItem", "position": 3, "name": serviceName, "item": `https://metromitra.com/karnataka/services/${service.slug}` },
          { "@type": "ListItem", "position": 4, "name": `${service.shortName} in ${locationName}`, "item": canonicalUrl }
        ]
      }
    ]
  };

  return (
    <>
      <SEO 
        title={pageTitle}
        description={metaDescription}
        canonical={canonicalUrl}
        schema={comboSchema}
      />

      <div className="bg-slate-50 min-h-screen font-sans">
        
        {/* ── Breadcrumb Bar ────────────────────────────────────────────── */}
        <div className="bg-slate-900 border-b border-slate-800 text-slate-400 text-xs py-3 px-4">
          <div className="max-w-[1400px] mx-auto flex items-center gap-2 overflow-x-auto whitespace-nowrap">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/karnataka" className="hover:text-white">Karnataka B2B</Link>
            <span>/</span>
            <Link to={`/karnataka/services/${service.slug}`} className="hover:text-white">{service.shortName}</Link>
            <span>/</span>
            <span className="text-white font-medium">{locationName}</span>
          </div>
        </div>

        {/* ── Structural Heading Hierarchy: H1 Header ───────────────────── */}
        <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white pt-16 pb-16 px-4">
          <div className="max-w-[1400px] mx-auto">
            <div className="inline-flex items-center rounded-full px-3.5 py-1 bg-blue-500/10 text-blue-400 text-xs font-bold tracking-wide mb-4 border border-blue-500/20">
              <MapPin className="w-3.5 h-3.5 mr-1.5" />
              {districtName} &bull; {wageZone}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-6 max-w-4xl">
              B2B {serviceName} & Bulk Labour Contractor in {locationName}, Karnataka
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-3xl mb-8 leading-relaxed font-normal">
              Direct corporate supply of police-verified, trade-tested {service.shortName.toLowerCase()} workforce across {localEstates}. 100% compliant with Karnataka Labour Department statutory minimum wages, CLRA registration, EPF, and ESIC.
            </p>

            {/* Entity Fact Box */}
            <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700/80 rounded-2xl p-5 max-w-4xl grid sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5">Deployment SLA</span>
                <strong className="text-white text-sm">{mobilizationSLA}</strong>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Statutory Wage Zone</span>
                <strong className="text-emerald-400 text-sm">{wageZone.split(' ')[0]} {wageZone.split(' ')[1]}</strong>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Batch Sizing</span>
                <strong className="text-white text-sm">{service.batchRange}</strong>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Compliance</span>
                <strong className="text-blue-400 text-sm">CLRA, EPF, ESIC</strong>
              </div>
            </div>
          </div>
        </section>

        {/* ── Main Content Grid ─────────────────────────────────────────── */}
        <div className="max-w-[1400px] mx-auto px-4 py-12 grid lg:grid-cols-[1fr_380px] gap-12">
          
          <main className="space-y-12">
            
            {/* H2: Rapid Bulk Deployment */}
            <section className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <h2 className="text-2xl font-black text-slate-900 mb-6 pb-3 border-b border-slate-100">
                Rapid Bulk Deployment of {service.shortName} Across {locationName} ({localEstates})
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">
                    Deploy 5, 20, 100, or 500+ Police-Verified Workers Within {mobilizationSLA}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    MetroMitra maintains active workforce pools in {locationName} capable of immediate site mobilization. Whether scaling up for seasonal 3PL dispatch surges, container destuffing schedules, or standard 3-shift factory lines, our dedicated on-site team leaders manage daily attendance, shift rotations, and worker welfare.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">
                    25+ Years of Industrial Staffing Reliability
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Backed by over two decades of blue-collar mobilization, our sourcing network guarantees zero disruption to factory operations, prompt replacement within 4 hours, and complete background verification including digital Aadhaar KYC and police screening.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">
                    100% Karnataka Statutory Compliance: CLRA, EPF, ESIC & Minimum Wages ({wageZone})
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    We assume complete legal employer responsibility. All personnel deployed in {locationName} receive monthly payouts strictly exceeding the revised Karnataka Minimum Wages, with monthly Electronic Challan Receipts (ECR) for EPF and ESIC submitted directly to your compliance audit desk.
                  </p>
                </div>
              </div>
            </section>

            {/* H2: Specialized Roles Supplied */}
            <section className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <h2 className="text-2xl font-black text-slate-900 mb-6 pb-3 border-b border-slate-100">
                Specialized {serviceName} Roles Supplied in {locationName}
              </h2>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {service.roles.map((role, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-sm text-slate-800 block">{role}</strong>
                      <span className="text-xs text-slate-500">Available on 8-hr & 12-hr shift rotations</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-6 pt-4 border-t border-slate-100">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">
                    Warehouses, Godowns & Logistics Parks Along {highwayCorridor}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Designed for heavy logistics velocity along {highwayCorridor}, our workers handle rapid truck turnaround times, container destuffing, pallet handling, and automated warehouse barcode sorting.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">
                    Factories, Manufacturing Plants & MSME Units ({dominantSectors})
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Tailored for {dominantSectors} operations, our teams integrate seamlessly into manufacturing workflows, adhering to plant standard operating procedures and mandatory safety protocols.
                  </p>
                </div>
              </div>
            </section>

            {/* H2: Engagement Models & Bulk Pricing */}
            <section className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <h2 className="text-2xl font-black text-slate-900 mb-6 pb-3 border-b border-slate-100">
                Engagement Models & Bulk Contract Pricing in {districtName}
              </h2>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                  <h3 className="text-base font-bold text-slate-900 mb-2">Third-Party Payroll</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">Full monthly payroll management, statutory filings, and zero principal employer liability for core facility teams.</p>
                </div>
                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                  <h3 className="text-base font-bold text-slate-900 mb-2">Peak Surge & Shift Supply</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">Flexible daily or weekly batch staffing for festive sales, container backlogs, and seasonal production spikes.</p>
                </div>
                <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                  <h3 className="text-base font-bold text-slate-900 mb-2">Tonnage & Piece Rate</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">High-volume loading/unloading rates computed per metric ton or container unit for 3PL logistics hubs.</p>
                </div>
              </div>
            </section>

            {/* H2: Frequently Asked Questions */}
            <section className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <h2 className="text-2xl font-black text-slate-900 mb-6 pb-3 border-b border-slate-100">
                Frequently Asked Questions: Hiring {service.shortName} in {locationName}
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">
                    How quickly can MetroMitra deploy 10 to 50 {service.shortName} in {locationName}?
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Standard deployment time is {mobilizationSLA}. Because MetroMitra operates regional standby pools across {districtName}, emergency batches can arrive on-site within hours of agreement signing.
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">
                    Are contracts compliant with Karnataka Labour Department {wageZone} wages?
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Yes. All worker CTC structures strictly comply with Karnataka Minimum Wage revisions for {wageZone}, with mandatory EPF, ESIC, and statutory leave allowances clearly itemized.
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">
                    Can we combine {service.shortName} with plant security and housekeeping under one B2B contract?
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Yes. MetroMitra offers turnkey Integrated Facility Management (IFM) consolidation, combining loading labour, technical technicians, security, and mechanized cleaning under a single monthly invoice.
                  </p>
                </div>
              </div>
            </section>

            {/* ── Lateral Linking Blocks (Crucial for Crawl Velocity & Non-Cannibalization) ── */}
            <div className="space-y-8 pt-4">
              {/* Block 1: Other Services in Exact Location */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h4 className="text-base font-bold text-slate-900 mb-4">
                  Other Bulk Manpower Services in {locationName}
                </h4>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                  {otherServices.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/karnataka/manpower/${s.slug}-in-${location.slug}/`}
                      className="p-2.5 rounded-lg border border-slate-100 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all font-medium"
                    >
                      {s.shortName} in {locationName}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Block 2: Same Service in Nearby Clusters */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h4 className="text-base font-bold text-slate-900 mb-4">
                  {service.shortName} in Nearby Karnataka Industrial Zones
                </h4>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                  {nearbyClusters.map((c) => (
                    <Link
                      key={c.slug}
                      to={`/karnataka/manpower/${service.slug}-in-${c.slug}/`}
                      className="p-2.5 rounded-lg border border-slate-100 bg-slate-50 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all font-medium"
                    >
                      {service.shortName} in {c.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

          </main>

          {/* ── Sticky Right Sidebar: Fast B2B RFQ Form ───────────────────── */}
          <aside className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-md sticky top-28">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">Direct Procurement</span>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Request Bulk Quote for {locationName}</h3>
              
              <form className="space-y-3.5 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Company Name</label>
                  <input type="text" placeholder="e.g. Acme Logistics Pvt Ltd" className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-blue-500" />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Contact Person & Phone</label>
                  <input type="text" placeholder="Name & 10-digit Mobile" className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-blue-500" />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Required Workers</label>
                  <select className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-blue-500">
                    <option>5 - 15 Workers (MSME Batch)</option>
                    <option>20 - 50 Workers (Shift Support)</option>
                    <option>50 - 150 Workers (Plant Scale)</option>
                    <option>150 - 500+ Workers (Enterprise Contract)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Plant / Warehouse Location</label>
                  <input type="text" defaultValue={locationName} className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-100 text-slate-700" readOnly />
                </div>
                <button type="button" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-md transition-all text-sm mt-2">
                  Get Customized Rate Estimate
                </button>
              </form>

              <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                <span className="text-xs text-slate-500 block mb-1">Direct Operations Desk:</span>
                <a href="tel:+919915915238" className="text-sm font-bold text-slate-900 hover:text-blue-600 flex items-center justify-center gap-1.5">
                  <PhoneCall className="w-4 h-4 text-emerald-600" /> +91 99159 15238
                </a>
              </div>
            </div>
          </aside>

        </div>

      </div>
    </>
  );
}
