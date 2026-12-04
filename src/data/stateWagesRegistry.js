/**
 * src/data/stateWagesRegistry.js
 * ─────────────────────────────────────────────────────────────────────────────
 * METRO MITRA — State Minimum Wages, Skill Boards & Local Statutory Contexts
 * Used across Tier 1/2/3 ITI Hiring & Worker Job pages for real data grounding.
 */

export const STATE_WAGES_REGISTRY = {
  'west-bengal': {
    stateSlug: 'west-bengal',
    stateName: 'West Bengal',
    stateCode: 'WB',
    regionZone: 'east',
    authorityName: 'Labour Commissionerate, Government of West Bengal',
    itiBoard: 'WBSCT&VE&SD (SCVT West Bengal) + DGT NCVT',
    industrialBody: 'WBIDC (West Bengal Industrial Development Corporation)',
    complianceNotes: 'West Bengal Shops & Establishments compliance, WB Minimum Wages notification (Zone A: Municipal Corporations/Industrial Belts; Zone B: Other Areas), and mandatory NCVT/SCVT trade verification.',
    wageBands: {
      skilledDailyMin: 485,
      skilledDailyMax: 650,
      highlySkilledDailyMin: 560,
      highlySkilledDailyMax: 850,
      monthlyFresherRange: '₹15,000 – ₹21,000',
      monthlyExperiencedRange: '₹22,000 – ₹34,000',
      zonesSummary: 'Zone A (Kolkata, Howrah, Salt Lake, Durgapur, Asansol, Siliguri, Haldia) & Zone B'
    },
    highlights: 'Strong demand in foundries (Howrah), logistics & cold chain (Dankuni), IT/data centers (Salt Lake Sector V & New Town), petrochemicals (Haldia), and steel (Durgapur/Asansol).'
  },
  'karnataka': {
    stateSlug: 'karnataka',
    stateName: 'Karnataka',
    stateCode: 'KA',
    regionZone: 'south',
    authorityName: 'Department of Labour, Government of Karnataka',
    itiBoard: 'Karnataka DET (SCVT Karnataka) & Tata Technologies Upgraded ITI Network + NCVT',
    industrialBody: 'KIADB (Karnataka Industrial Areas Development Board) & KSSIDC',
    complianceNotes: 'Karnataka Labour Department VDA-linked minimum wage slabs across Zones I–IV, KIADB industrial park entry permits, and modern EV/CNC/Mechatronics skill validation.',
    wageBands: {
      skilledDailyMin: 640,
      skilledDailyMax: 880,
      highlySkilledDailyMin: 760,
      highlySkilledDailyMax: 1150,
      monthlyFresherRange: '₹18,000 – ₹24,500',
      monthlyExperiencedRange: '₹25,000 – ₹42,000',
      zonesSummary: 'Zone I (BBMP Bengaluru), Zone II (District HQs/KIADB Belts), Zones III & IV'
    },
    highlights: 'Upgraded Tata Technologies–partnered ITIs make Karnataka a prime hub for EV mechanics, CNC/VMC programmers, aerospace tooling fitters, semiconductor support techs, and data center BMS operators.'
  },
  'maharashtra': {
    stateSlug: 'maharashtra',
    stateName: 'Maharashtra',
    stateCode: 'MH',
    regionZone: 'west',
    authorityName: 'Office of the Commissioner of Labour, Maharashtra',
    itiBoard: 'DVET Maharashtra & MSBSD (Maharashtra State Board of Skill Development) + NCVT',
    industrialBody: 'MIDC (Maharashtra Industrial Development Corporation)',
    complianceNotes: 'Maharashtra Minimum Wages Special Allowance (Zone I Mumbai/Pune/Thane; Zone II Nashik/Nagpur/Aurangabad; Zone III), MIDC factory floor safety norms, and Mathadi Act awareness where applicable.',
    wageBands: {
      skilledDailyMin: 610,
      skilledDailyMax: 850,
      highlySkilledDailyMin: 720,
      highlySkilledDailyMax: 1100,
      monthlyFresherRange: '₹17,500 – ₹24,000',
      monthlyExperiencedRange: '₹24,500 – ₹40,000',
      zonesSummary: 'Zone I (MMR, Pune PCMC/Chakan), Zone II (Nashik, Nagpur, Aurangabad), Zone III'
    },
    highlights: 'India’s largest concentration of MIDC automotive clusters (Chakan, PCMC, Waluj), hyperscale data centers (Airoli, Mahape, Rabale), and mega 3PL logistics (Bhiwandi, Taloja).'
  },
  'gujarat': {
    stateSlug: 'gujarat',
    stateName: 'Gujarat',
    stateCode: 'GJ',
    regionZone: 'west',
    authorityName: 'Labour, Skill Development & Employment Department, Gujarat',
    itiBoard: 'DET Gujarat (NCVT / GCVT) & Kaushalya Skill University Alignment',
    industrialBody: 'GIDC (Gujarat Industrial Development Corporation)',
    complianceNotes: 'Gujarat GIDC factory safety clearances, Gujarat Minimum Wages skilled notifications, and specialized petrochemical/semiconductor cleanroom certifications.',
    wageBands: {
      skilledDailyMin: 520,
      skilledDailyMax: 760,
      highlySkilledDailyMin: 620,
      highlySkilledDailyMax: 980,
      monthlyFresherRange: '₹16,000 – ₹22,000',
      monthlyExperiencedRange: '₹23,000 – ₹36,000',
      zonesSummary: 'Zone I (Ahmedabad/Sanand, Surat, Vadodara, Rajkot) & Zone II GIDC Belts'
    },
    highlights: 'High demand in Sanand EV/semiconductor fabrication zones, Hazira/Dahej petrochemical & LNG complexes, and Mundra port warehousing.'
  },
  'tamil-nadu': {
    stateSlug: 'tamil-nadu',
    stateName: 'Tamil Nadu',
    stateCode: 'TN',
    regionZone: 'south',
    authorityName: 'Department of Labour Welfare & Skill Development, Tamil Nadu',
    itiBoard: 'DET Tamil Nadu & TNSDC (Naan Mudhalvan ITI Modernization) + NCVT',
    industrialBody: 'SIPCOT & SIDCO Industrial Estates',
    complianceNotes: 'Tamil Nadu Minimum Wages Dearness Allowance (DA) revisions, SIPCOT factory safety induction, and multi-shift automotive OEM skill checks.',
    wageBands: {
      skilledDailyMin: 580,
      skilledDailyMax: 820,
      highlySkilledDailyMin: 690,
      highlySkilledDailyMax: 1050,
      monthlyFresherRange: '₹17,000 – ₹23,000',
      monthlyExperiencedRange: '₹24,000 – ₹38,000',
      zonesSummary: 'Zone A (Chennai, Sriperumbudur, Oragadam, Coimbatore, Hosur) & Zone B'
    },
    highlights: 'Dense automotive, EV, and CNC machining demand across Sriperumbudur, Oragadam, Hosur, and Coimbatore SIDCO clusters.'
  },
  'delhi-ncr': {
    stateSlug: 'delhi-ncr',
    stateName: 'Delhi NCR (DL / HR / UP)',
    stateCode: 'DL',
    regionZone: 'north',
    authorityName: 'Delhi Labour Dept / Haryana Labour Dept / UP Labour Commissionerate',
    itiBoard: 'DTTE Delhi, Haryana Skill Development & UPSDM + NCVT',
    industrialBody: 'DSIIDC, HSIIDC (IMT Manesar) & Noida/Greater Noida Authorities',
    complianceNotes: 'Tri-state NCR wage compliance (Delhi NCT skilled minimum wage leads North India, aligned alongside Haryana IMT Manesar and UP Noida/Ghaziabad rates).',
    wageBands: {
      skilledDailyMin: 780,
      skilledDailyMax: 980,
      highlySkilledDailyMin: 860,
      highlySkilledDailyMax: 1200,
      monthlyFresherRange: '₹19,500 – ₹25,500',
      monthlyExperiencedRange: '₹26,000 – ₹42,000',
      zonesSummary: 'Delhi NCT, Gurugram/IMT Manesar/Faridabad (HR), Noida/Greater Noida/Ghaziabad (UP)'
    },
    highlights: 'Massive concentration of electronics manufacturing (Noida/Greater Noida), automotive plants (IMT Manesar/Bhiwadi), and commercial HVAC/BMS buildings.'
  },
  'telangana-andhra-pradesh': {
    stateSlug: 'telangana-andhra-pradesh',
    stateName: 'Telangana & Andhra Pradesh',
    stateCode: 'TS',
    regionZone: 'south',
    authorityName: 'Telangana & AP Labour Departments',
    itiBoard: 'DET Telangana / APSSDC & NCVT',
    industrialBody: 'TGIIC / APIIC & Sri City Multi-Product SEZ',
    complianceNotes: 'Zone-based skilled wage benchmarks for Pharma City, HITEC City commercial BMS towers, Vizag industrial parks, and Sri City SEZ units.',
    wageBands: {
      skilledDailyMin: 560,
      skilledDailyMax: 790,
      highlySkilledDailyMin: 660,
      highlySkilledDailyMax: 990,
      monthlyFresherRange: '₹16,500 – ₹22,500',
      monthlyExperiencedRange: '₹23,000 – ₹37,000',
      zonesSummary: 'Hyderabad Metro/Patancheru, Visakhapatnam (Vizag), Vijayawada, Sri City & Tirupati'
    },
    highlights: 'Pharmaceutical cleanroom utilities (Jeedimetla/Pharma City), IT data centers (HITEC City/Vizag), and Sri City SEZ electronics assembly.'
  },
  'rajasthan': {
    stateSlug: 'rajasthan',
    stateName: 'Rajasthan',
    stateCode: 'RJ',
    regionZone: 'north',
    authorityName: 'Labour Department, Government of Rajasthan',
    itiBoard: 'DTE Rajasthan & RSLDC + NCVT',
    industrialBody: 'RIICO Industrial Areas',
    complianceNotes: 'RIICO estate compliance across Neemrana Japanese Zone, Sitapura Jaipur, and Kota/Udaipur stone & chemical clusters.',
    wageBands: {
      skilledDailyMin: 460,
      skilledDailyMax: 680,
      highlySkilledDailyMin: 540,
      highlySkilledDailyMax: 850,
      monthlyFresherRange: '₹15,000 – ₹20,000',
      monthlyExperiencedRange: '₹21,000 – ₹33,000',
      zonesSummary: 'RIICO Sitapura, Neemrana-Bhiwadi Belt, Kota, Udaipur'
    },
    highlights: 'Strong demand for CNC operators, ceramic/auto technicians in Neemrana, and solar PV installation crews across western Rajasthan.'
  },
  'odisha': {
    stateSlug: 'odisha',
    stateName: 'Odisha',
    stateCode: 'OD',
    regionZone: 'east',
    authorityName: 'Labour & ESI Department, Government of Odisha',
    itiBoard: 'SCTEVT Odisha (World Skill Center Alignment) + NCVT',
    industrialBody: 'IDCO Industrial Estates',
    complianceNotes: 'IDCO heavy metallurgy, port cargo handling, and thermal power utility compliance across Rourkela, Kalinganagar, and Paradeep.',
    wageBands: {
      skilledDailyMin: 495,
      skilledDailyMax: 700,
      highlySkilledDailyMin: 565,
      highlySkilledDailyMax: 880,
      monthlyFresherRange: '₹15,500 – ₹21,000',
      monthlyExperiencedRange: '₹22,000 – ₹34,000',
      zonesSummary: 'Bhubaneswar, Rourkela Steel Belt, Kalinganagar, Paradeep Port'
    },
    highlights: 'Heavy industrial fitters, high-pressure TIG/ARC welders, millwright mechanics, and port MHE operators.'
  },
  'jharkhand': {
    stateSlug: 'jharkhand',
    stateName: 'Jharkhand',
    stateCode: 'JH',
    regionZone: 'east',
    authorityName: 'Department of Labour, Employment, Training & Skill Development, Jharkhand',
    itiBoard: 'Jharkhand Directorate of Employment & Training + NCVT',
    industrialBody: 'JIADA (Adityapur, Ranchi, Bokaro Industrial Areas)',
    complianceNotes: 'JIADA automotive foundry and steel plant statutory wage adherence across Jamshedpur, Ranchi, and Bokaro.',
    wageBands: {
      skilledDailyMin: 480,
      skilledDailyMax: 690,
      highlySkilledDailyMin: 560,
      highlySkilledDailyMax: 860,
      monthlyFresherRange: '₹15,000 – ₹20,500',
      monthlyExperiencedRange: '₹21,500 – ₹34,000',
      zonesSummary: 'Adityapur (Jamshedpur), Ranchi, Bokaro Steel City'
    },
    highlights: 'Home to 1,200+ auto ancillary units in Adityapur needing CNC machinists, tool makers, and foundry welders.'
  },
  'madhya-pradesh': {
    stateSlug: 'madhya-pradesh',
    stateName: 'Madhya Pradesh',
    stateCode: 'MP',
    regionZone: 'west',
    authorityName: 'Labour Department, Government of Madhya Pradesh',
    itiBoard: 'MPDTE & NCVT',
    industrialBody: 'MPIDC (Pithampur, Mandideep Industrial Areas)',
    complianceNotes: 'MPIDC pharmaceutical and automotive manufacturing standards across Pithampur and Bhopal.',
    wageBands: {
      skilledDailyMin: 465,
      skilledDailyMax: 670,
      highlySkilledDailyMin: 540,
      highlySkilledDailyMax: 830,
      monthlyFresherRange: '₹14,500 – ₹20,000',
      monthlyExperiencedRange: '₹20,500 – ₹32,000',
      zonesSummary: 'Pithampur (Indore SEZ), Mandideep (Bhopal)'
    },
    highlights: 'Automotive testing, pharma HVAC maintenance, and industrial piping across Pithampur and Bhopal.'
  },
  'punjab-himachal': {
    stateSlug: 'punjab-himachal',
    stateName: 'Punjab & Himachal Pradesh',
    stateCode: 'PB',
    regionZone: 'north',
    authorityName: 'Labour Commissioner Punjab / Himachal Pradesh',
    itiBoard: 'PSBTE&IT & HP Takniki Shiksha Board + NCVT',
    industrialBody: 'PSIEC & BBNDA (Baddi-Barotiwala-Nalagarh)',
    complianceNotes: 'Pharma cleanroom HVAC compliance in Baddi alongside Ludhiana light-engineering and Mohali IT facility standards.',
    wageBands: {
      skilledDailyMin: 510,
      skilledDailyMax: 730,
      highlySkilledDailyMin: 600,
      highlySkilledDailyMax: 920,
      monthlyFresherRange: '₹15,500 – ₹21,500',
      monthlyExperiencedRange: '₹22,000 – ₹35,000',
      zonesSummary: 'Ludhiana Focal Point, Mohali IT Sector, Baddi Pharma Hub'
    },
    highlights: 'CNC turning/machining in Ludhiana and cleanroom utility/boiler operations in Baddi pharma corridors.'
  },
  'kerala': {
    stateSlug: 'kerala',
    stateName: 'Kerala',
    stateCode: 'KL',
    regionZone: 'south',
    authorityName: 'Department of Labour & Skills, Government of Kerala',
    itiBoard: 'DET Kerala & ASAP Kerala + NCVT',
    industrialBody: 'KINFRA Industrial Parks & Infopark / Technopark',
    complianceNotes: 'Higher coastal daily wage benchmarks aligned with Kerala skilled minimum wage schedules.',
    wageBands: {
      skilledDailyMin: 720,
      skilledDailyMax: 980,
      highlySkilledDailyMin: 820,
      highlySkilledDailyMax: 1200,
      monthlyFresherRange: '₹19,000 – ₹25,000',
      monthlyExperiencedRange: '₹26,000 – ₹42,000',
      zonesSummary: 'Kochi (Infopark/Kalamassery/Port), Thiruvananthapuram (Technopark)'
    },
    highlights: 'Port logistics, marine refrigeration/cold chain, commercial BMS facilities, and specialized MEP repairs.'
  },
  'assam': {
    stateSlug: 'assam',
    stateName: 'Assam & Northeast',
    stateCode: 'AS',
    regionZone: 'east',
    authorityName: 'Labour Commissionerate, Government of Assam',
    itiBoard: 'DECT Assam + NCVT',
    industrialBody: 'AIDC Industrial Estates & Changsari Logistics Hub',
    complianceNotes: 'NEIIPP industrial zone compliance across Guwahati, Changsari warehouses, and FMCG processing plants.',
    wageBands: {
      skilledDailyMin: 470,
      skilledDailyMax: 660,
      highlySkilledDailyMin: 550,
      highlySkilledDailyMax: 840,
      monthlyFresherRange: '₹15,000 – ₹20,000',
      monthlyExperiencedRange: '₹21,000 – ₹32,000',
      zonesSummary: 'Guwahati, Changsari Industrial & Logistics Corridor, Amingaon'
    },
    highlights: 'Gateway logistics hub for Northeast India requiring RAC/cold storage technicians, DG operators, and warehouse automation fitters.'
  }
};

export const PRIORITY_STATE_SLUGS = ['west-bengal', 'karnataka', 'maharashtra'];

export function getStateWageConfig(stateSlug) {
  return STATE_WAGES_REGISTRY[stateSlug] || STATE_WAGES_REGISTRY['karnataka'];
}
