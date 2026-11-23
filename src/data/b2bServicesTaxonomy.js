/**
 * MetroMitra B2B Blue-Collar Services Taxonomy
 * 10 Core Industrial Pillars for Karnataka Statewide Deployment
 */

export const B2B_SERVICES_TAXONOMY = [
  {
    slug: "warehouse-loading-unloading-labour",
    id: "warehouse-loading-unloading",
    name: "Warehouse Loading, Unloading & Hamali Labour",
    shortName: "Loading & Unloading",
    category: "Logistics & Warehousing",
    tagline: "High-throughput container stuffing, destuffing, and bulk hamali workforce",
    roles: [
      "Loading & Unloading Workers (Hamali)",
      "Container Stuffing & Destuffing Crew",
      "Warehouse Pickers, Packers & Sorters",
      "Barcode Scanning & Dispatch Helpers",
      "Forklift, Reach Truck & BOPT Operators",
      "Dock & Cross-Docking Helpers",
      "APMC Yard & Coolie Gangs"
    ],
    industries: "3PL Logistics Parks, E-Commerce Fulfillment Centres, FMCG Godowns, Cold Storages, APMC Yards, Container Freight Stations (CFS)",
    batchRange: "5 to 500+ workers per shift",
    contractTypes: "Daily Wage, Monthly Third-Party Payroll, Shift-Based, or Tonnage/Piece-Rate Contracts",
    hiringModels: ["Third-Party Payroll", "Annual Rate Contract (ARC)", "Peak Season Surge Supply", "Emergency 24-hr Mobilization"],
    compliance: "Full CLRA registration, EPF (13%), ESIC (3.25%), Group Accident Insurance, and statutory minimum wages",
    slaSummary: "12 to 24 hours mobilization across Bengaluru & Tier-1 corridors"
  },
  {
    slug: "industrial-electrician-contractors",
    id: "industrial-electrician",
    name: "Industrial & Commercial Electricians (HT/LT)",
    shortName: "Industrial Electricians",
    category: "Technical MEP Trades",
    tagline: "Certified HT/LT panel technicians, 3-phase commercial wiremen & DG operators",
    roles: [
      "HT / LT Panel Board Electricians",
      "3-Phase Industrial Wiremen",
      "Diesel Generator (DG) & Substation Operators",
      "Transformer & Switchgear Technicians",
      "PLC & Automation Maintenance Electricians",
      "Commercial IT Park Electrical AMC Technicians",
      "Solar Plant O&M Electricians"
    ],
    industries: "Manufacturing Plants, KIADB Factories, IT Campuses, Data Centres, Malls, Hospitals, Renewable Energy Plants",
    batchRange: "5 to 100+ certified technicians",
    contractTypes: "Monthly Third-Party Payroll, Annual Maintenance Contract (AMC), Project-Based Supply",
    hiringModels: ["Comprehensive Electrical AMC", "Shift-Based Electrical Staffing", "Emergency Breakdown Maintenance"],
    compliance: "Licensed Wiremen / Supervisors, Statutory Safety Gear (PPE), EPF & ESIC covered",
    slaSummary: "24-hour deployment for certified electrical technicians"
  },
  {
    slug: "commercial-plumbing-utility-manpower",
    id: "commercial-plumbing",
    name: "Commercial Plumbers & Utility Plant Operators",
    shortName: "Commercial Plumbing",
    category: "Technical MEP Trades",
    tagline: "Industrial pipeline fitters, STP/ETP/WTP plant operators & boiler attendants",
    roles: [
      "Commercial & Industrial Plumbers",
      "Heavy Pipeline & High-Pressure Fitters",
      "STP, ETP & WTP Plant Operators",
      "Industrial Boiler Attendants & Operators",
      "Fire Hydrant & Sprinkler System Plumbers",
      "Commercial Pump House Operators",
      "Compressed Air Line Technicians"
    ],
    industries: "Pharmaceutical Factories, Chemical Plants, IT Tech Parks, Food Processing Units, Commercial Malls, Hospitals",
    batchRange: "5 to 100+ utility personnel",
    contractTypes: "Monthly Staffing, Turnkey Utility O&M, Annual Maintenance Contracts (AMC)",
    hiringModels: ["Facility Utility O&M", "Industrial Piping Projects", "Monthly On-Site Staffing"],
    compliance: "Strict environmental effluent compliance (KSPCB alignment), CLRA, EPF & ESIC",
    slaSummary: "24 to 48 hours mobilization"
  },
  {
    slug: "hvac-ac-appliance-technicians",
    id: "hvac-technicians",
    name: "HVAC, Commercial AC & Cold Storage Technicians",
    shortName: "HVAC & Cold Chain",
    category: "Thermal & Climate",
    tagline: "Central chiller plant operators, VRV/VRF mechanics & cold room technicians",
    roles: [
      "Industrial Chiller Plant Operators",
      "Commercial VRV / VRF & Package AC Technicians",
      "AHU, FCU & Ventilation Ducting Technicians",
      "Cold Storage & Freezing Unit Mechanics",
      "Cleanroom HVAC Maintenance Staff",
      "Commercial Kitchen & Industrial Refrigeration Techs"
    ],
    industries: "Cold Storage Chains, Agro & Meat Processing, IT Parks, Cleanroom Pharma Units, Commercial Complexes",
    batchRange: "5 to 75+ technicians",
    contractTypes: "Monthly AMC Staffing, Seasonal Peak Surge Staffing, Monthly Third-Party Payroll",
    hiringModels: ["Summer Peak Preventive Maintenance", "Round-the-Clock Chiller Operation", "Breakdown SLA Contract"],
    compliance: "Certified HVAC mechanics, safety compliant, fully insured",
    slaSummary: "24 hours mobilization across Karnataka industrial belts"
  },
  {
    slug: "carpenter-painter-fabrication-labour",
    id: "fabrication-carpentry",
    name: "Commercial Carpenters, Painters & Industrial Welders",
    shortName: "Fabrication & Carpentry",
    category: "Civil & Fabrication",
    tagline: "Export crate makers, structural ARC/MIG/TIG welders & epoxy floor painters",
    roles: [
      "Modular Office & Commercial Carpenters",
      "Export Wooden Crate, Pallet & Box Makers",
      "Industrial Shed, Structural & Epoxy Floor Painters",
      "ARC, MIG & TIG Certified Welders",
      "Structural Steel Fitters & Fabricators",
      "Sheet Metal & Duct Fabricators",
      "Industrial Masons & Waterproofing Crew"
    ],
    industries: "Export Packaging Warehouses, Heavy Engineering Factories, Commercial Fit-Outs, PEB Shed Construction",
    batchRange: "5 to 200+ skilled tradesmen",
    contractTypes: "Per-Project Contract, Monthly Industrial Maintenance, Annual Civil Maintenance",
    hiringModels: ["Turnkey Packaging Operations", "Shutdown Manpower Supply", "Long-term Factory Maintenance"],
    compliance: "Safety gear, certified welding standards, full worker statutory compliance",
    slaSummary: "24 to 48 hours deployment"
  },
  {
    slug: "factory-manufacturing-helpers",
    id: "factory-helpers",
    name: "Factory General Helpers & Production Line Workforce",
    shortName: "Factory Helpers",
    category: "Manufacturing Floor",
    tagline: "Bulk assembly line helpers, packaging staff & raw material handlers",
    roles: [
      "Factory General Helpers (Unskilled & Semi-Skilled)",
      "Assembly Line Helpers & Sub-Assembly Crew",
      "Packaging, Bottling, Strapping & Labeling Workers",
      "Raw Material Feeding & In-Plant Floor Handlers",
      "Scrap Sorting, Movement & Disposal Staff",
      "Quality Check (QC) Visual Inspectors",
      "Garment & EMS Production Floor Helpers"
    ],
    industries: "Automotive Plants, Electronics EMS Units, Garments & Apparel, Aerospace Ancillaries, Food Processing, Karkhanas",
    batchRange: "10 to 500+ workers (1, 2, or 3 shifts)",
    contractTypes: "Third-Party Payroll, CLRA Contract Labour, Peak Production Surge Staffing",
    hiringModels: ["Shift-Based Bulk Supply", "Per-Piece Production Contract", "Dedicated Factory Manpower Pool"],
    compliance: "Strict adherence to Karnataka Minimum Wages (Zones I, II, III), EPF, ESIC, Safety induction",
    slaSummary: "12 to 24 hours bulk deployment"
  },
  {
    slug: "skilled-machine-operators",
    id: "machine-operators",
    name: "CNC, VMC, Lathe & Industrial Machine Operators",
    shortName: "Machine Operators",
    category: "Precision Manufacturing",
    tagline: "Experienced CNC/VMC programmers, lathe machinists & injection molding operators",
    roles: [
      "CNC & VMC Machine Operators",
      "Conventional Lathe, Milling & Shaper Operators",
      "Plastic Injection Molding Machine Operators",
      "Press Shop, Stamping & Shearing Operators",
      "Packaging & Automated Line Operators",
      "Machine Tool Maintenance Machinists"
    ],
    industries: "Precision Engineering, Tool & Die Units, Auto Components, Aerospace Machine Shops, Plastic Injection Units",
    batchRange: "5 to 150+ ITI / experienced operators",
    contractTypes: "Monthly Contract Staffing, Temp-to-Perm Industrial Payroll, Shift Contracts",
    hiringModels: ["Skilled Technical Staffing", "Operational Shift Management", "Machine Shop Manpower"],
    compliance: "Certified ITI / Diploma technicians with background check and skill verification",
    slaSummary: "24 to 48 hours mobilization"
  },
  {
    slug: "mechanized-housekeeping-cleaning",
    id: "mechanized-housekeeping",
    name: "Mechanized Industrial Housekeeping & Facility Support",
    shortName: "Mechanized Housekeeping",
    category: "Facility Management",
    tagline: "Factory floor scrubbers, cleanroom sanitizers, pantry & office support",
    roles: [
      "Ride-On Scrubber & Industrial Sweeper Operators",
      "Factory Floor & Machinery Degreasing Crew",
      "High-Rise Facade, Glass & Truss Cleaning Manpower",
      "IT Park & Corporate Housekeeping Staff",
      "Pantry Boys, Peons & Corporate Office Attendants",
      "Pharma Cleanroom Disinfection Technicians",
      "Industrial Waste, Scrap Handling & Gardening Staff"
    ],
    industries: "IT Parks, Corporate Campuses, Warehouses, Cleanroom Pharma Facilities, Hospitals, Malls, KIADB Factories",
    batchRange: "5 to 500+ facility personnel",
    contractTypes: "Turnkey Integrated Facility Management (IFM), Monthly AMC, Shift Housekeeping",
    hiringModels: ["Comprehensive Facility Management", "Mechanized Cleaning Services", "Consumables + Manpower Contracts"],
    compliance: "Police verification, uniform & ID cards, full EPF, ESIC & Minimum Wage compliance",
    slaSummary: "12 to 24 hours mobilization"
  },
  {
    slug: "commercial-furniture-moving-rigging",
    id: "commercial-shifting",
    name: "Commercial Furniture Moving, Shifting & Heavy Rigging",
    shortName: "Commercial Shifting",
    category: "Logistics & Shifting",
    tagline: "Office workstation relocation, server moving & heavy machinery rigging labour",
    roles: [
      "Office Furniture Moving & Shifting Labour",
      "IT Workstation & Server Rack Relocation Helpers",
      "Heavy Machinery Rigging, Jacking & Shifting Labour",
      "Warehouse Heavy Racking Assembly & Dismantling Crew",
      "Bulk Carton Packing, Labelling & Moving Helpers",
      "Crane Helper & Slurry/Material Handling Riggers"
    ],
    industries: "Expanding IT Companies, Corporate Relocations, Co-Working Spaces, Relocating Factories, Expanding Warehouses",
    batchRange: "5 to 150+ shifting personnel",
    contractTypes: "Per-Project Turnkey Shifting, Daily/Weekly Bulk Deployment",
    hiringModels: ["Turnkey Office Relocation Labour", "Factory Machinery Moving", "Weekend Office Reconfiguration"],
    compliance: "Experienced rigging supervisors, safety equipment, full transit liability insurance",
    slaSummary: "12 to 24 hours deployment"
  },
  {
    slug: "statutory-contract-labour-payroll",
    id: "contract-labour-payroll",
    name: "Statutory Contract Labour & Third-Party Payroll Services",
    shortName: "Third-Party Payroll",
    category: "Compliance & Enterprise",
    tagline: "Zero-liability third-party staffing, CLRA licensing & turnkey blue-collar payroll",
    roles: [
      "CLRA Registered Contract Labour Supplier",
      "Third-Party Blue-Collar Payroll Administration",
      "On-Site Workforce Attendance & HR Coordinators",
      "Statutory Labour Compliance Officers",
      "Bulk Production Staff on External Payroll",
      "Zero Principal Employer Liability Solutions"
    ],
    industries: "All KIADB & KSSIDC Manufacturing Plants, Multi-National Warehouses, Garment Units, IT Parks, MSMEs",
    batchRange: "20 to 1,000+ blue-collar employees on outsourced payroll",
    contractTypes: "Annual Contract Staffing, Cost-Plus Management Fee, Turnkey Staffing Agreement",
    hiringModels: ["Complete Third-Party Payroll", "Contract-to-Hire", "Seasonal Contingent Staffing"],
    compliance: "100% compliance: Form I, Form V, EPF, ESIC, Professional Tax, Karnataka Labour Welfare Fund, e-Shram",
    slaSummary: "Immediate onboarding and payroll transfer within 3 to 7 working days"
  }
];

export default B2B_SERVICES_TAXONOMY;
