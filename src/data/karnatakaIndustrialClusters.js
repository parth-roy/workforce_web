/**
 * Karnataka 31-District & Industrial Cluster Geo-Matrix
 * Programmatic SEO & B2B Manpower Sourcing Data for MetroMitra
 */

export const KARNATAKA_DISTRICTS = [
  "Bagalkote", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban",
  "Bidar", "Chamarajanagar", "Chikkaballapur", "Chikkamagaluru", "Chitradurga",
  "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan",
  "Haveri", "Kalaburagi", "Kodagu", "Kolar", "Koppal",
  "Mandya", "Mysuru", "Raichur", "Ramanagara", "Shivamogga",
  "Tumakuru", "Udupi", "Uttara Kannada", "Vijayanagara", "Vijayapura", "Yadgir"
];

export const KARNATAKA_INDUSTRIAL_CLUSTERS = [
  // ─── TIER 1: GREATER BENGALURU INDUSTRIAL & 3PL CORRIDORS ───────────────────
  {
    slug: "peenya-industrial-area",
    name: "Peenya Industrial Area",
    district: "Bengaluru Urban",
    tier: 1,
    wageZone: "Zone I (BBMP / Bengaluru Urban)",
    clusters: ["Peenya Phase 1", "Peenya Phase 2", "Peenya Phase 3", "Peenya Phase 4", "Yeshwanthpur Industrial Suburb", "Laggere", "Jalahalli", "Chokkasandra"],
    highways: "NH-48 Tumakuru Road, Outer Ring Road & NICE Road",
    keySectors: "MSME Precision Engineering, Machine Tools, Electrical Equipments, Auto Components, Garments, Warehousing",
    sla: "12 to 24 hours",
    coordinates: { lat: 13.0285, lng: 77.5197 }
  },
  {
    slug: "hoskote-logistics-hub",
    name: "Hoskote Industrial & Logistics Hub",
    district: "Bengaluru Rural",
    tier: 1,
    wageZone: "Zone I (BBMP / Bengaluru Urban)",
    clusters: ["Hoskote KIADB Phase 1-2", "Soukya Road Warehouse Belt", "Nandagudi Industrial Area", "Jadigenahalli", "Pillagumpe Industrial Area"],
    highways: "NH-75 Old Madras Road, Satellite Town Ring Road (STRR) & Chittoor Highway",
    keySectors: "Mega 3PL Warehousing, E-Commerce Fulfillment, Cold Chains, Auto Ancillaries, Heavy Transport",
    sla: "12 to 24 hours",
    coordinates: { lat: 13.0699, lng: 77.7981 }
  },
  {
    slug: "bommasandra-jigani",
    name: "Bommasandra & Jigani Industrial Corridor",
    district: "Bengaluru Urban",
    tier: 1,
    wageZone: "Zone I (BBMP / Bengaluru Urban)",
    clusters: ["Bommasandra Industrial Area", "Jigani Link Road KIADB", "Attibele Industrial Area", "Veerasandra", "Chandapura", "Anekal"],
    highways: "NH-44 Hosur Road & Electronic City Elevated Expressway",
    keySectors: "Pharmaceuticals, Biotechnology, Electronics & EMS, Precision Heavy Engineering, Granite & Stone Fabrication",
    sla: "12 to 24 hours",
    coordinates: { lat: 12.8167, lng: 77.6917 }
  },
  {
    slug: "bidadi-harohalli",
    name: "Bidadi & Harohalli Mega Industrial Belt",
    district: "Ramanagara",
    tier: 1,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Bidadi KIADB Phase 1-2", "Harohalli Industrial Area Phase 1-4", "Kumbalgodu Industrial Area", "Kanakapura Road Cluster"],
    highways: "NH-275 Bengaluru-Mysuru Expressway & NH-948 Kanakapura Road",
    keySectors: "Automotive OEM Manufacturing, Food & Beverage Processing, Plastics & Packaging, Heavy Engineering",
    sla: "24 hours",
    coordinates: { lat: 12.7972, lng: 77.3878 }
  },
  {
    slug: "narasapura-vemagal",
    name: "Narasapura & Vemagal Industrial Corridor",
    district: "Kolar",
    tier: 1,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Narasapura KIADB Industrial Area", "Vemagal Industrial Area", "Malur Industrial Area", "Kolar Gold Fields (KGF) Industrial Area"],
    highways: "NH-75 & Bengaluru-Chennai Expressway",
    keySectors: "Electric Vehicles (EV), Two-Wheeler OEMs, Electronics Contract Manufacturing, Cold Storages, Agro Food Processing",
    sla: "24 hours",
    coordinates: { lat: 13.1469, lng: 78.0164 }
  },
  {
    slug: "dobbaspet-nelamangala",
    name: "Dobbaspet & Nelamangala Logistics Belt",
    district: "Bengaluru Rural",
    tier: 1,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Dobbaspet KIADB Phase 1-4", "Nelamangala Logistics Corridor", "Dasanapura APMC Hub", "Makali Industrial Area", "Madanayakanahalli"],
    highways: "NH-48 Mumbai-Bengaluru Highway & STRR Interchanges",
    keySectors: "Central Distribution Warehousing, FMCG Storage, Structural Steel Fabrication, Heavy Equipment Storage",
    sla: "12 to 24 hours",
    coordinates: { lat: 13.2389, lng: 77.2439 }
  },
  {
    slug: "devanahalli-doddaballapur",
    name: "Devanahalli Aerospace SEZ & Doddaballapur",
    district: "Bengaluru Rural",
    tier: 1,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Devanahalli Aerospace & Hardware Park", "Kempegowda International Airport (KIA) Cargo SEZ", "Doddaballapur Apparel Park", "Bashettihalli Industrial Area"],
    highways: "NH-44 Bellary Road & STRR North Loop",
    keySectors: "Aerospace & Defence Components, Semiconductor/EMS Assembly, Air Cargo & Cold Chain, Garment Exports",
    sla: "24 hours",
    coordinates: { lat: 13.2483, lng: 77.7126 }
  },
  {
    slug: "whitefield-mahadevapura",
    name: "Whitefield, EPIP & Mahadevapura Tech-Industrial Zone",
    district: "Bengaluru Urban",
    tier: 1,
    wageZone: "Zone I (BBMP / Bengaluru Urban)",
    clusters: ["Export Promotion Industrial Park (EPIP)", "ITPL Campus Belt", "Hoodi Industrial Area", "KR Puram Warehousing Belt", "Outer Ring Road (ORR)"],
    highways: "Whitefield Main Road, ORR & Old Madras Road",
    keySectors: "IT Parks, Corporate Campuses, High-Tech R&D, Corporate Facility Management, Commercial Shifting",
    sla: "12 to 24 hours",
    coordinates: { lat: 12.9844, lng: 77.7289 }
  },
  {
    slug: "electronic-city-bommanahalli",
    name: "Electronic City & Bommanahalli Apparel Cluster",
    district: "Bengaluru Urban",
    tier: 1,
    wageZone: "Zone I (BBMP / Bengaluru Urban)",
    clusters: ["Electronic City Phase 1-2", "Bommanahalli Garment Belt", "Kudlu Gate", "Begur Road Industrial Cluster", "Singasandra"],
    highways: "NH-44 Hosur Road & Bannerghatta Road",
    keySectors: "Software Tech Parks, Hardware Prototyping, Garment & Textile Manufacturing, Corporate Housekeeping",
    sla: "12 to 24 hours",
    coordinates: { lat: 12.8452, lng: 77.6602 }
  },
  {
    slug: "yeshwanthpur-rajajinagar",
    name: "Yeshwanthpur APMC & Rajajinagar Industrial Estate",
    district: "Bengaluru Urban",
    tier: 1,
    wageZone: "Zone I (BBMP / Bengaluru Urban)",
    clusters: ["Yeshwanthpur APMC Yard", "Rajajinagar Industrial Suburb", "Kamakshipalya Industrial Estate", "Magadi Road Karkhanas"],
    highways: "Tumakuru Road, Magadi Road & Outer Ring Road",
    keySectors: "Agro Commodity Trade, Hamali Loading/Unloading, Printing Presses, Machine Lathes, Small Scale Fabrication",
    sla: "12 to 24 hours",
    coordinates: { lat: 13.0182, lng: 77.5458 }
  },

  // ─── TIER 2: MAJOR REGIONAL INDUSTRIAL HUBS ─────────────────────────────────
  {
    slug: "tumakuru-vasanthanarasapura",
    name: "Tumakuru & Vasanthanarasapura (CBIC Node)",
    district: "Tumakuru",
    tier: 2,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Vasanthanarasapura KIADB Phase 1-3", "Antharasanahalli Industrial Area", "Hirehalli Industrial Area", "Sira Industrial Area", "Gubbi Industrial Area"],
    highways: "NH-48, NH-73 & Chennai-Bengaluru-Mumbai Industrial Corridor (CBIC)",
    keySectors: "Machine Tool Park, Integrated Food Park, Automotive Foundry, Heavy Engineering, Regional 3PL Hub",
    sla: "24 hours",
    coordinates: { lat: 13.3409, lng: 77.1010 }
  },
  {
    slug: "mysuru-nanjangud",
    name: "Mysuru & Nanjangud Industrial Belt",
    district: "Mysuru",
    tier: 2,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Hebbal Industrial Area", "Hootagalli Industrial Area", "Metagalli", "Koorgalli", "Nanjangud Industrial Area", "Thandya Industrial Area", "Kadakola Inland Container Depot"],
    highways: "NH-275 Expressway & NH-766 Ooty Road",
    keySectors: "Automotive Tyres, FMCG Manufacturing, Electronics & IT, Food Processing, Textile Mills",
    sla: "24 to 48 hours",
    coordinates: { lat: 12.2958, lng: 76.6394 }
  },
  {
    slug: "mangaluru-baikampady",
    name: "Mangaluru, Baikampady & MSEZ (Coastal Port)",
    district: "Dakshina Kannada",
    tier: 2,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Baikampady Industrial Area", "Mangalore Special Economic Zone (MSEZ)", "New Mangalore Port (Panambur)", "Surathkal", "Mulki", "Bantwal Industrial Estate"],
    highways: "NH-66 Coastal Highway & NH-75",
    keySectors: "Port Cargo & Container Destuffing, Petrochemicals & Refineries, Marine & Seafood Processing, Cold Storages, Heavy Logistics",
    sla: "24 to 48 hours",
    coordinates: { lat: 12.9141, lng: 74.8560 }
  },
  {
    slug: "hubballi-dharwad",
    name: "Hubballi-Dharwad Industrial Corridor",
    district: "Dharwad",
    tier: 2,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Belur Industrial Area", "Tarihal Industrial Area", "Gokul Road Industrial Estate", "Sattur Industrial Area", "Kotur & Itigatti SEZ", "Rayapur"],
    highways: "NH-48 Mumbai-Bengaluru Highway & NH-52",
    keySectors: "Commercial Vehicles & Buses, Engineering Valves, Agro Machinery, FMCG Warehousing, Logistics Hub",
    sla: "24 to 48 hours",
    coordinates: { lat: 15.3647, lng: 75.1240 }
  },
  {
    slug: "belagavi-foundry-cluster",
    name: "Belagavi Foundry & Aerospace Belt",
    district: "Belagavi",
    tier: 2,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Udyambag Industrial Estate", "Machhe Industrial Area", "Honaga Industrial Estate", "Kakati", "Hattargi SEZ", "Gokak Industrial Estate"],
    highways: "NH-48 & Goa-Belagavi Road",
    keySectors: "Foundry & Precision Castings, Hydraulics, Aerospace Precision Components, Sugar & Agro Mills",
    sla: "24 to 48 hours",
    coordinates: { lat: 15.8497, lng: 74.4977 }
  },
  {
    slug: "ballari-toranagallu-steel",
    name: "Ballari, Toranagallu & Hosapete Steel Belt",
    district: "Ballari",
    tier: 2,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Toranagallu Integrated Steel Belt", "Kudithini Industrial Area", "Mundargi Industrial Area", "Hosapete Industrial Zone", "Siruguppa"],
    highways: "NH-67 & NH-50",
    keySectors: "Integrated Steel Plants, Heavy Metal Fabrication, Mining Ancillaries, Pellet Plants, Denim & Garments",
    sla: "24 to 48 hours",
    coordinates: { lat: 15.1394, lng: 76.9214 }
  },

  // ─── TIER 3: HEAVY INDUSTRY, AGRO & CEMENT BELTS ────────────────────────────
  {
    slug: "kalaburagi-sedam-cement",
    name: "Kalaburagi & Sedam Industrial Belt",
    district: "Kalaburagi",
    tier: 3,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Nandur-Kesaratgi Industrial Area", "Sedam Cement Belt", "Shahabad Heavy Engineering", "Chittapur Industrial Area", "Jewargi"],
    highways: "NH-50 & NH-150",
    keySectors: "Cement Plants, Stone Quarrying & Polishing, Pulses & Dal Mills, Agro Logistics",
    sla: "48 hours",
    coordinates: { lat: 17.3297, lng: 76.8343 }
  },
  {
    slug: "bidar-kolhar-pharma",
    name: "Bidar & Kolhar Pharma Industrial Area",
    district: "Bidar",
    tier: 3,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Kolhar Industrial Area", "Naubad Industrial Area", "Humnabad Industrial Estate", "Basavakalyan"],
    highways: "NH-65 & NH-50",
    keySectors: "Bulk Drugs & Pharmaceuticals, Chemical Formulations, Agro Processing, Sugar Mills",
    sla: "48 hours",
    coordinates: { lat: 17.9104, lng: 77.5199 }
  },
  {
    slug: "davanagere-harihar",
    name: "Davanagere & Harihar Industrial Cluster",
    district: "Davanagere",
    tier: 3,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Karur Industrial Area", "Harihar Industrial Estate", "Lokikere Industrial Area", "Channagiri Road"],
    highways: "NH-48 Mumbai-Bengaluru Highway",
    keySectors: "Textile Mills, Precision Machine Engineering, Rice & Agro Mills, Warehousing",
    sla: "24 to 48 hours",
    coordinates: { lat: 14.4644, lng: 75.9218 }
  },
  {
    slug: "shivamogga-bhadravathi",
    name: "Shivamogga & Bhadravathi Metal Belt",
    district: "Shivamogga",
    tier: 3,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Machenahalli Industrial Area", "Bhadravathi Steel & Paper Belt", "Sagar Industrial Estate", "Shikaripura"],
    highways: "NH-69 & NH-206",
    keySectors: "Iron & Steel Casting, Paper Mills, Auto Ancillaries, Spice & Arecanut Processing",
    sla: "24 to 48 hours",
    coordinates: { lat: 13.9299, lng: 75.5681 }
  },
  {
    slug: "hassan-growth-centre",
    name: "Hassan Growth Centre & SEZ",
    district: "Hassan",
    tier: 3,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Hassan Growth Centre", "Special Economic Zone (SEZ)", "Arsikere Industrial Area", "Channarayapatna"],
    highways: "NH-75 Bengaluru-Mangaluru Highway",
    keySectors: "Textile Parks, Food Processing Units, Pharmaceutical Formulations, Coffee Logistics",
    sla: "24 to 48 hours",
    coordinates: { lat: 13.0033, lng: 76.1004 }
  },
  {
    slug: "raichur-deosugur",
    name: "Raichur & Deosugur Industrial Area",
    district: "Raichur",
    tier: 3,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Deosugur Industrial Area", "Raichur Growth Centre", "Sindhanur APMC Hub", "Manvi"],
    highways: "NH-167 & State Highway 15",
    keySectors: "Thermal Power Ancillaries, Rice Milling, Cotton Ginning & Spinning, Agricultural Logistics",
    sla: "48 hours",
    coordinates: { lat: 16.2076, lng: 77.3463 }
  },
  {
    slug: "koppal-toy-cluster",
    name: "Koppal Toy Cluster & Munirabad",
    district: "Koppal",
    tier: 3,
    wageZone: "Zone III (Taluk & Other Industrial Areas)",
    clusters: ["Koppal Toy Manufacturing Cluster", "Munirabad Industrial Area", "Gangavathi Rice Belt", "Kushtagi"],
    highways: "NH-50 & NH-67",
    keySectors: "Toy & Electronics Assembly, Sponge Iron, Rice Milling, Packaging Units",
    sla: "48 hours",
    coordinates: { lat: 15.3444, lng: 76.1557 }
  },
  {
    slug: "yadgir-kadechur",
    name: "Yadgir & Kadechur Industrial Park",
    district: "Yadgir",
    tier: 3,
    wageZone: "Zone III (Taluk & Other Industrial Areas)",
    clusters: ["Kadechur Industrial Area", "Badiyal Industrial Estate", "Shahapur Industrial Zone", "Shorapur"],
    highways: "NH-150 & State Highway 19",
    keySectors: "Bulk Drug Manufacturing, Textile Units, Cement Handling, Cotton Processing",
    sla: "48 hours",
    coordinates: { lat: 16.7615, lng: 77.1378 }
  },
  {
    slug: "mandya-tubinkere",
    name: "Mandya & Tubinkere Industrial Estate",
    district: "Mandya",
    tier: 3,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Tubinkere Industrial Area", "Maddur Industrial Estate", "Srirangapatna Agro Belt", "Malavalli"],
    highways: "NH-275 Bengaluru-Mysuru Expressway",
    keySectors: "Sugar & Jaggery Processing, Silk & Sericulture Units, Food Packaging, Ancillary Shifting",
    sla: "24 hours",
    coordinates: { lat: 12.5218, lng: 76.8951 }
  },

  // ─── TIER 4: REMAINING DISTRICTS & REGIONAL AGRO/MSME HUBS ──────────────────
  {
    slug: "udupi-manipal",
    name: "Udupi & Manipal Industrial Zone",
    district: "Udupi",
    tier: 4,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Shivalli Industrial Area", "Manipal Printing Belt", "Padubidri Industrial Zone", "Kundapura Industrial Area", "Karkala"],
    highways: "NH-66 Coastal Highway & NH-169A",
    keySectors: "Printing & Publishing, Seafood Cold Chains, Power Plant Support, Institutional Housekeeping",
    sla: "24 to 48 hours",
    coordinates: { lat: 13.3409, lng: 74.7421 }
  },
  {
    slug: "chitradurga-kelagote",
    name: "Chitradurga & Kelagote Industrial Area",
    district: "Chitradurga",
    tier: 4,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Kelagote Industrial Estate", "Hiriyur Industrial Area", "Challakere Oil Mill Hub", "Holalkere"],
    highways: "NH-48 & NH-150A",
    keySectors: "Wind & Solar Farm Support, Oil Mills, Cotton Processing, Warehouse Hamali",
    sla: "24 to 48 hours",
    coordinates: { lat: 14.2251, lng: 76.3980 }
  },
  {
    slug: "bagalkote-navanagar",
    name: "Bagalkote & Navanagar Industrial Area",
    district: "Bagalkote",
    tier: 4,
    wageZone: "Zone III (Taluk & Other Industrial Areas)",
    clusters: ["Navanagar Industrial Estate", "Mudhol Sugar Belt", "Jamkhandi Textile Cluster", "Ilkal Saree & Granite Hub", "Guledgudda"],
    highways: "NH-218 & State Highway 20",
    keySectors: "Sugar Mills, Cement Plants, Granite Quarrying, Handloom/Powerloom Weaving",
    sla: "48 hours",
    coordinates: { lat: 16.1817, lng: 75.6958 }
  },
  {
    slug: "vijayapura-aliyabad",
    name: "Vijayapura & Aliyabad Industrial Area",
    district: "Vijayapura",
    tier: 4,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Aliyabad Industrial Area", "Mahalbagayat Industrial Estate", "Indi Agro Hub", "Sindagi", "Basavana Bagewadi"],
    highways: "NH-50 & NH-52",
    keySectors: "Grape Processing & Wineries, Horticulture Cold Storage, Agro Commodity Hamali, Sugar Ancillaries",
    sla: "48 hours",
    coordinates: { lat: 16.8302, lng: 75.7100 }
  },
  {
    slug: "gadag-narasapur",
    name: "Gadag & Narasapur Industrial Area",
    district: "Gadag",
    tier: 4,
    wageZone: "Zone III (Taluk & Other Industrial Areas)",
    clusters: ["Narasapur Industrial Estate", "Laxmeshwar Weaving Belt", "Mundargi Agro Cluster", "Ron"],
    highways: "NH-67 & State Highway 45",
    keySectors: "Cotton Ginning, Powerlooms, Oil Mills, Renewable Energy Ancillaries",
    sla: "48 hours",
    coordinates: { lat: 15.4298, lng: 75.6300 }
  },
  {
    slug: "haveri-byadgi",
    name: "Haveri & Byadgi Spice Logistics Hub",
    district: "Haveri",
    tier: 4,
    wageZone: "Zone III (Taluk & Other Industrial Areas)",
    clusters: ["Byadgi APMC Yard (Asia's Largest Chilli Hub)", "Ranebennur Seed Logistics", "Haveri Industrial Area", "Shiggaon"],
    highways: "NH-48 Mumbai-Bengaluru Highway",
    keySectors: "Spice Warehousing, Hamali Loading/Unloading, Seed Processing & Packaging, Cold Storages",
    sla: "24 to 48 hours",
    coordinates: { lat: 14.7937, lng: 75.3991 }
  },
  {
    slug: "uttara-kannada-karwar",
    name: "Uttara Kannada, Karwar & Dandeli Belt",
    district: "Uttara Kannada",
    tier: 4,
    wageZone: "Zone III (Taluk & Other Industrial Areas)",
    clusters: ["Karwar Port Logistics", "Dandeli Paper & Timber Mills", "Sirsi Spice Hub", "Kumta & Ankola Coastal Belt", "Bhatkal"],
    highways: "NH-66 Coastal Highway & NH-63",
    keySectors: "Paper Manufacturing, Timber Processing, Marine Fisheries, Port Warehousing, Tourism Facility Support",
    sla: "48 hours",
    coordinates: { lat: 14.8136, lng: 74.1298 }
  },
  {
    slug: "chikkaballapur-gauribidanur",
    name: "Chikkaballapur & Gauribidanur Industrial Area",
    district: "Chikkaballapur",
    tier: 4,
    wageZone: "Zone III (Taluk & Other Industrial Areas)",
    clusters: ["Gauribidanur Industrial Area", "Chikkaballapur Industrial Estate", "Bagepalli Agro Belt", "Chintamani Silk Hub", "Sidlaghatta"],
    highways: "NH-44 Hyderabad-Bengaluru Highway",
    keySectors: "Silk Reeling, Apparel & Garments, Agricultural Warehousing, Construction Material Handling",
    sla: "24 hours",
    coordinates: { lat: 13.4325, lng: 77.7275 }
  },
  {
    slug: "chikkamagaluru-kadur",
    name: "Chikkamagaluru & Kadur Industrial Area",
    district: "Chikkamagaluru",
    tier: 4,
    wageZone: "Zone III (Taluk & Other Industrial Areas)",
    clusters: ["Kadur Industrial Estate", "Birur Logistics Point", "Tarikere Industrial Area", "Chikkamagaluru Coffee Belt"],
    highways: "NH-173 & NH-206",
    keySectors: "Coffee Curing & Processing, Agro Warehousing, Heavy Vehicle Maintenance, Hospitality Support",
    sla: "48 hours",
    coordinates: { lat: 13.3161, lng: 75.7720 }
  },
  {
    slug: "kodagu-kushalnagar",
    name: "Kodagu & Kushalnagar Industrial Estate",
    district: "Kodagu",
    tier: 4,
    wageZone: "Zone III (Taluk & Other Industrial Areas)",
    clusters: ["Kushalnagar Industrial Area", "Madikeri Commercial Hub", "Virajpet Spice Belt", "Gonikoppal"],
    highways: "NH-275 Mysuru-Mangaluru Road",
    keySectors: "Coffee & Spice Processing, Eco-Resort Facility Management, Cold Chain Logistics",
    sla: "48 to 72 hours",
    coordinates: { lat: 12.4558, lng: 75.9610 }
  },
  {
    slug: "chamarajanagar-badanaguppe",
    name: "Chamarajanagar & Badanaguppe Industrial Area",
    district: "Chamarajanagar",
    tier: 4,
    wageZone: "Zone III (Taluk & Other Industrial Areas)",
    clusters: ["Badanaguppe-Kellamballi KIADB Industrial Area", "Kollegal Silk Belt", "Gundlupet Agro Corridor", "Santhemarahalli"],
    highways: "NH-766 & NH-209",
    keySectors: "Granite Quarrying & Polishing, Silk Reeling, Agro Commodity Loading, Textile Weaving",
    sla: "48 hours",
    coordinates: { lat: 11.9261, lng: 76.9437 }
  },
  {
    slug: "vijayanagara-hosapete",
    name: "Vijayanagara & Hosapete Industrial Belt",
    district: "Vijayanagara",
    tier: 4,
    wageZone: "Zone II (City Corporations / District HQ)",
    clusters: ["Hosapete Industrial Estate", "Kampli Sugar & Rice Belt", "Kudligi Industrial Zone", "Hagaribommanahalli"],
    highways: "NH-67 & NH-50",
    keySectors: "Steel Processing Ancillaries, Mining Support, Rice & Sugar Milling, Heavy Logistics",
    sla: "24 to 48 hours",
    coordinates: { lat: 15.2689, lng: 76.3909 }
  }
];

export default KARNATAKA_INDUSTRIAL_CLUSTERS;
