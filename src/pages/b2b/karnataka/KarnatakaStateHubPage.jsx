import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../../components/ui/SEO';
import { 
  Building2, ShieldCheck, CheckCircle2, ArrowRight, 
  MapPin, PhoneCall, Award, Users, HardHat, FileSpreadsheet, ChevronRight, Calculator
} from 'lucide-react';
import { KARNATAKA_INDUSTRIAL_CLUSTERS, KARNATAKA_DISTRICTS } from '../../../data/karnatakaIndustrialClusters';
import { B2B_SERVICES_TAXONOMY } from '../../../data/b2bServicesTaxonomy';
import { KARNATAKA_MINIMUM_WAGES_2026 } from '../../../data/karnatakaMinimumWages';

export default function KarnatakaStateHubPage() {
  const [selectedTier, setSelectedTier] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredClusters = KARNATAKA_INDUSTRIAL_CLUSTERS.filter(c => {
    const matchesTier = selectedTier === 'all' || c.tier === parseInt(selectedTier, 10);
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.clusters.some(cl => cl.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTier && matchesSearch;
  });

  const structuredSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "EmploymentAgency", "LocalBusiness"],
        "@id": "https://metromitra.com/#organization",
        "name": "MetroMitra B2B Workforce & Industrial Staffing",
        "alternateName": ["Metro Mitra Karnataka", "MetroMitra B2B"],
        "url": "https://metromitra.com/karnataka",
        "foundingDate": "2001",
        "slogan": "25+ Years Legacy of Industrial Staffing & Blue-Collar Manpower Contracting",
        "description": "MetroMitra provides 100% compliant contract labour, warehouse hamali, industrial electricians, utility operators, factory helpers, and facility crews across all 31 districts and 110+ KIADB/KSSIDC industrial estates in Karnataka.",
        "areaServed": {
          "@type": "State",
          "name": "Karnataka",
          "sameAs": "https://en.wikipedia.org/wiki/Karnataka"
        }
      }
    ]
  };

  return (
    <>
      <SEO 
        title="Karnataka B2B Manpower Supply & Labour Contractor | MetroMitra"
        description="Hire 5 to 500+ verified blue-collar workers across all 31 Karnataka districts. CLRA, EPF, ESIC, and Karnataka Minimum Wage compliant industrial staffing with 24-hr mobilization."
        canonical="https://metromitra.com/karnataka"
        schema={structuredSchema}
      />

      <div className="bg-slate-50 min-h-screen font-sans">
        
        {/* ── Hero Section ─────────────────────────────────────────────────── */}
        <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white pt-28 pb-20 overflow-hidden">
          <div className="max-w-[1400px] mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center rounded-full px-4 py-1.5 bg-blue-500/10 text-blue-400 text-xs sm:text-sm font-bold tracking-wide mb-6 border border-blue-500/20 uppercase">
                <span className="flex h-2 w-2 rounded-full bg-blue-400 mr-2 animate-pulse" />
                Karnataka Statewide B2B Manpower & Labour Contracting
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6 tracking-tight">
                Industrial Manpower Supply Across <span className="text-blue-400">All 31 Districts of Karnataka</span>
              </h1>

              <p className="text-lg text-slate-300 mb-8 max-w-2xl leading-relaxed font-normal">
                Deploy 5 to 500+ verified warehouse loaders (hamali), industrial electricians, machine operators, factory helpers, and facility maintenance teams across 110+ KIADB & KSSIDC industrial parks with zero principal employer liability.
              </p>

              {/* Entity Fact Box */}
              <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700/80 rounded-2xl p-5 mb-8 grid sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400"><Award className="w-5 h-5" /></div>
                  <div><strong className="block text-white">25+ Years Legacy</strong> Continuous workforce operations since 2001</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400"><ShieldCheck className="w-5 h-5" /></div>
                  <div><strong className="block text-white">100% Statutory Compliance</strong> CLRA, EPF (13%), ESIC (3.25%), Min Wages</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400"><Users className="w-5 h-5" /></div>
                  <div><strong className="block text-white">5 to 500+ Bulk Capacity</strong> Single-day surge mobilization SLA</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400"><Building2 className="w-5 h-5" /></div>
                  <div><strong className="block text-white">110+ Industrial Clusters</strong> Peenya, Hoskote, Bidadi, Narasapura & beyond</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <a 
                  href="#rfq-section" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2"
                >
                  Request Bulk Manpower Quote <ArrowRight className="w-5 h-5" />
                </a>
                <Link 
                  to="/karnataka/calculators/bulk-manpower-cost" 
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-6 py-3.5 rounded-xl font-bold transition-all flex items-center gap-2"
                >
                  <Calculator className="w-5 h-5 text-blue-400" /> Manpower Cost Calculator
                </Link>
                <Link 
                  to="/karnataka/guides/karnataka-minimum-wages-2026-contract-labour" 
                  className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-6 py-3.5 rounded-xl font-bold transition-all flex items-center gap-2"
                >
                  <FileSpreadsheet className="w-5 h-5 text-emerald-400" /> 2026 Minimum Wages Table
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── 10 Industrial Blue-Collar Pillars ────────────────────────────── */}
        <section className="py-20 max-w-[1400px] mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-600 font-bold uppercase tracking-wider text-xs sm:text-sm">Comprehensive Trade Taxonomy</span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2 mb-4">10 Core Industrial Blue-Collar Pillars</h2>
            <p className="text-slate-600">Full statutory third-party staffing, dedicated shift deployment, and turnkey facility maintenance across all Karnataka industrial sectors.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {B2B_SERVICES_TAXONOMY.map((svc) => (
              <div key={svc.slug} className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:border-blue-300 transition-all flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">{svc.category}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{svc.name}</h3>
                  <p className="text-sm text-slate-500 mb-4">{svc.tagline}</p>
                  
                  <div className="mb-4">
                    <span className="text-xs font-semibold text-slate-700 block mb-1.5">Roles Supplied:</span>
                    <ul className="text-xs text-slate-600 space-y-1">
                      {svc.roles.slice(0, 4).map((role, idx) => (
                        <li key={idx} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{role}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">SLA: {svc.slaSummary.split(' ')[0]} {svc.slaSummary.split(' ')[1]}</span>
                  <Link 
                    to={`/karnataka/services/${svc.slug}`}
                    className="text-sm font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                  >
                    Explore Pillar <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 31-District & KIADB Industrial Cluster Navigator ────────────────── */}
        <section className="bg-slate-100 py-20 border-y border-slate-200">
          <div className="max-w-[1400px] mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <span className="text-blue-600 font-bold uppercase tracking-wider text-xs sm:text-sm">Statewide Geographic Matrix</span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2 mb-2">Karnataka Industrial Estates & Clusters</h2>
                <p className="text-slate-600 max-w-xl">Active industrial workforce pools stationed across 110+ KIADB, KSSIDC, and APMC zones.</p>
              </div>

              {/* Filter controls */}
              <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
                {[
                  { label: "All Hubs", val: "all" },
                  { label: "Tier 1 (Bengaluru)", val: "1" },
                  { label: "Tier 2 (Regional)", val: "2" },
                  { label: "Tier 3 & 4 (Statewide)", val: "3" },
                ].map((f) => (
                  <button
                    key={f.val}
                    onClick={() => setSelectedTier(f.val)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      selectedTier === f.val 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredClusters.map((cluster) => (
                <div key={cluster.slug} className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">{cluster.district}</span>
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">{cluster.wageZone.split(' ')[0]} {cluster.wageZone.split(' ')[1]}</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-2">{cluster.name}</h3>
                  <p className="text-xs text-slate-500 mb-4 line-clamp-2"><strong>Key Clusters:</strong> {cluster.clusters.join(', ')}</p>

                  <div className="text-xs text-slate-600 space-y-1 mb-4">
                    <div><strong>Highways:</strong> {cluster.highways}</div>
                    <div><strong>Mobilization SLA:</strong> {cluster.sla}</div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link 
                      to={`/karnataka/locations/${cluster.slug}`}
                      className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                    >
                      View Cluster Directory <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link 
                      to={`/karnataka/manpower/warehouse-loading-unloading-labour-in-${cluster.slug}`}
                      className="text-xs font-bold text-slate-700 hover:text-blue-600"
                    >
                      Hamali / Loading Labour &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Statutory Compliance & Zero Liability Guarantee ─────────────── */}
        <section className="py-20 max-w-[1400px] mx-auto px-4">
          <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
            <div className="max-w-2xl relative z-10">
              <span className="text-blue-400 font-bold uppercase tracking-wider text-xs sm:text-sm">Zero Principal Employer Risk</span>
              <h2 className="text-3xl sm:text-4xl font-black mt-2 mb-6">100% Karnataka Statutory Compliance Architecture</h2>
              <p className="text-slate-300 mb-8 leading-relaxed">
                When you hire contract labour through MetroMitra, our institutional compliance protocols insulate your factory and management from statutory liabilities under the Contract Labour (R&A) Act.
              </p>

              <div className="space-y-4 mb-8 text-sm">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>CLRA Form I & Form V Support:</strong> Comprehensive documentation and principal employer registration assistance.</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Direct EPF & ESIC Remittance:</strong> Monthly electronic challan returns (ECR) shared transparently with hiring partners.</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Strict Minimum Wage Compliance:</strong> Monthly salary disbursed strictly adhering to Karnataka Labour Department Zone I, II, and III revisions.</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="bg-white text-blue-900 hover:bg-slate-100 px-8 py-3.5 rounded-xl font-bold transition-all">
                  Request Compliance Audit
                </Link>
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
