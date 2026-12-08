# MetroMitra (`workforce_web`) — ITI Workforce SEO, GEO, pSEO & Dual-Sided Lead Machine Implementation Blueprint

**Platform:** MetroMitra (`metromitra.com` + Mobile App `com.gomytruck.workforce`)  
**Codebase Directory:** `workforce_web/`  
**Source Authority:** 17-Page ITI Technical Manpower & MMT Lead Generation Research Blueprint  
**Priority States (Phase 1):** Karnataka, Maharashtra, West Bengal — followed by Phase 2 (Gujarat, Tamil Nadu, Delhi NCR, Telangana & Andhra Pradesh) & Phase 3 (Pan-India: Rajasthan, Odisha, Jharkhand, MP, Punjab/HP, Kerala, Assam)  
**Lead Tracking Policy:** Integrated directly into the **existing** MetroMitra Google Sheets workbook (`WhatsApp_Messages`, `Get_Job_Applicants`, `Onboarding_Submissions`) via existing backend pipelines (`/api/v1/leads`, `/api/v1/leads/whatsapp-log`, `/api/v1/form-gig-leads`) — **zero new Google Sheet tabs or external spreadsheets created**.

---

## Part 1: Strategic Positioning & Anti-Cannibalization Split (ACS vs. MMT)

To prevent keyword cannibalization and duplicate-content suppression between Advance Corporate Security (`advancecorporatesecurity.com`) and MetroMitra (`metromitra.com`), both platforms tap into national **ITI / NCVT / SCVT / PM-SETU** demand through **completely separate search intents, page copy, URL silos, and conversion funnels**:

| Dimension | ACS (`advancecorporatesecurity.com` — Out of Scope) | MetroMitra (`workforce_web` / `metromitra.com`) |
| :--- | :--- | :--- |
| **Core Positioning** | Enterprise B2B contract staffing, GeM/PSU tenders, IFM retainers | **Direct Zero-Brokerage Skilled ITI Workforce Hiring Marketplace** (Hyperlocal B2C + SME B2B + Worker Job Supply) |
| **Target Searcher** | Plant Heads, HR/Admin, GeM/PSU Tender Evaluators | **Homeowners, Contractors, Warehouse Supervisors, Small Workshop Owners, MSME Shop Floors, AND ITI Pass-Outs seeking direct jobs** |
| **Primary Search Intent** | Contract staffing, EPF/ESIC/CLRA retainers, AMC/IFM tenders | **Immediate/on-demand hiring, ₹0 brokerage local technicians, verified daily/monthly workers, direct ITI jobs without consultancy** |
| **Key Differentiators** | PSARA, ISO, GeM Empanelment, NAPS | **₹0 Brokerage, Direct Worker Contact (₹49 unlock / instant lead), Aadhaar + NCVT/SCVT ITI Verified Badge, fast local replacement, ₹0 joining fee for ITI workers** |
| **Lead Machine Goal** | High-ticket B2B RFQs (10–500+ staff retainers) | **High-volume employer direct unlocks, immediate hirer inquiries, app installs, and massive ITI technician onboarding** |

> **Strict Copy Rule in `workforce_web`:** All newly built MMT ITI pages MUST lead with zero brokerage (`₹0 brokerage`), direct contact, Aadhaar + NCVT/SCVT verification badges, transparent daily/monthly pay ranges, fast local turnaround, and direct ITI job placement (for workers) — never copying ACS's enterprise-tender copy verbatim.

---

## Part 2: The 25,000+ Keyword Programmatic Matrix & 35 Master NCVT/SCVT + PM-SETU Trades

### 2.1 Dual-Sided Multiplicative Keyword Formula
$$\text{TotalKeywords} = (\text{IntentModifiers}) \times (\text{ITITrades}) \times (\text{Qualification/SchemeTags}) \times (\text{Locations/IndustrialZones})$$

* **Hirer Side (Demand):**
  - `5 Intents × 35+ ITI Verified Trades × 150+ Cities & Industrial Clusters = 26,250+ hiring keyword combinations`
  - *Core Intents:* `hire ITI [trade] directly in`, `verified ITI [trade] near me`, `book ITI certified [trade] in`, `direct hire ITI [trade] for workshop/factory`, `zero brokerage [trade] in`
* **Worker Side (Supply):**
  - `4 Intents × 35+ ITI Trades × 150+ Cities & Industrial Clusters = 21,000+ job-seeker keyword combinations`
  - *Core Intents:* `ITI [trade] job in ... without consultancy`, `direct ITI [trade] jobs`, `ITI fresher jobs salary 15000 to 25000`, `no brokerage ITI [trade] vacancy`
* **Combined MMT Keyword Universe:** **47,250+ unique high-intent search queries**, clustered cleanly into structured, content-rich pages so zero thin or duplicate doorway pages exist.

### 2.2 Master Trade Taxonomy (All Core NCVT/SCVT & PM-SETU Trades from PDF)

Organized cleanly across **6 Technical Pillars** covering every exact search term specified in the PDF:

1. **Core Electrical & Power (7 Trades)**
   - ITI Electrician (`iti-electrician`)
   - Wireman (`iti-wireman`)
   - Lineman (`iti-lineman`)
   - HT/LT Panel Operator (`ht-lt-panel-operator`)
   - DG Set Operator (`dg-set-operator`)
   - Transformer Maintenance Technician (`transformer-maintenance-technician`)
   - Substation Operator (`substation-operator`)
2. **HVAC, Cooling & Data Centers (5 Trades)**
   - ITI Refrigeration & Air Conditioning (RAC) Technician (`iti-rac-technician`)
   - Chiller Plant Operator (`chiller-plant-operator`)
   - Data Center Cooling Technician (`data-center-cooling-technician`)
   - BMS (Building Management System) Operator (`bms-operator`)
   - HVAC Maintenance Technician (`hvac-maintenance-technician`)
3. **Manufacturing & Heavy Industry (9 Trades)**
   - ITI Fitter (`iti-fitter`)
   - Welder — TIG / MIG / Arc (`iti-welder`)
   - Turner (`iti-turner`)
   - Machinist (`iti-machinist`)
   - CNC / VMC Machine Operator (`cnc-vmc-operator`)
   - Tool & Die Maker (`tool-die-maker`)
   - Sheet Metal Worker (`sheet-metal-worker`)
   - Millwright Mechanic (`millwright-mechanic`)
   - Boiler Attendant (`boiler-attendant`)
4. **New-Age / PM-SETU High-Growth (8 Trades)**
   - EV (Electric Vehicle) Mechanic (`ev-mechanic`)
   - Battery Pack Assembly Technician (`battery-pack-assembly-technician`)
   - Solar PV Installation Technician (`solar-pv-technician`)
   - Semiconductor Fab Support Technician (`semiconductor-fab-technician`)
   - Drone Maintenance Technician (`drone-maintenance-technician`)
   - PLC & SCADA Technician (`plc-scada-technician`)
   - Mechatronics Technician (`mechatronics-technician`)
   - Green Hydrogen Plant Technician (`green-hydrogen-technician`)
5. **Mechanical, Plumbing & Utilities (7 Trades)**
   - ITI Plumber (`iti-plumber`)
   - Pump Operator (`pump-operator`)
   - WTP / STP (Water/Sewage Treatment Plant) Operator (`wtp-stp-operator`)
   - Fire & Safety Technician (`fire-safety-technician`)
   - Lift / Elevator Maintenance Technician (`lift-elevator-technician`)
   - Diesel Mechanic (`diesel-mechanic`)
   - Industrial Maintenance Technician (`industrial-maintenance-technician`)
6. **Logistics & Smart Warehousing (4 Trades)**
   - Forklift / MHE (Material Handling Equipment) Technician (`forklift-mhe-technician`)
   - Warehouse Automation Technician (`warehouse-automation-technician`)
   - Cold Storage Technician (`cold-storage-technician`)
   - CCTV & Access Control Technician (`cctv-access-control-technician`)

*(Total: **40 Exact NCVT/SCVT + PM-SETU Searchable Trades** mapped with trade codes, salary bands, core machinery/tools, Wireman/NCVT/SCVT/CITS certifications, and B2C/SME vs Worker job narratives.)*

### 2.3 Master Keyword Bank — Track B: MMT (Direct Hiring + Worker Supply)
* **B2C & SME Direct Hirer Keywords:** `hire ITI electrician directly in [City]`, `verified ITI plumber near me [Locality]`, `ITI AC technician without broker [City]`, `direct hire ITI fitter for workshop [City]`, `daily wage ITI welder [Industrial Area]`, `part-time ITI electrician for shop [City]`, `book ITI certified technician [City]`, `zero commission skilled worker hiring app [City]`, `hire CNC operator directly [Industrial Area]`, `verified EV mechanic near me [City]`.
* **Worker Supply-Side Keywords (`JobPosting` & Google Indexing API Eligible):** `ITI electrician job in [City] without consultancy`, `direct ITI fitter jobs [Industrial Area]`, `ITI fresher jobs in [City] salary 15000 to 25000`, `no brokerage ITI technician vacancy [City]`, `ITI RAC technician job [City]`, `CNC operator direct company job [Industrial Hub]`, `PM-SETU ITI placement jobs [State]`, `ITI welder daily work app [City]`, `solar technician ITI job [State]`, `data center technician ITI vacancy [City]`.

---

## Part 3: Geographic Targeting Blueprint (Phase 1 Priority + Phase 2/3 Pan-India)

Every location page anchors to **real industrial estates, KIADB parks, MIDCs, IT/Data Center corridors, ports, and local Government/Private ITIs** — never thin city-name swaps.

### Phase 1: Deep Dominance in 3 Priority States
1. **Karnataka (EV, Semiconductor, Aerospace, Data Center & Industrial Powerhouse):**
   - *Bengaluru Micro-Clusters:* Peenya Industrial Area (Phases 1–4), Electronic City Phase 1 & 2, Whitefield & Mahadevapura (IT/Data Centers/BMS), Bommasandra & Jigani Industrial Area, Bidadi Industrial Area (Auto/EV), Devanahalli Aerospace SEZ & Hardware Park, Dobbaspet, Yelahanka, Hoskote (Logistics/Warehousing).
   - *Rest of Karnataka:* Mysuru (Hebbal/Nanjangud), Mangaluru (Port/Refinery/Petrochemical), Hubballi–Dharwad (Auto/Manufacturing), Belagavi (Foundry/Hydraulics), Tumakuru (Vasanthanarasapura / CBIC), Ballari (Steel), Kolar / Narasapura (Electronics & EV Manufacturing).
   - *Statutory & Skill Hooks:* Karnataka Labour Department Skilled/Highly Skilled Wage Slabs (Zones I–IV), KIADB industrial zone deployment, Karnataka DGT & **Tata Technologies–partnered upgraded ITIs** (CNC/EV/Mechatronics supply pipeline).
2. **Maharashtra (India's Largest MIDC, Automotive, Data Center & Logistics Market):**
   - *MMR:* Mumbai (Andheri MIDC, Powai, BKC, Lower Parel), Navi Mumbai (TTC Industrial Area, Rabale, Mahape, **Airoli — India's Data Center Capital**), Thane (Wagle Estate), Bhiwandi (Massive Logistics & Warehousing Hub), Taloja MIDC, Patalganga, Panvel, Vasai–Virar, Boisar (Tarapur MIDC).
   - *Pune Industrial Belt:* Pimpri-Chinchwad (PCMC), Chakan MIDC (Auto/EV), Ranjangaon MIDC, Talegaon MIDC, Bhosari MIDC, Hinjewadi IT Park (BMS/HVAC/Facility), Wagholi, Shikrapur.
   - *Rest of Maharashtra:* Nashik (Ambad & Satpur MIDC), Chhatrapati Sambhajinagar / Aurangabad (Waluj, Shendra-Bidkin AURIC), Nagpur (MIHAN & Butibori MIDC), Kolhapur (Gokul Shirgaon / Shiroli), Solapur, Satara.
   - *Statutory & Skill Hooks:* Maharashtra Mathadi & Labour compliance, MIDC factory staffing norms, **MSBSD (Maharashtra State Board of Skill Development)** & **DVET Maharashtra ITI** alignment.
3. **West Bengal (Home Fortress — Manufacturing, Logistics, IT & Ports):**
   - *Tier-1 Metro & IT/Facility Clusters:* Kolkata, Salt Lake Sector V (IT/BMS/HVAC), New Town & Rajarhat (Data Centers, Commercial Towers, Fintech Hub), Park Street/CBD, Behala, Dum Dum, Barrackpore, Barasat.
   - *Industrial, Steel & Logistics Belts:* Howrah (Foundries, Engineering, Domjur, Uluberia, Sankrail Industrial Park), Dankuni Logistics & Warehousing Hub, Haldia Port & Petrochemical Zone, Durgapur Industrial Area (Steel/Heavy Engineering), Asansol–Raniganj Belt, Kharagpur (Vidyasagar Industrial Park & Tata Metaliks corridor), Kalyani Industrial Estate, Bantala Leather Complex, Siliguri & North Bengal (Logistics/FMCG).
   - *Statutory & Skill Hooks:* West Bengal Shops & Establishments compliance, WB Minimum Wages Act (Skilled/Highly Skilled Zones A & B), **WBSCT&VE&SD (SCVT West Bengal)** + NCVT verification.

### Phase 2 & 3: Pan-India Expansion Matrix
* **Phase 2 States:**
  - *Gujarat:* Ahmedabad (Sanand — Semiconductor/EV/Auto), Surat (Hazira/Sachin), Vadodara (Makarpura), Rajkot, Ankleshwar, Bharuch (Dahej), Vapi, Jamnagar, Mundra.
  - *Tamil Nadu:* Chennai (Sriperumbudur, Oragadam, Ambattur, Guindy), Hosur (EV/Auto), Coimbatore (Engineering/CNC), Tiruchirappalli, Tiruppur, Madurai, Thoothukudi.
  - *Delhi NCR (DL/HR/UP):* Gurugram (IMT Manesar, Udyog Vihar), Faridabad, Noida & Greater Noida (Electronics/Data Centers), Ghaziabad, Bhiwadi, Sonipat, Panipat.
  - *Telangana & Andhra Pradesh:* Hyderabad (HITEC City, Patancheru, Jeedimetla, Pharma City, Fab City), Visakhapatnam (Vizag — Upcoming AI Data Center & Industrial Hub), Vijayawada, **Sri City**, Tirupati.
* **Phase 3 States (Rest of India):**
  - Rajasthan (Jaipur Sitapura, Neemrana, Kota, Udaipur), Odisha (Bhubaneswar, Rourkela, Kalinganagar, Paradip), Jharkhand (Jamshedpur Adityapur, Ranchi, Bokaro), Madhya Pradesh (Indore Pithampur, Bhopal), Punjab/HP (Ludhiana, Mohali, Baddi), Kerala (Kochi, Thiruvananthapuram), Assam (Guwahati).

---

## Part 4: High-Converting Service & Job Page Architecture (10-Section Lead Machine + Anti-AI-Slop Defense)

### 4.1 3-Tier Content Depth Model
* **Tier 1: National Pillar / Hub Pages** (`/hire-iti-technicians`, `/jobs/iti-technicians`, `/guides/zero-brokerage-iti-technician-hiring-benchmark-2026`): **1,800 – 2,500+ words**
* **Tier 2: State & Major Trade Hubs** (`/locations/[state]/iti-manpower`, `/hire/iti-[trade]`, `/jobs/iti-[trade]`): **1,200 – 1,600+ words**
* **Tier 3: pSEO City/Cluster × Trade Leaf Pages** (`/hire/iti-[trade]-in-[city]`, `/jobs/iti-[trade]-jobs-in-[city]`): **750 – 1,100+ words** with **>=40% genuinely localized unique data blocks** (local industrial estates, nearest Govt/Private ITIs, local economy profile, state minimum wage slab, shift models, and live worker/vacancy telemetry).

### 4.2 Exact 10-Section Human-Grade Blueprint
Every Tier-2 and Tier-3 Hirer and Worker page implements all 10 sections cleanly:
1. **Above-the-Fold Hero + Instant Lead Capture (100–120w):**
   - Search-intent `<h1>`: e.g. `Hire Verified ITI Electrician Directly in Bengaluru (Zero Brokerage)` or `Direct ITI Fitter Jobs in Howrah — Zero Commission Hiring`
   - 3-Bullet Trust Strip: `₹0 Brokerage | Direct Contact | Aadhaar + NCVT/SCVT ITI Verified Badge`
   - **Inline Lead Form / Instant CTA** directly in the right column (desktop) / immediately below fold (mobile).
2. **Direct Answer / AI-Overview Summary Block (60–80w):**
   - Inverted-pyramid factual block directly answering *"How to hire verified ITI-certified [Trade] in [City]"* or *"How to get direct ITI [Trade] jobs in [City] without consultancy fees"*, with concrete turnaround time (same-day / 2–4 hr local matching) and verification rules.
3. **Localized Industrial & Demand Context (120–150w — Modular Economy Blocks):**
   - Written using **5 genuinely distinct modular economy narratives** (`IT_DATACENTER`, `HEAVY_AUTO_MIDC`, `WAREHOUSE_LOGISTICS`, `PORTS_PETROCHEM`, `EV_SEMICONDUCTOR_AEROSPACE`) mapped per city/cluster — naming actual industrial estates, nearest Government/Private ITIs, shift models (8-hr vs 12-hr rotational shifts), and highway/power realities.
4. **Scope of Work & Technical Capabilities Table (150w):**
   - Scannable 3-column table: **Trade Role**, **Core Equipment / Skills Handled**, **Certification Level (NCVT / SCVT / CITS / Wireman License / Supervisory Permit)**.
5. **MMT Zero-Brokerage Transparency Comparison Table (120–150w):**
   - Side-by-side comparison: *Traditional Local Contractor / Consultancy* vs. *MetroMitra Direct Hiring* (Brokerage/Commission Fee, Turnaround Time, Worker Pay Retention, Verification Standard, Replacement Policy).
6. **Transparent State Wage / Hiring Rate Benchmark Box (100w):**
   - Shows authentic state Minimum Wage notifications (WB Zone A/B, Karnataka Zone I–IV, Maharashtra MSBSD/MIDC zones, or regional state benchmarks) + realistic daily & monthly direct hiring ranges.
7. **4-Step Hiring / Onboarding Workflow (80–100w):**
   - Numbered practical steps from Requirement/OTP → NCVT/SCVT & Aadhaar Check → Direct Call/Site Join → Transparent Payout & Replacement Guarantee.
8. **PM-SETU, Skill India & New-Age Trade Readiness Section (100–120w):**
   - Details practical screening bridging classroom ITI syllabi with live shop-floor demands (EV high-voltage safety, CNC G-code/offset checks, BMS/Chiller DDC controls, TIG root-pass testing, Tata Technologies–partnered upgraded ITIs in Karnataka).
9. **Proof, Local Trust Signals & Live Offline-to-Online Availability Counter (80–100w):**
   - Displays verified local technician preview cards / active local vacancies + dynamic live count badge (e.g., `"42 Verified ITI Electricians Available in Peenya / Howrah"`) fed from structured cluster telemetry & verified feedback.
10. **Hyper-Targeted Local FAQ Accordion + Sticky Bottom CTA (150–200w):**
    - 5–6 genuine local buyer/worker FAQs (minimum headcount, Wireman license verification, NCVT vs SCVT checks, shift replacement, ₹0 worker consultancy fee, state wage compliance) wrapped in `FAQPage` schema + Sticky WhatsApp/Call/Quote CTA bar.

### 4.3 Strict Anti-AI-Slop & Doorway-Page Defense
* **Zero Banned Clichés:** Strictly prohibit phrases such as *"In today's fast-paced industrial world"*, *"Look no further"*, *"committed to excellence"*, *"game-changer"*, *"seamless synergy"*, *"one-stop solution"*. Every sentence states a concrete tool, voltage/tolerance spec, certificate body (`NCVT`, `SCVT`, `CITS`), industrial estate, or turnaround SLA.
* **Build-Time Validator Check:** `scripts/validate-prerender.js` will actively scan generated HTML for AI-slop clichés and fail if any appear.

---

## Part 5: URL Hierarchy, Metadata Formulas & Production JSON-LD Schemas

### 5.1 Clean Semantic MMT URL Structure
* **National Hirer Pillar:** `/hire-iti-technicians`
* **National Worker Supply Pillar:** `/jobs/iti-technicians`
* **State Hubs (Demand & Supply):** `/locations/:state/iti-manpower` (WB, Karnataka, Maharashtra + Phase 2/3 states)
* **Demand (Hirer) Trade Hub:** `/hire/iti-:trade` (e.g., `/hire/iti-electrician`, `/hire/iti-cnc-vmc-operator`)
* **Demand (Hirer) City / Cluster Page:** `/hire/iti-:trade-in-:location` (e.g., `/hire/iti-electrician-in-bengaluru`, `/hire/iti-cnc-vmc-operator-in-peenya-industrial-area`)
* **Supply (Worker Jobs) Trade Hub:** `/jobs/iti-:trade`
* **Supply (Worker Jobs) City / Cluster Page:** `/jobs/iti-:trade-jobs-in-:location` (e.g., `/jobs/iti-fitter-jobs-in-howrah`, `/jobs/iti-ev-mechanic-jobs-in-chakan-midc`)
* **Authority Data-Bait Report:** `/guides/zero-brokerage-iti-technician-hiring-benchmark-2026`

### 5.2 Exact Metadata & Heading Templates (PDF Pages 9–10)
* **MMT Hirer Side:**
  - `Meta Title` (<=60 chars): `Hire ITI [Trade] in [City] Directly | ₹0 Brokerage – MMT` *(truncated smartly if >60 chars)*
  - `Meta Description` (145–155 chars): `Book verified ITI-certified [Trade] workers in [City] with zero broker commission. Direct contact, transparent wages & fast local hiring on Metro Mitra.`
  - `H1`: `Hire Verified ITI [Trade] Directly in [City] (Zero Brokerage)`
* **MMT Worker Job Side:**
  - `Meta Title` (<=60 chars): `Direct ITI [Trade] Jobs in [City] | No Consultancy – MMT`
  - `Meta Description` (145–155 chars): `Apply for direct ITI [Trade] vacancies in [City] & [Industrial Hub]. Zero brokerage fee, verified employers & better monthly pay. Join Metro Mitra App.`
  - `H1`: `Direct ITI [Trade] Jobs in [City] — Zero Commission Hiring`

### 5.3 Production Dual JSON-LD `@graph` Markup
* **On `/hire/...` Demand Pages:** `Service` (`@id`, `provider`, `areaServed`, `offers`) + `LocalBusiness`/`EmploymentAgency` + `BreadcrumbList` + `FAQPage` + `MobileApplication` signal.
* **On `/jobs/iti-...` Supply Pages:** Valid **`JobPosting`** (`title`, `description`, `datePosted`, `validThrough`, `employmentType: ["FULL_TIME", "CONTRACTOR"]`, `hiringOrganization`, `jobLocation`, `baseSalary` `QuantitativeValue` INR/MONTH, `qualifications: "ITI Certificate (NCVT/SCVT) in [Trade]"`) + **`MobileApplication`** (`Metro Mitra`, `ANDROID`, `BusinessApplication`, `₹0 INR`) + `BreadcrumbList` + `FAQPage`.

---

## Part 6: AI-SEO (GEO / AEO), Authority Data-Bait & `llms.txt`

1. **Entity Association:** Consistent natural co-occurrence with `NCVT`, `SCVT`, `DGT`, `PM-SETU`, `Skill India`, `KIADB`, `MIDC`, `WBIDC`, `MSBSD`, `DVET Maharashtra`, `WBSCT&VE&SD`, `NAPS`.
2. **Answer-First Blocks:** Concise 40–60 word direct answer under every major H2 question heading + structured Markdown/HTML comparison tables.
3. **Original Quarterly Data-Bait Authority Report (`/guides/zero-brokerage-iti-technician-hiring-benchmark-2026`):**
   - Full research report page: *"Zero-Brokerage Skilled Technician Hiring Benchmark: Direct Pay vs. Agency Deductions Across Indian Metros (2026–27)"* comparing traditional 15–30% agency deductions vs MetroMitra direct pay across Bengaluru, Mumbai/Pune, Kolkata/Howrah, Chennai, Hyderabad, and Ahmedabad, including exact state Minimum Wage slabs & PM-SETU readiness checklists.
4. **Root `public/llms.txt` + `public/llms-full-iti.txt`:**
   - Expanded Markdown knowledge index summarizing all 40 NCVT/SCVT/PM-SETU trades, priority WB/KA/MH hubs, Phase 2/3 national hubs, direct URL patterns, and ASO/API links.

---

## Part 7: Controlled Wave Rollout, Sharded XML Sitemaps & Rapid Indexing

### 7.1 Phased Wave Control (`src/config/rolloutWave.js`)
Configured cleanly so crawl budget is protected against `"Discovered – currently not indexed"`:
* **Wave 1 (Foundation):** National ITI Pillars + Priority State Hubs (WB, KA, MH) + Top 15 Trades × Key Priority Metros/Clusters (Kolkata, Bengaluru, Mumbai, Navi Mumbai, Pune + core hubs).
* **Wave 2 (Industrial Belts):** All Industrial Zones across WB, KA, MH (Peenya, Chakan, Dankuni, Haldia, Durgapur, Bhiwandi, Electronic City, Narasapura, etc.) × Top 25 Trades.
* **Wave 3 (Micro-Local + Phase 2 States):** Locality-level pages + Gujarat, Tamil Nadu, Delhi NCR, Telangana & Andhra Pradesh (including Sri City, Visakhapatnam, Sanand, Sriperumbudur, Manesar, Noida).
* **Wave 4 (Full Pan-India Scale):** All 35+40 trades (including Semiconductor Fab, Drone, Green Hydrogen, EV) × Phase 3 states (Rajasthan, Odisha, Jharkhand, MP, Punjab/HP, Kerala, Assam).
* *Architecture supports rendering ANY route cleanly on demand in React, while `ACTIVE_WAVE` (configurable in `src/config/rolloutWave.js`) controls sitemap emission & pre-render batching so you can advance waves as Google Search Console hits >=75% indexed per wave!* (For immediate launch readiness, we will configure clean Wave 1+2+core Phase 2/3 hubs right out of the box while keeping each child sitemap strictly `<= 5,000` URLs!)

### 7.2 Separate Sharded XML Sitemaps (`public/sitemaps/*.xml` + `sitemap.xml` / `sitemap_index.xml`)
Maintaining compatibility with existing `workforce_web` sitemaps AND adding dedicated regional/ITI shards exactly as specified in PDF Page 15:
* `/sitemap.xml` AND `/sitemap_index.xml` (master SitemapIndex referencing all shards)
* `/sitemaps/core-pillars.xml` (National ITI hubs, Trade Hubs, Data-Bait Benchmark Report, Core pillars)
* `/sitemaps/wb-pages.xml` (West Bengal state, city, industrial estate & ITI trade pages)
* `/sitemaps/ka-pages.xml` (Karnataka state, KIADB cluster & ITI trade pages)
* `/sitemaps/mh-pages.xml` (Maharashtra state, MIDC cluster & ITI trade pages)
* `/sitemaps/pan-india-north.xml` (Delhi NCR, Punjab/HP, Rajasthan)
* `/sitemaps/pan-india-west.xml` (Gujarat, MP)
* `/sitemaps/pan-india-south.xml` (Tamil Nadu, Telangana & AP, Kerala)
* `/sitemaps/pan-india-east.xml` (Odisha, Jharkhand, Assam)
* `/sitemaps/mmt-active-iti-jobs.xml` (All `/jobs/iti-...` `JobPosting` pages with fresh daily `<lastmod>`)

### 7.3 Hub-and-Spoke Internal Linking + Rapid Indexing Mechanics
* **3-Click Reachability:** Footer + Directory Hub (`/directory`) link directly to WB/KA/MH/Pan-India State Hubs → State Hubs link to all Industrial Clusters → Every Leaf Page renders two lateral link grids:
  1. `"Other ITI Trades in [City]"` (8–10 related trades)
  2. `"ITI [Trade] in Nearby Hubs"` (nearby MIDC/KIADB/WBIDC hubs)
* **Fast Indexing Tooling (`scripts/submit-indexing.js`):**
  - Ready-to-run Node script supporting **Google Indexing API v3** (`JobPosting` pages `/jobs/iti-...`) AND **IndexNow** protocol (`core-pillars`, `wb-pages`, `ka-pages`, `mh-pages`), plus `robots.txt` blocking `?sort=`, `?filter=`, `?q=`, `?utm_` crawl traps!

---

## Part 8: ASO & Web-to-App Deep Linking

* Deploy **`public/.well-known/assetlinks.json`** for Android App Links verification (`package_name: com.gomytruck.workforce`), enabling mobile visitors on `/hire/iti-[trade]-in-[city]` and `/jobs/iti-[trade]-jobs-in-[city]` to jump into the pre-filtered trade + city screen inside the Metro Mitra Android app.
* Smart **App Deep-Link & Play Store CTA strip** aligned with recommended ASO metadata (`Metro Mitra: Hire ITI Workers`, NCVT/SCVT ITI Verified Filter & Trade Carousel highlight).

---

## Part 9: Dual-Sided Lead-Capture Machine & Existing Google Sheet Integration

### 9.1 Lead Funnel Modules Built on Every ITI Page
1. **Hirer Instant Unlock Flow (`/hire/...` pages):**
   - Inline above-the-fold quick lead capture form (`Name`, `Company/Workshop`, `10-digit Mobile`, pre-selected `ITI Trade` + `City/Industrial Zone`, `Workers Needed`).
   - **3–5 Preview Cards of Local ITI-Verified Technicians** (displaying Trade, Years Exp, NCVT/SCVT Verified Badge, Locality, Expected Daily/Monthly Rate, masked phone `98XXXXXX42`) with `"View Phone / Hire Direct (₹0 Brokerage)"` CTA that opens a fast unlock/inquiry modal or routes directly to `/direct-contact` / Lead Capture.
   - Instant post-submit unlocks local callback & optionally triggers pre-filled WhatsApp Business dispatch.
2. **Worker One-Tap Onboarding (`/jobs/iti-...` pages):**
   - Shows live local vacancies with transparent monthly pay bands (e.g. `₹16,000 – ₹24,000/month — Direct Employer, No Consultancy Fee`).
   - Inline **1-Tap Quick Apply Widget** (Full Name + 10-digit Mobile + Trade + Industrial Hub) submitting directly to our backend lead pipeline!
3. **Offline-to-Online Live Counter Loop:**
   - Displays dynamic verified pool telemetry per cluster × trade (e.g., `"42 Verified ITI Electricians Available in Peenya"` / `"36 Verified ITI Fitters in Howrah"`) backed by structured cluster supply metadata.
4. **Sticky Bottom CTA + Pre-Filled WhatsApp Triggers + Benchmark Report Lead Magnet.**

### 9.2 Routing All Leads into the **Existing** Google Sheet (Zero New Sheets)
Created via unified client utility **`src/utils/leadTracker.js`**, routing every MMT ITI Lead Machine event to the **already live** backend + Google Sheets tabs:
* **Hirer Quote / Unlock / Benchmark Download Leads:**
  - Dual-logged to `POST https://api.gomytruck.com/api/v1/leads` (`role: 'ITI_HIRER' | 'EMPLOYER'`, `city`, `state`, `transportHub: '[Trade] | [Industrial Zone]'`, `name`, `phone`, `companyName`) → automatically saved in `prisma.lead` AND appended to existing **`Get_Job_Applicants`** sheet tab!
  - AND logged to `POST https://api.gomytruck.com/api/v1/leads/whatsapp-log` (`intent: 'ITI_HIRE' | 'ITI_UNLOCK' | 'ITI_BENCHMARK'`, `service: tradeName`, `location: industrialHub`, `count: headcount`, `message: detailedNote`, `sourceUrl: window.location.href`) → automatically saved in `WorkforceWhatsAppInquiry` + `prisma.lead` AND appended directly into existing **`WhatsApp_Messages`** Google Sheet tab with full tracking URL, trade, cluster, and headcount!
* **Worker One-Tap ITI Job Application Leads:**
  - Submitted to `POST https://api.gomytruck.com/api/v1/leads/whatsapp-log` (`intent: 'ITI_JOB_APPLY'`, `service: tradeName`, `location: industrialHub`, `message`, `sourceUrl`) AND `POST https://api.gomytruck.com/api/v1/leads` (`role: 'ITI_WORKER'`) → automatically tracked in **`WhatsApp_Messages`** and **`Get_Job_Applicants`**, while full onboarding links seamlessly to `/get-a-job` (`Onboarding_Submissions`).
