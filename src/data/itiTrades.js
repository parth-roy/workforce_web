/**
 * src/data/itiTrades.js
 * ─────────────────────────────────────────────────────────────────────────────
 * METRO MITRA — Complete 40 NCVT / SCVT & PM-SETU ITI Trade Taxonomy
 * Aligned strictly with DGT syllabi, wireman/supervisory permits, and MMT's
 * zero-brokerage direct hiring & job placement marketplace.
 */

export const ITI_TRADE_PILLARS = [
  { id: 'electrical-power', name: 'Core Electrical & Power', color: 'amber' },
  { id: 'hvac-datacenter', name: 'HVAC, Cooling & Data Centers', color: 'cyan' },
  { id: 'manufacturing-heavy', name: 'Manufacturing & Heavy Industry', color: 'blue' },
  { id: 'new-age-pmsetu', name: 'New-Age / PM-SETU High-Growth', color: 'emerald' },
  { id: 'mechanical-utilities', name: 'Mechanical, Plumbing & Utilities', color: 'indigo' },
  { id: 'logistics-warehousing', name: 'Logistics & Smart Warehousing', color: 'purple' }
];

export const ITI_TRADES = [
  // ── 1. CORE ELECTRICAL & POWER (Ranks 1–7) ─────────────────────────────────
  {
    rank: 1,
    slug: 'electrician',
    urlTradeSlug: 'iti-electrician',
    name: 'ITI Electrician',
    shortName: 'ITI Electrician',
    pillarId: 'electrical-power',
    pillarName: 'Core Electrical & Power',
    ncvtCode: 'CTS-042 / 2-Year Trade',
    certifications: 'NCVT / SCVT Certificate + State Wireman Permit',
    dailyHireRate: '₹650 – ₹950 / day',
    monthlyMin: 18000,
    monthlyMax: 30000,
    fresherMonthly: '₹16,000 – ₹21,000',
    experiencedMonthly: '₹22,000 – ₹34,000',
    legacyRoleSlug: 'electrician',
    coreRolesTable: [
      { role: '3-Phase Industrial Wireman', equipment: 'MCB/MCCB boards, star-delta starters, busbars, megger earth testing', cert: 'NCVT + State Wireman License' },
      { role: 'Shop-Floor Panel Maintenance', equipment: 'VFD fault codes, relay logic, motor rewinding, contactor replacement', cert: 'NCVT / SCVT (2-Yr)' },
      { role: 'Residential & Commercial Fault Tech', equipment: 'Inverter/UPS wiring, RCCB earthing, concealed conduit faults', cert: 'Aadhaar + ITI Verified' }
    ],
    pmSetuReadiness: 'Practical screening verifies multimeter load checking, earth-pit resistance testing (<2 Ohm), and LOTO lockout safety — bridging ITI classroom wiring theory to live factory distribution boards.',
    popularFor: 'Factories, commercial shops, apartment fault repairs, warehouse lighting, DG sync panels'
  },
  {
    rank: 2,
    slug: 'wireman',
    urlTradeSlug: 'iti-wireman',
    name: 'ITI Wireman',
    shortName: 'Wireman',
    pillarId: 'electrical-power',
    pillarName: 'Core Electrical & Power',
    ncvtCode: 'CTS-098 / 2-Year Trade',
    certifications: 'NCVT / SCVT Wireman + Licensing Board Permit',
    dailyHireRate: '₹600 – ₹880 / day',
    monthlyMin: 16500,
    monthlyMax: 27000,
    fresherMonthly: '₹15,000 – ₹19,500',
    experiencedMonthly: '₹20,000 – ₹29,000',
    legacyRoleSlug: 'electrician',
    coreRolesTable: [
      { role: 'Industrial Shed Conduit Wireman', equipment: 'GI/PVC conduit bending, armored SWA cable glanding, cable trays', cert: 'NCVT Wireman + Permit' },
      { role: 'Sub-Distribution Panel Technician', equipment: 'DB dressing, crimping lugs, MCB balancing across R-Y-B phases', cert: 'SCVT / NCVT Verified' },
      { role: 'Construction Site Temporary Power Tech', equipment: 'Site distribution pillars, ELCB trip testing, high-mast floodlights', cert: 'Aadhaar + Trade Tested' }
    ],
    pmSetuReadiness: 'Tested hands-on for armored cable glanding (single/double compression), color-code load balancing, and zero-leakage earth continuity before joining contractor sites.',
    popularFor: 'Commercial fit-outs, new factory wiring, residential projects, PEB sheds'
  },
  {
    rank: 3,
    slug: 'lineman',
    urlTradeSlug: 'iti-lineman',
    name: 'ITI Lineman',
    shortName: 'Lineman',
    pillarId: 'electrical-power',
    pillarName: 'Core Electrical & Power',
    ncvtCode: 'CTS Lineman / Electrical',
    certifications: 'NCVT Electrician / Wireman + Overhead Safety',
    dailyHireRate: '₹700 – ₹1,000 / day',
    monthlyMin: 18500,
    monthlyMax: 31000,
    fresherMonthly: '₹16,500 – ₹21,500',
    experiencedMonthly: '₹22,000 – ₹33,000',
    legacyRoleSlug: 'electrician',
    coreRolesTable: [
      { role: 'Overhead LT/HT Line Technician', equipment: 'ABC aerial bunched cables, pin/disc insulators, pole climbing gear', cert: 'NCVT + Safety Harness' },
      { role: 'UG Cable Jointing Assistant', equipment: 'Heat-shrink termination kits, Megger insulation testers', cert: 'SCVT / NCVT Trade' },
      { role: 'Streetlight & Feeder Crew', equipment: 'Feeder pillar timers, earthing rods, fuse carriers', cert: 'Aadhaar + ITI Verified' }
    ],
    pmSetuReadiness: 'Practical vetting includes full-body safety harness inspection, hot-line discharge rod protocol, and overhead sag-tension checks required by industrial parks and utilities.',
    popularFor: 'Industrial estates, private campuses, solar parks, distribution contractors'
  },
  {
    rank: 4,
    slug: 'ht-lt-panel-operator',
    urlTradeSlug: 'iti-ht-lt-panel-operator',
    name: 'HT/LT Panel Operator',
    shortName: 'HT/LT Panel Operator',
    pillarId: 'electrical-power',
    pillarName: 'Core Electrical & Power',
    ncvtCode: 'NCVT Electrician + Permit',
    certifications: 'NCVT ITI Electrician + CEA HT Authorization',
    dailyHireRate: '₹750 – ₹1,150 / day',
    monthlyMin: 20000,
    monthlyMax: 35000,
    fresherMonthly: '₹18,000 – ₹23,000',
    experiencedMonthly: '₹24,000 – ₹38,000',
    legacyRoleSlug: 'electrician',
    coreRolesTable: [
      { role: '11kV / 33kV VCB Panel Operator', equipment: 'Vacuum circuit breakers, SF6 switchgear, relay trip resets', cert: 'NCVT + Supervisory Permit' },
      { role: 'PCC & MCC Switchgear Technician', equipment: 'ACB racking in/out, APFC capacitor banks, kWh power factor logs', cert: 'NCVT / SCVT (2-Yr)' },
      { role: 'Shift Log & Load Balancing Tech', equipment: 'Digital multifunction meters, harmonic filters, bus coupler sync', cert: 'Aadhaar + License Checked' }
    ],
    pmSetuReadiness: 'Screened on real ACB racking procedures, APFC power-factor correction (>0.98 lag), and emergency blackout restoration steps without causing panel arc faults.',
    popularFor: 'Manufacturing factories, IT campuses, hospitals, cold storages'
  },
  {
    rank: 5,
    slug: 'dg-set-operator',
    urlTradeSlug: 'iti-dg-set-operator',
    name: 'DG Set Operator',
    shortName: 'DG Set Operator',
    pillarId: 'electrical-power',
    pillarName: 'Core Electrical & Power',
    ncvtCode: 'ITI Electrician / Diesel Mechanic',
    certifications: 'NCVT Electrician / Diesel Mechanic + AMF Knowledge',
    dailyHireRate: '₹680 – ₹980 / day',
    monthlyMin: 18000,
    monthlyMax: 30000,
    fresherMonthly: '₹16,000 – ₹21,000',
    experiencedMonthly: '₹22,000 – ₹32,000',
    legacyRoleSlug: 'electrician',
    coreRolesTable: [
      { role: '250kVA–2000kVA DG Shift Operator', equipment: 'Cummins/Kirloskar/Caterpillar controllers, AMF panels, sync relays', cert: 'NCVT Electrician/Diesel' },
      { role: 'Preventive Fuel & Lube Tech', equipment: 'Diesel day-tank logs, coolant TDS, battery specific gravity', cert: 'ITI Verified Badge' },
      { role: 'Breakdown Changeover Technician', equipment: 'Manual/Auto ATS switches, starter solenoid diagnosis', cert: 'Aadhaar + Experience' }
    ],
    pmSetuReadiness: 'Verified for AMF auto-start fault diagnosis, lube oil pressure alarm handling, and B-check preventive maintenance timing for critical 24x7 uptime sites.',
    popularFor: 'Warehouses, data centers, hotels, hospitals, industrial zones'
  },
  {
    rank: 6,
    slug: 'transformer-maintenance-technician',
    urlTradeSlug: 'iti-transformer-maintenance-technician',
    name: 'Transformer Maintenance Technician',
    shortName: 'Transformer Tech',
    pillarId: 'electrical-power',
    pillarName: 'Core Electrical & Power',
    ncvtCode: 'NCVT Electrician + Testing',
    certifications: 'NCVT ITI Electrician + High-Voltage Safety',
    dailyHireRate: '₹780 – ₹1,200 / day',
    monthlyMin: 21000,
    monthlyMax: 36000,
    fresherMonthly: '₹18,000 – ₹23,000',
    experiencedMonthly: '₹25,000 – ₹40,000',
    legacyRoleSlug: 'electrician',
    coreRolesTable: [
      { role: 'Distribution Transformer Tech', equipment: 'BDV oil dielectric kits, silica gel breather change, OLTC tap changers', cert: 'NCVT + HV Testing' },
      { role: 'Bushing & Winding Inspection Tech', equipment: 'Buchholz relay checks, WTI/OTI temperature gauges, IR testers', cert: 'SCVT / NCVT + Permit' },
      { role: 'Oil Filtration Crew Technician', equipment: 'Transformer oil filtration pumps, gasket replacement', cert: 'Aadhaar + Trade Tested' }
    ],
    pmSetuReadiness: 'Assessed on BDV oil breakdown voltage testing, Buchholz gas-trip interpretation, and OLTC preventive greasing to prevent costly plant shutdowns.',
    popularFor: 'Steel plants, foundries, MIDC substations, large commercial estates'
  },
  {
    rank: 7,
    slug: 'substation-operator',
    urlTradeSlug: 'iti-substation-operator',
    name: 'Substation Operator',
    shortName: 'Substation Operator',
    pillarId: 'electrical-power',
    pillarName: 'Core Electrical & Power',
    ncvtCode: 'NCVT Electrician',
    certifications: 'NCVT Electrician + C-Permit / Wireman License',
    dailyHireRate: '₹750 – ₹1,150 / day',
    monthlyMin: 20000,
    monthlyMax: 34000,
    fresherMonthly: '₹17,500 – ₹22,500',
    experiencedMonthly: '₹24,000 – ₹36,000',
    legacyRoleSlug: 'electrician',
    coreRolesTable: [
      { role: 'Switchyard & Bay Operator', equipment: '33kV/11kV isolators, lightning arresters, CT/PT metering yards', cert: 'NCVT + CEA Safety' },
      { role: 'Control Room Log Technician', equipment: 'SCADA alarm logging, earth-fault relays, DC battery bank chargers', cert: 'SCVT / NCVT Verified' },
      { role: 'Permits-to-Work Coordinator', equipment: 'Earth-switch locking, discharge rod grounding', cert: 'Permit Checked' }
    ],
    pmSetuReadiness: 'Checked for exact isolator vs breaker opening sequence rules and battery bank float/boost charging checks.',
    popularFor: 'KIADB/MIDC substations, industrial parks, renewable plants'
  },

  // ── 2. HVAC, COOLING & DATA CENTERS (Ranks 8–12) ───────────────────────────
  {
    rank: 8,
    slug: 'rac-technician',
    urlTradeSlug: 'iti-rac-technician',
    name: 'ITI RAC Technician',
    shortName: 'ITI AC / RAC Tech',
    pillarId: 'hvac-datacenter',
    pillarName: 'HVAC, Cooling & Data Centers',
    ncvtCode: 'CTS-053 / Mechanic RAC (2-Yr)',
    certifications: 'NCVT / SCVT Mechanic Refrigeration & Air Conditioning',
    dailyHireRate: '₹680 – ₹1,000 / day',
    monthlyMin: 18000,
    monthlyMax: 32000,
    fresherMonthly: '₹16,000 – ₹22,000',
    experiencedMonthly: '₹23,000 – ₹36,000',
    legacyRoleSlug: 'ac-technician',
    coreRolesTable: [
      { role: 'Split, Inverter & Cassette AC Tech', equipment: 'R32/R410A manifold gauges, PCB error codes, nitrogen leak pressure tests', cert: 'NCVT Mechanic RAC' },
      { role: 'VRV / VRF Commercial Technician', equipment: 'Daikin/Mitsubishi/BlueStar outdoor units, brazing, vacuum pumps', cert: 'NCVT RAC + Brazing' },
      { role: 'Precision Cooling Technician', equipment: 'PAC units, humidity sensors, blower V-belts & coil jet cleaning', cert: 'Aadhaar + Trade Tested' }
    ],
    pmSetuReadiness: 'Practical screening validates oxy-LPG copper brazing without carbon scale, micron-gauge deep vacuum evacuation, and inverter compressor testing.',
    popularFor: 'Offices, retail stores, residential apartments, server rooms, cold chains'
  },
  {
    rank: 9,
    slug: 'chiller-plant-operator',
    urlTradeSlug: 'iti-chiller-plant-operator',
    name: 'Chiller Plant Operator',
    shortName: 'Chiller Operator',
    pillarId: 'hvac-datacenter',
    pillarName: 'HVAC, Cooling & Data Centers',
    ncvtCode: 'NCVT RAC / HVAC Diploma',
    certifications: 'NCVT Mechanic RAC + Water-Cooled Chiller Ops',
    dailyHireRate: '₹760 – ₹1,150 / day',
    monthlyMin: 21000,
    monthlyMax: 36000,
    fresherMonthly: '₹18,000 – ₹23,000',
    experiencedMonthly: '₹25,000 – ₹40,000',
    legacyRoleSlug: 'ac-technician',
    coreRolesTable: [
      { role: 'Centrifugal & Screw Chiller Operator', equipment: 'York/Trane/Carrier chillers, approach temperature logs, chilled water pumps', cert: 'NCVT RAC Verified' },
      { role: 'Cooling Tower & Condenser Tech', equipment: 'Descaling chemical dosing, drift eliminators, VFD cooling tower fans', cert: 'SCVT / NCVT + Safety' },
      { role: 'AHU & Treated Fresh Air Tech', equipment: 'Actuator valves, HEPA pre-filters, duct static pressure sensors', cert: 'ITI Trade Tested' }
    ],
    pmSetuReadiness: 'Verified on reading evaporator/condenser approach deltas, chilled-water delta-T optimization, and tube descaling isolation procedures.',
    popularFor: 'Pharma cleanrooms, IT tech parks, hospitals, commercial malls, data centers'
  },
  {
    rank: 10,
    slug: 'data-center-cooling-technician',
    urlTradeSlug: 'iti-data-center-cooling-technician',
    name: 'Data Center Cooling Technician',
    shortName: 'Data Center Cooling Tech',
    pillarId: 'hvac-datacenter',
    pillarName: 'HVAC, Cooling & Data Centers',
    ncvtCode: 'NCVT RAC + Critical Infra',
    certifications: 'NCVT RAC / Electrician + Tier-III/IV Cooling SOP',
    dailyHireRate: '₹850 – ₹1,350 / day',
    monthlyMin: 24000,
    monthlyMax: 42000,
    fresherMonthly: '₹20,000 – ₹26,000',
    experiencedMonthly: '₹28,000 – ₹45,000',
    legacyRoleSlug: 'ac-technician',
    coreRolesTable: [
      { role: 'CRAC / CRAH Precision Unit Tech', equipment: 'Vertiv/Stulz CRAC units, hot-aisle/cold-aisle containment sensors', cert: 'NCVT RAC + Critical Ops' },
      { role: 'Chilled Water Loop & Leak Detection', equipment: 'Under-floor leak rope alarms, EC fan arrays, humidifier cylinders', cert: 'NCVT + BMS Interface' },
      { role: 'Critical Redundancy PM Tech', equipment: 'N+1 changeover testing, glycol-water loop checks', cert: 'Police + Aadhaar Verified' }
    ],
    pmSetuReadiness: 'Aligned with hyperscale cooling norms in Navi Mumbai (Airoli/Mahape), Bengaluru (Whitefield), and Kolkata (New Town Rajarhat) — focusing on ASHRAE thermal compliance.',
    popularFor: 'Hyperscale data centers, colocation hubs, telecom MSCs, fintech server rooms'
  },
  {
    rank: 11,
    slug: 'bms-operator',
    urlTradeSlug: 'iti-bms-operator',
    name: 'BMS Operator',
    shortName: 'BMS Operator',
    pillarId: 'hvac-datacenter',
    pillarName: 'HVAC, Cooling & Data Centers',
    ncvtCode: 'NCVT Electrician / Electronics / RAC',
    certifications: 'NCVT Electronics/RAC + DDC Building Controls',
    dailyHireRate: '₹800 – ₹1,250 / day',
    monthlyMin: 22000,
    monthlyMax: 38000,
    fresherMonthly: '₹18,500 – ₹24,000',
    experiencedMonthly: '₹26,000 – ₹42,000',
    legacyRoleSlug: 'electrician',
    coreRolesTable: [
      { role: 'BMS Command Console Operator', equipment: 'Honeywell/Siemens/Schneider SCADA dashboards, BACnet/Modbus points', cert: 'NCVT + BMS Console' },
      { role: 'DDC Field Sensor Technician', equipment: 'Temperature/CO2 duct sensors, damper actuators, VAV box calibration', cert: 'NCVT Electronics/RAC' },
      { role: 'Fire Alarm & Access Integration', equipment: 'FAS panel monitoring, AHU interlock shutdown testing', cert: 'Aadhaar + Police Verified' }
    ],
    pmSetuReadiness: 'Screened on real DDC setpoint overrides, alarm escalation logs, and energy-saving AHU scheduling for commercial towers and IT parks.',
    popularFor: 'IT tech parks (Salt Lake Sector V, Whitefield, Hinjewadi), corporate campuses, malls'
  },
  {
    rank: 12,
    slug: 'hvac-maintenance-technician',
    urlTradeSlug: 'iti-hvac-maintenance-technician',
    name: 'HVAC Maintenance Technician',
    shortName: 'HVAC Maintenance Tech',
    pillarId: 'hvac-datacenter',
    pillarName: 'HVAC, Cooling & Data Centers',
    ncvtCode: 'NCVT Mechanic RAC',
    certifications: 'NCVT / SCVT Mechanic RAC + Preventive Maintenance',
    dailyHireRate: '₹700 – ₹1,050 / day',
    monthlyMin: 19000,
    monthlyMax: 33000,
    fresherMonthly: '₹16,500 – ₹21,500',
    experiencedMonthly: '₹23,500 – ₹36,000',
    legacyRoleSlug: 'ac-technician',
    coreRolesTable: [
      { role: 'AHU, FCU & Ductwork Tech', equipment: 'Belt alignment, bearing greasing, chilled-water strainer cleaning, VFD drives', cert: 'NCVT RAC Verified' },
      { role: 'Packaged & Ductable AC Tech', equipment: 'Scroll compressors, TXV expansion valves, high/low pressure cutouts', cert: 'SCVT / NCVT' },
      { role: 'Commercial Exhaust & Ventilation', equipment: 'TFA fans, basement jet fans, kitchen scrubber blowers', cert: 'ITI Trade Verified' }
    ],
    pmSetuReadiness: 'Field-checked on psychrometric airflow measurements, V-belt tensioning, and condenser chemical flushing.',
    popularFor: 'Commercial offices, factories, hospitals, retail chains'
  },

  // ── 3. MANUFACTURING & HEAVY INDUSTRY (Ranks 13–21) ────────────────────────
  {
    rank: 13,
    slug: 'fitter',
    urlTradeSlug: 'iti-fitter',
    name: 'ITI Fitter',
    shortName: 'ITI Fitter',
    pillarId: 'manufacturing-heavy',
    pillarName: 'Manufacturing & Heavy Industry',
    ncvtCode: 'CTS-045 / Fitter (2-Year Trade)',
    certifications: 'NCVT / SCVT Fitter + Engineering Drawing Read',
    dailyHireRate: '₹620 – ₹920 / day',
    monthlyMin: 17500,
    monthlyMax: 29000,
    fresherMonthly: '₹15,500 – ₹20,500',
    experiencedMonthly: '₹22,000 – ₹33,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'Mechanical Assembly & Bench Fitter', equipment: 'Micrometers, vernier calipers, tapping/threading, torque wrenches', cert: 'NCVT Fitter (2-Yr)' },
      { role: 'Heavy Structural & Pipe Fitter', equipment: 'Flange alignment, hydraulic presses, gantry rigging, CAD drawing read', cert: 'NCVT / SCVT' },
      { role: 'Plant Breakdown & Maintenance Fitter', equipment: 'Gearbox overhauling, mechanical seals, bearing pullers, chain drives', cert: 'Aadhaar + Trade Tested' }
    ],
    pmSetuReadiness: 'Tested directly on reading first/third-angle engineering projections, 0.02mm vernier caliper reading, and bolt torque sequencing on shop floors.',
    popularFor: 'Foundries, automotive ancillaries, fabrication workshops, steel & heavy engineering'
  },
  {
    rank: 14,
    slug: 'welder',
    urlTradeSlug: 'iti-welder',
    name: 'ITI Welder (TIG/MIG/Arc)',
    shortName: 'ITI Welder',
    pillarId: 'manufacturing-heavy',
    pillarName: 'Manufacturing & Heavy Industry',
    ncvtCode: 'CTS-100 / Welder (GMAW/GTAW/SMAW)',
    certifications: 'NCVT / SCVT Welder + 3G/4G/6G Test Coupon',
    dailyHireRate: '₹700 – ₹1,150 / day',
    monthlyMin: 18500,
    monthlyMax: 34000,
    fresherMonthly: '₹16,500 – ₹22,000',
    experiencedMonthly: '₹24,000 – ₹38,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'TIG (GTAW) & Stainless Steel Welder', equipment: 'Argon purging, SS304/316 food/pharma orbital & sanitary joints', cert: 'NCVT Welder + 6G' },
      { role: 'MIG / MAG (CO2) Production Welder', equipment: 'Automotive chassis jigs, wire-feed parameters, spatter control', cert: 'NCVT / SCVT Verified' },
      { role: 'Structural Arc (SMAW) & Gas Cutter', equipment: 'E7018 electrodes, PEB truss joints, oxy-acetylene bevel cutting', cert: 'Aadhaar + Coupon Test' }
    ],
    pmSetuReadiness: 'Pre-screened via visual weld bead inspection (zero undercut/porosity), argon flow setup for TIG, and CO2 wire-speed tuning.',
    popularFor: 'Sheet metal workshops, pharma piping, PEB sheds, heavy fabrication, automotive sub-frames'
  },
  {
    rank: 15,
    slug: 'cnc-vmc-operator',
    urlTradeSlug: 'iti-cnc-vmc-operator',
    name: 'CNC / VMC Machine Operator',
    shortName: 'CNC / VMC Operator',
    pillarId: 'manufacturing-heavy',
    pillarName: 'Manufacturing & Heavy Industry',
    ncvtCode: 'CTS Machinist / Turner + CNC Lab',
    certifications: 'NCVT Turner/Machinist + Fanuc/Siemens Control',
    dailyHireRate: '₹720 – ₹1,200 / day',
    monthlyMin: 19500,
    monthlyMax: 36000,
    fresherMonthly: '₹17,000 – ₹23,000',
    experiencedMonthly: '₹25,000 – ₹42,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'CNC Turning Center Setter/Operator', equipment: 'Fanuc/Siemens/Mitsubishi controllers, G/M codes, wear offsets', cert: 'NCVT + CNC Setter' },
      { role: 'VMC 3-Axis / 4-Axis Milling Operator', equipment: 'Dial indicator job zeroing, carbide insert indexing, bore gauging', cert: 'Tata Tech ITI / NCVT' },
      { role: 'In-Process Metrology & QC Tech', equipment: 'Bore dial gauges, thread plug/ring gauges, surface roughness checks', cert: 'Aadhaar + Trade Tested' }
    ],
    pmSetuReadiness: 'Includes specific sourcing from Karnataka & Maharashtra Tata Technologies–upgraded ITIs — verified on wear-offset adjustment (microns), tool turret indexing, and SPC tolerance checks.',
    popularFor: 'Peenya, Chakan, Coimbatore, Pune PCMC & Jamshedpur precision component shops'
  },
  {
    rank: 16,
    slug: 'turner',
    urlTradeSlug: 'iti-turner',
    name: 'ITI Turner',
    shortName: 'ITI Turner',
    pillarId: 'manufacturing-heavy',
    pillarName: 'Manufacturing & Heavy Industry',
    ncvtCode: 'CTS-090 / Turner (2-Year Trade)',
    certifications: 'NCVT / SCVT Turner',
    dailyHireRate: '₹640 – ₹950 / day',
    monthlyMin: 17500,
    monthlyMax: 30000,
    fresherMonthly: '₹15,500 – ₹20,500',
    experiencedMonthly: '₹22,000 – ₹33,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'Conventional Center Lathe Turner', equipment: '4-jaw chuck centering, taper turning, multi-start thread cutting', cert: 'NCVT Turner (2-Yr)' },
      { role: 'Heavy Shaft & Roll Turning Tech', equipment: 'Steady rests, HSS/brazed carbide grinding, eccentric turning', cert: 'SCVT / NCVT' },
      { role: 'Job-Shop Repair Machinist', equipment: 'Bush machining, sleeve press-fits, bearing seat restoration', cert: 'Aadhaar + Verified' }
    ],
    pmSetuReadiness: 'Verified for accurate dial-gauge 4-jaw chuck trueing (<0.02mm runout) and single-point metric/BSW thread cutting.',
    popularFor: 'Foundries, shaft repair workshops, MSME machine shops, pump manufacturers'
  },
  {
    rank: 17,
    slug: 'machinist',
    urlTradeSlug: 'iti-machinist',
    name: 'ITI Machinist',
    shortName: 'ITI Machinist',
    pillarId: 'manufacturing-heavy',
    pillarName: 'Manufacturing & Heavy Industry',
    ncvtCode: 'CTS-052 / Machinist (2-Year)',
    certifications: 'NCVT / SCVT Machinist / Grinder',
    dailyHireRate: '₹660 – ₹980 / day',
    monthlyMin: 18000,
    monthlyMax: 31000,
    fresherMonthly: '₹16,000 – ₹21,000',
    experiencedMonthly: '₹22,500 – ₹34,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'Milling & Slotting Machinist', equipment: 'Universal dividing head, gear indexing, keyway broaching', cert: 'NCVT Machinist' },
      { role: 'Cylindrical & Surface Grinder', equipment: 'Magnetic chucks, wheel balancing/dressing, H7 tolerance fits', cert: 'SCVT / NCVT' },
      { role: 'Radial Drilling & Boring Tech', equipment: 'Horizontal boring mills, fixture clamping, reaming', cert: 'Trade Tested' }
    ],
    pmSetuReadiness: 'Checked on dividing head gear calculations, grinding wheel dressing safety, and surface finish precision.',
    popularFor: 'Gearbox plants, hydraulic cylinder manufacturers, precision workshops'
  },
  {
    rank: 18,
    slug: 'tool-die-maker',
    urlTradeSlug: 'iti-tool-die-maker',
    name: 'Tool & Die Maker',
    shortName: 'Tool & Die Maker',
    pillarId: 'manufacturing-heavy',
    pillarName: 'Manufacturing & Heavy Industry',
    ncvtCode: 'CTS Tool & Die Maker (Press/Mould)',
    certifications: 'NCVT Tool & Die Maker / NTTF Alignment',
    dailyHireRate: '₹800 – ₹1,300 / day',
    monthlyMin: 21000,
    monthlyMax: 40000,
    fresherMonthly: '₹18,000 – ₹24,000',
    experiencedMonthly: '₹26,000 – ₹45,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'Sheet-Metal Press Tool Maintenance', equipment: 'Progressive dies, punch clearances, spring strippers, die spotting', cert: 'NCVT Tool & Die' },
      { role: 'Plastic Injection Mould Technician', equipment: 'EDM/Wire-cut alignment, ejector pins, hot-runner manifold cleaning', cert: 'NCVT / Mould Tech' },
      { role: 'Precision Jig & Fixture Builder', equipment: 'Height gauges, granite surface plates, slip gauge setups', cert: 'ITI Trade Verified' }
    ],
    pmSetuReadiness: 'Vetted on die clearance blue-matching, mould parting line polishing, and preventive press-tool sharpening.',
    popularFor: 'Automotive stampings, electronics enclosures, medical plastic moulding, appliance factories'
  },
  {
    rank: 19,
    slug: 'sheet-metal-worker',
    urlTradeSlug: 'iti-sheet-metal-worker',
    name: 'Sheet Metal Worker',
    shortName: 'Sheet Metal Worker',
    pillarId: 'manufacturing-heavy',
    pillarName: 'Manufacturing & Heavy Industry',
    ncvtCode: 'CTS-080 / Sheet Metal Worker',
    certifications: 'NCVT / SCVT Sheet Metal Worker',
    dailyHireRate: '₹620 – ₹900 / day',
    monthlyMin: 17000,
    monthlyMax: 28000,
    fresherMonthly: '₹15,000 – ₹19,500',
    experiencedMonthly: '₹21,000 – ₹31,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'CNC Press Brake & Shearing Operator', equipment: 'Hydraulic bending dies, bend deduction layouts, guillotine shears', cert: 'NCVT Sheet Metal' },
      { role: 'HVAC Ducting & Panel Enclosure Maker', equipment: 'GI ductwork lock-forming, electrical panel cabinets, riveting', cert: 'SCVT / NCVT' },
      { role: 'Spot Welding & Finish Grinder', equipment: 'Pedestal spot welders, flap-disc deburring', cert: 'Aadhaar Verified' }
    ],
    pmSetuReadiness: 'Screened on K-factor bend allowance layouts, press-brake backgauge calibration, and GI duct flange assembly.',
    popularFor: 'Electrical panel manufacturers, HVAC contractors, server rack builders'
  },
  {
    rank: 20,
    slug: 'millwright-mechanic',
    urlTradeSlug: 'iti-millwright-mechanic',
    name: 'Millwright Mechanic',
    shortName: 'Millwright Mechanic',
    pillarId: 'manufacturing-heavy',
    pillarName: 'Manufacturing & Heavy Industry',
    ncvtCode: 'CTS Mechanic Machine Tool Maintenance',
    certifications: 'NCVT MMTM / Millwright Mechanic',
    dailyHireRate: '₹780 – ₹1,250 / day',
    monthlyMin: 21000,
    monthlyMax: 38000,
    fresherMonthly: '₹18,000 – ₹23,500',
    experiencedMonthly: '₹25,000 – ₹42,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'Heavy Machinery Installation & Leveling', equipment: 'Precision spirit levels, laser shaft alignment, anchor grouting', cert: 'NCVT MMTM' },
      { role: 'Hydraulic & Pneumatic Systems Tech', equipment: 'Directional control valves, servo cylinders, FRL units, pressure checks', cert: 'NCVT + Hydraulics' },
      { role: 'Plant Gearbox & Conveyor Rebuild', equipment: 'Planetary gearboxes, coupling alignment, vibration checks', cert: 'Trade Tested' }
    ],
    pmSetuReadiness: 'Tested on reading ISO hydraulic/pneumatic circuit schematics, laser coupling alignment, and CNC spindle rebuilds.',
    popularFor: 'Heavy engineering plants, steel mills, automotive lines, packaging lines'
  },
  {
    rank: 21,
    slug: 'boiler-attendant',
    urlTradeSlug: 'iti-boiler-attendant',
    name: 'Boiler Attendant',
    shortName: 'Boiler Attendant',
    pillarId: 'manufacturing-heavy',
    pillarName: 'Manufacturing & Heavy Industry',
    ncvtCode: 'ITI Fitter + IBR Boiler Competency',
    certifications: 'State IBR Second/First Class Boiler Attendant Certificate',
    dailyHireRate: '₹750 – ₹1,150 / day',
    monthlyMin: 20000,
    monthlyMax: 36000,
    fresherMonthly: '₹17,500 – ₹23,000',
    experiencedMonthly: '₹25,000 – ₹40,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'IBR Steam Boiler Shift Attendant', equipment: 'Water-tube/smoke-tube boilers, sight-glass blowdown, PRV stations', cert: 'IBR 1st/2nd Class' },
      { role: 'Water Softener & TDS Control Tech', equipment: 'De-aerator logs, boiler feed pumps, chemical dosing', cert: 'ITI + Boiler Cert' },
      { role: 'Thermic Fluid Heater Operator', equipment: 'Expansion tank levels, burner nozzle servicing', cert: 'Aadhaar + Permit Verified' }
    ],
    pmSetuReadiness: 'Strict verification of physical State Chief Inspector of Boilers competency certificates before dispatching to food, pharma, or textile plants.',
    popularFor: 'Textile dyeing, food processing, pharma reactors, distilleries, chemical units'
  },

  // ── 4. NEW-AGE / PM-SETU HIGH-GROWTH TRADES (Ranks 22–29) ──────────────────
  {
    rank: 22,
    slug: 'ev-mechanic',
    urlTradeSlug: 'iti-ev-mechanic',
    name: 'EV (Electric Vehicle) Mechanic',
    shortName: 'EV Mechanic',
    pillarId: 'new-age-pmsetu',
    pillarName: 'New-Age / PM-SETU High-Growth',
    ncvtCode: 'CTS Mechanic Electric Vehicle / PM-SETU',
    certifications: 'NCVT Mechanic EV / Motor Vehicle + HV Class-0 Safety',
    dailyHireRate: '₹750 – ₹1,200 / day',
    monthlyMin: 20000,
    monthlyMax: 36000,
    fresherMonthly: '₹18,000 – ₹24,000',
    experiencedMonthly: '₹25,000 – ₹40,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: '2W / 3W / 4W EV Powertrain Tech', equipment: 'BLDC/PMSM motors, motor controllers, CAN-bus OBD diagnostics', cert: 'NCVT EV / PM-SETU' },
      { role: 'High-Voltage Isolation & Charger Tech', equipment: 'Class-0 insulated tools, DC fast charger ports, BMS fault clearing', cert: 'HV Safety Certified' },
      { role: 'Fleet EV Service Bay Mechanic', equipment: 'Regenerative braking, DC-DC converters, wiring harness continuity', cert: 'Aadhaar + Trade Tested' }
    ],
    pmSetuReadiness: 'Aligned with Karnataka & Maharashtra PM-SETU / Tata Technologies EV labs — verified for HV battery disconnect sequence and CAN diagnostic reading.',
    popularFor: 'EV OEM plants (Bidadi, Hosur, Chakan, Narasapura, Sanand), fleet delivery hubs, EV workshops'
  },
  {
    rank: 23,
    slug: 'battery-pack-assembly-technician',
    urlTradeSlug: 'iti-battery-pack-assembly-technician',
    name: 'Battery Pack Assembly Technician',
    shortName: 'Battery Assembly Tech',
    pillarId: 'new-age-pmsetu',
    pillarName: 'New-Age / PM-SETU High-Growth',
    ncvtCode: 'PM-SETU Battery / Electronics',
    certifications: 'NCVT Electronics / Electrician + ESD & BMS Assembly',
    dailyHireRate: '₹720 – ₹1,100 / day',
    monthlyMin: 19000,
    monthlyMax: 33000,
    fresherMonthly: '₹17,000 – ₹22,500',
    experiencedMonthly: '₹23,500 – ₹36,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'Cell Grading & Spot Welding Tech', equipment: 'LFP/NMC IR grading, nickel-strip laser/spot welders', cert: 'NCVT + ESD Trained' },
      { role: 'BMS Harness & Thermal Pad Fitter', equipment: 'NTC thermistor routing, torque drivers, insulation testing', cert: 'PM-SETU / NCVT' },
      { role: 'Pack EOL & Charge-Discharge Tester', equipment: 'Chroma cycle testers, leakage pressure rigs', cert: 'Aadhaar + Verified' }
    ],
    pmSetuReadiness: 'Trained in anti-static ESD wrist-strap discipline, cell voltage matching (<5mV delta), and thermal runaway fire-safety SOPs.',
    popularFor: 'EV gigafactories, ESS battery integrators, drone power pack assembly units'
  },
  {
    rank: 24,
    slug: 'solar-pv-technician',
    urlTradeSlug: 'iti-solar-pv-technician',
    name: 'Solar PV Installation Technician',
    shortName: 'Solar PV Technician',
    pillarId: 'new-age-pmsetu',
    pillarName: 'New-Age / PM-SETU High-Growth',
    ncvtCode: 'CTS Solar Technician (Electrical)',
    certifications: 'NCVT Solar Technician + Rooftop Safety',
    dailyHireRate: '₹700 – ₹1,050 / day',
    monthlyMin: 18500,
    monthlyMax: 32000,
    fresherMonthly: '₹16,500 – ₹22,000',
    experiencedMonthly: '₹23,000 – ₹35,000',
    legacyRoleSlug: 'electrician',
    coreRolesTable: [
      { role: 'C&I Rooftop & Utility Mounting Tech', equipment: 'MC4 crimping, DC string combiners, lightning arresters, clamp meters', cert: 'NCVT Solar Tech' },
      { role: 'On-Grid / Hybrid Inverter Commissioning', equipment: 'Net-metering ACDB/DCDB boxes, zero-export meters', cert: 'NCVT + Wireman' },
      { role: 'Solar O&M & String Fault Finder', equipment: 'IV-curve checks, hotspot identification, DC earthing', cert: 'Safety Harness Tested' }
    ],
    pmSetuReadiness: 'Screened on open-circuit DC Voc calculations, proper MC4 waterproof crimping torque, and bi-directional net-meter safety lockouts.',
    popularFor: 'Factory solar rooftops, PM Surya Ghar EPC contractors, utility solar farms'
  },
  {
    rank: 25,
    slug: 'plc-scada-technician',
    urlTradeSlug: 'iti-plc-scada-technician',
    name: 'PLC & SCADA Technician',
    shortName: 'PLC & SCADA Tech',
    pillarId: 'new-age-pmsetu',
    pillarName: 'New-Age / PM-SETU High-Growth',
    ncvtCode: 'PM-SETU Industrial Automation',
    certifications: 'NCVT Electronics/Electrician + PLC Ladder Logic',
    dailyHireRate: '₹850 – ₹1,400 / day',
    monthlyMin: 23000,
    monthlyMax: 42000,
    fresherMonthly: '₹19,500 – ₹25,000',
    experiencedMonthly: '₹27,000 – ₹45,000',
    legacyRoleSlug: 'electrician',
    coreRolesTable: [
      { role: 'PLC Panel Wiring & I/O Check Tech', equipment: 'Siemens S7/Allen-Bradley/Delta PLCs, proximity/photo sensors, SMPS', cert: 'NCVT + PLC Cert' },
      { role: 'VFD, Servo & HMI Line Maintenance', equipment: 'Profibus/Modbus comms, HMI alarm reset, encoder alignment', cert: 'PM-SETU Automation' },
      { role: 'Packaging & Conveyor Line Tech', equipment: 'Pick-and-place pneumatics, safety light curtains', cert: 'Trade Tested' }
    ],
    pmSetuReadiness: 'Evaluated on forced I/O debugging via HMI, PNP vs NPN proximity sensor wiring, and VFD parameter cloning.',
    popularFor: 'Automated FMCG lines, pharma packaging, robotic weld cells, automotive plants'
  },
  {
    rank: 26,
    slug: 'mechatronics-technician',
    urlTradeSlug: 'iti-mechatronics-technician',
    name: 'Mechatronics Technician',
    shortName: 'Mechatronics Tech',
    pillarId: 'new-age-pmsetu',
    pillarName: 'New-Age / PM-SETU High-Growth',
    ncvtCode: 'CTS Mechanic Mechatronics / PM-SETU',
    certifications: 'NCVT Mechatronics / Tata Tech CoE Graduate',
    dailyHireRate: '₹820 – ₹1,300 / day',
    monthlyMin: 22000,
    monthlyMax: 39000,
    fresherMonthly: '₹19,000 – ₹24,500',
    experiencedMonthly: '₹26,000 – ₹43,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'Electro-Pneumatic & Robotic Line Tech', equipment: 'Festo pneumatic manifolds, stepper/servo drives, robot teach pendants', cert: 'NCVT Mechatronics' },
      { role: 'Automated Assembly Line Maintenance', equipment: 'Linear guides, ball screws, vision camera sensors', cert: 'PM-SETU / CITS' },
      { role: 'Preventive Telemetry Technician', equipment: 'Thermal imaging, predictive sensor alignment', cert: 'ITI Verified' }
    ],
    pmSetuReadiness: 'Directly taps modern Mechatronics workshops across upgraded ITIs for multi-skilled mechanical + electrical + sensor troubleshooting.',
    popularFor: 'Electronics EMS lines (Narasapura, Noida, Sriperumbudur), robotic auto lines (Bidadi, Chakan)'
  },
  {
    rank: 27,
    slug: 'semiconductor-fab-technician',
    urlTradeSlug: 'iti-semiconductor-fab-technician',
    name: 'Semiconductor Fab Support Technician',
    shortName: 'Semiconductor Tech',
    pillarId: 'new-age-pmsetu',
    pillarName: 'New-Age / PM-SETU High-Growth',
    ncvtCode: 'NCVT Electronics Mechanic + Cleanroom',
    certifications: 'NCVT Electronics Mechanic / Instrumentation + Cleanroom ISO',
    dailyHireRate: '₹850 – ₹1,350 / day',
    monthlyMin: 23000,
    monthlyMax: 42000,
    fresherMonthly: '₹20,000 – ₹25,000',
    experiencedMonthly: '₹27,000 – ₹45,000',
    legacyRoleSlug: 'electrician',
    coreRolesTable: [
      { role: 'OSAT / ATMP Cleanroom Operator', equipment: 'Wire-bonders, wafer dicing saws, cleanroom bunny-suit SOPs', cert: 'NCVT Electronics + Cleanroom' },
      { role: 'Ultra-Pure Water & Gas Utility Tech', equipment: 'UPW loops, orbital stainless tubing, scrubbers, vacuum pumps', cert: 'NCVT Instrumentation' },
      { role: 'SMT & Micro-Inspection Technician', equipment: 'AOI inspection scopes, ESD bench assembly', cert: 'Police + Aadhaar Verified' }
    ],
    pmSetuReadiness: 'Prepared specifically for cleanroom ISO-Class discipline, zero-particulate gowning, and precision vacuum/gas manifold checks in Sanand, Bengaluru, and Hyderabad.',
    popularFor: 'Semiconductor OSAT plants, electronics PCB/EMS clusters, optical hardware zones'
  },
  {
    rank: 28,
    slug: 'drone-maintenance-technician',
    urlTradeSlug: 'iti-drone-maintenance-technician',
    name: 'Drone Maintenance Technician',
    shortName: 'Drone Tech',
    pillarId: 'new-age-pmsetu',
    pillarName: 'New-Age / PM-SETU High-Growth',
    ncvtCode: 'CTS Drone Technician / DGCA Aligned',
    certifications: 'NCVT Drone Technician / Electronics Mechanic',
    dailyHireRate: '₹800 – ₹1,250 / day',
    monthlyMin: 20000,
    monthlyMax: 36000,
    fresherMonthly: '₹18,000 – ₹24,000',
    experiencedMonthly: '₹25,000 – ₹40,000',
    legacyRoleSlug: 'electrician',
    coreRolesTable: [
      { role: 'UAV Airframe & Propulsion Tech', equipment: 'Carbon-fiber frames, ESC calibration, LiPo smart chargers, prop balancing', cert: 'NCVT Drone Tech' },
      { role: 'Flight Controller & Avionics Bench Tech', equipment: 'Pixhawk/Cube telemetry, RTK GPS modules, gimbal tuning', cert: 'PM-SETU UAV Lab' },
      { role: 'Agri-Spray & Industrial Field Crew', equipment: 'Nozzle flow calibration, field battery swapping', cert: 'Aadhaar Verified' }
    ],
    pmSetuReadiness: 'Tested on ESC soldering cleanliness, compass/IMU calibration, and safe LiPo storage voltages for industrial inspection & agri-drone fleets.',
    popularFor: 'Aerospace SEZs (Devanahalli), agri-drone service hubs, infrastructure mapping firms'
  },
  {
    rank: 29,
    slug: 'green-hydrogen-technician',
    urlTradeSlug: 'iti-green-hydrogen-technician',
    name: 'Green Hydrogen Plant Technician',
    shortName: 'Green Hydrogen Tech',
    pillarId: 'new-age-pmsetu',
    pillarName: 'New-Age / PM-SETU High-Growth',
    ncvtCode: 'PM-SETU Chemical / Instrumentation / Fitter',
    certifications: 'NCVT AOCP / Instrument Mechanic + Process Safety',
    dailyHireRate: '₹850 – ₹1,350 / day',
    monthlyMin: 22500,
    monthlyMax: 40000,
    fresherMonthly: '₹19,000 – ₹25,000',
    experiencedMonthly: '₹26,000 – ₹44,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'Electrolyzer Utility Skid Tech', equipment: 'Alkaline/PEM cooling loops, DM water purifiers, rectifier DC buses', cert: 'NCVT Inst/Chemical' },
      { role: 'High-Pressure Piping & Valve Tech', equipment: 'Swagelok fittings, H2 leak detectors, pressure relief interlocks', cert: 'PM-SETU Safety' },
      { role: 'Compressor & Storage Cylinder Operator', equipment: 'Diaphragm compressors, nitrogen purge lines', cert: 'Aadhaar Verified' }
    ],
    pmSetuReadiness: 'Screened strictly on explosion-proof ATEX zone tool rules, nitrogen purging sequences, and leak-check soap/sensor discipline.',
    popularFor: 'Port green-ammonia complexes (Haldia, Mundra, Hazira, Tuticorin, Mangaluru), energy R&D hubs'
  },

  // ── 5. MECHANICAL, PLUMBING & UTILITIES (Ranks 30–36) ───────────────────────
  {
    rank: 30,
    slug: 'plumber',
    urlTradeSlug: 'iti-plumber',
    name: 'ITI Plumber',
    shortName: 'ITI Plumber',
    pillarId: 'mechanical-utilities',
    pillarName: 'Mechanical, Plumbing & Utilities',
    ncvtCode: 'CTS-066 / Plumber',
    certifications: 'NCVT / SCVT Plumber',
    dailyHireRate: '₹620 – ₹920 / day',
    monthlyMin: 17000,
    monthlyMax: 29000,
    fresherMonthly: '₹15,000 – ₹20,000',
    experiencedMonthly: '₹21,500 – ₹32,000',
    legacyRoleSlug: 'plumber',
    coreRolesTable: [
      { role: 'Commercial CPVC/PPR & GI Pipe Fitter', equipment: 'PPR fusion machines, hydro-test pumps, concealed diverters, PRVs', cert: 'NCVT Plumber' },
      { role: 'Industrial Compressed Air & Process Piping', equipment: 'GI threading machines, ball/butterfly valves, flange gaskets', cert: 'SCVT / NCVT' },
      { role: 'Residential Leak & Sanitary Technician', equipment: 'Wall-hung WC brackets, core cutting, drainage slope fixes', cert: 'Aadhaar Verified' }
    ],
    pmSetuReadiness: 'Vetted on pressurized hydro-testing (6–10 bar hold), proper PPR fusion timing, and industrial valve packing repairs.',
    popularFor: 'Apartments, commercial complexes, factories, hotels, hospitals'
  },
  {
    rank: 31,
    slug: 'pump-operator',
    urlTradeSlug: 'iti-pump-operator',
    name: 'Pump Operator',
    shortName: 'Pump Operator',
    pillarId: 'mechanical-utilities',
    pillarName: 'Mechanical, Plumbing & Utilities',
    ncvtCode: 'CTS Pump Operator-cum-Mechanic',
    certifications: 'NCVT Pump Operator / Mechanic',
    dailyHireRate: '₹600 – ₹880 / day',
    monthlyMin: 16500,
    monthlyMax: 26500,
    fresherMonthly: '₹15,000 – ₹19,000',
    experiencedMonthly: '₹20,000 – ₹28,500',
    legacyRoleSlug: 'plumber',
    coreRolesTable: [
      { role: 'Hydro-Pneumatic Booster Pump Operator', equipment: 'Grundfos/KSB multistage pumps, pressure vessels, VFD panels', cert: 'NCVT Pump Operator' },
      { role: 'Submersible & Sump Dewatering Tech', equipment: 'Float switches, dry-run relays, NRV check valves', cert: 'SCVT / NCVT' },
      { role: 'Gland Packing & Alignment Helper', equipment: 'Centrifugal impellers, foot valves, pressure gauges', cert: 'Aadhaar Verified' }
    ],
    pmSetuReadiness: 'Checked for air-lock priming, gland packing drip rates, and motor ampere overload checking.',
    popularFor: 'Gated societies, tech parks, factories, cold storages'
  },
  {
    rank: 32,
    slug: 'wtp-stp-operator',
    urlTradeSlug: 'iti-wtp-stp-operator',
    name: 'WTP / STP Operator',
    shortName: 'WTP / STP Operator',
    pillarId: 'mechanical-utilities',
    pillarName: 'Mechanical, Plumbing & Utilities',
    ncvtCode: 'NCVT Plumber / Chemical / AOCP',
    certifications: 'NCVT Utility Trade + PCB Effluent Log Knowledge',
    dailyHireRate: '₹680 – ₹1,000 / day',
    monthlyMin: 18500,
    monthlyMax: 30000,
    fresherMonthly: '₹16,500 – ₹21,000',
    experiencedMonthly: '₹22,000 – ₹33,000',
    legacyRoleSlug: 'plumber',
    coreRolesTable: [
      { role: 'MBBR / MBR STP Plant Shift Operator', equipment: 'Root blowers, DO meters, MLSS sludge settleability jars, filter presses', cert: 'NCVT + STP Ops' },
      { role: 'Industrial RO & WTP Technician', equipment: 'Sand/ACF media backwash, RO high-pressure pumps, TDS/pH probes', cert: 'ITI Trade Verified' },
      { role: 'ETP Chemical Dosing Operator', equipment: 'Alum/PAC/polymer dosing tanks, KSPCB/MPCB/WBPCB log sheets', cert: 'Police + Aadhaar Verified' }
    ],
    pmSetuReadiness: 'Screened on daily pH/TDS/COD test strips, membrane backwash cycles, and root blower oil level checks.',
    popularFor: 'KIADB/MIDC factories, pharma plants, residential townships, IT parks'
  },
  {
    rank: 33,
    slug: 'fire-safety-technician',
    urlTradeSlug: 'iti-fire-safety-technician',
    name: 'Fire & Safety Technician',
    shortName: 'Fire & Safety Tech',
    pillarId: 'mechanical-utilities',
    pillarName: 'Mechanical, Plumbing & Utilities',
    ncvtCode: 'CTS Fire Technology & Industrial Safety',
    certifications: 'NCVT Fire & Safety / NIFS Diploma',
    dailyHireRate: '₹720 – ₹1,100 / day',
    monthlyMin: 19000,
    monthlyMax: 33000,
    fresherMonthly: '₹16,500 – ₹21,500',
    experiencedMonthly: '₹23,000 – ₹35,000',
    legacyRoleSlug: 'security-guard',
    coreRolesTable: [
      { role: 'Hydrant, Sprinkler & Jockey Pump Tech', equipment: 'Diesel fire engines, deluge valves, pressure switches, hose reels', cert: 'NCVT Fire & Safety' },
      { role: 'FAS Smoke/Heat Detector Technician', equipment: 'Addressable loop testing, MCP break-glass, PA evacuation drills', cert: 'Safety Board Certified' },
      { role: 'Hot-Work & PPE Safety Marshal', equipment: 'Work permits, gas detectors, ABC/CO2 extinguisher refilling checks', cert: 'Aadhaar + Police Verified' }
    ],
    pmSetuReadiness: 'Tested on fire pump auto-pressure drop cut-in testing and factory hot-work permit isolation checks.',
    popularFor: 'High-rise IT towers, 3PL warehouses, chemical units, manufacturing plants'
  },
  {
    rank: 34,
    slug: 'lift-elevator-technician',
    urlTradeSlug: 'iti-lift-elevator-technician',
    name: 'Lift / Elevator Maintenance Technician',
    shortName: 'Lift / Elevator Tech',
    pillarId: 'mechanical-utilities',
    pillarName: 'Mechanical, Plumbing & Utilities',
    ncvtCode: 'CTS Lift and Escalator Mechanic',
    certifications: 'NCVT Lift & Escalator / Electrician',
    dailyHireRate: '₹780 – ₹1,200 / day',
    monthlyMin: 21000,
    monthlyMax: 36000,
    fresherMonthly: '₹18,000 – ₹23,000',
    experiencedMonthly: '₹25,000 – ₹40,000',
    legacyRoleSlug: 'electrician',
    coreRolesTable: [
      { role: 'Passenger & Goods Lift Preventive Tech', equipment: 'ARD rescue devices, door operator belts, limit switches, guide rail oilers', cert: 'NCVT Lift Mechanic' },
      { role: 'V3F Drive & Controller Troubleshooter', equipment: 'Traction motor encoders, safety gear governors, interlock relays', cert: 'NCVT Electrician/Lift' },
      { role: 'Emergency Passenger Rescue Crew', equipment: 'Brake release levers, pit stop switches, intercom checks', cert: 'Police + Aadhaar Verified' }
    ],
    pmSetuReadiness: 'Verified for ARD battery health checks, car-top inspection control safety, and landing-door interlock mechanical clearance.',
    popularFor: 'Commercial malls, residential towers, hospitals, multi-floor industrial warehouses'
  },
  {
    rank: 35,
    slug: 'diesel-mechanic',
    urlTradeSlug: 'iti-diesel-mechanic',
    name: 'Diesel Mechanic',
    shortName: 'Diesel Mechanic',
    pillarId: 'mechanical-utilities',
    pillarName: 'Mechanical, Plumbing & Utilities',
    ncvtCode: 'CTS-051 / Mechanic (Diesel)',
    certifications: 'NCVT / SCVT Mechanic Diesel',
    dailyHireRate: '₹680 – ₹1,000 / day',
    monthlyMin: 18000,
    monthlyMax: 31000,
    fresherMonthly: '₹16,000 – ₹21,000',
    experiencedMonthly: '₹22,500 – ₹34,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'Heavy Engine Overhaul & Injection Tech', equipment: 'CRDI injectors, turbochargers, valve tappet clearance, compression kits', cert: 'NCVT Mechanic Diesel' },
      { role: 'DG Engine & Compressor Mechanic', equipment: 'Fuel lift pumps, cooling radiators, belt tensioners, filter kits', cert: 'SCVT / NCVT' },
      { role: 'Commercial Fleet & Yard Mechanic', equipment: 'Air-brake boosters, clutch plates, hub greasing', cert: 'Aadhaar Verified' }
    ],
    pmSetuReadiness: 'Assessed on fuel-rail bleeding, injector fault scanning, and BS-VI SCR AdBlue system basics.',
    popularFor: 'Logistics yards, mining hubs, DG rental providers, factory maintenance shops'
  },
  {
    rank: 36,
    slug: 'industrial-maintenance-technician',
    urlTradeSlug: 'iti-industrial-maintenance-technician',
    name: 'Industrial Maintenance Technician',
    shortName: 'Industrial Maint. Tech',
    pillarId: 'mechanical-utilities',
    pillarName: 'Mechanical, Plumbing & Utilities',
    ncvtCode: 'NCVT Fitter / Electrician Dual Skill',
    certifications: 'NCVT Fitter / MMTM / Electrician',
    dailyHireRate: '₹720 – ₹1,080 / day',
    monthlyMin: 19500,
    monthlyMax: 33000,
    fresherMonthly: '₹17,000 – ₹22,000',
    experiencedMonthly: '₹24,000 – ₹36,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'Multi-Craft Utility Shift Technician', equipment: 'Air compressors, conveyor belts, motors, relays, solenoid valves', cert: 'NCVT Dual/MMTM' },
      { role: 'TPM Preventive Maintenance Tech', equipment: 'Lubrication schedules, vibration meters, thermography logs', cert: 'NCVT / SCVT' },
      { role: 'Utility Breakdown First Responder', equipment: 'Pneumatic cylinders, gear motors, limit switches', cert: 'Aadhaar + Verified' }
    ],
    pmSetuReadiness: 'Ideal for SME workshops needing multi-skilled technicians who can clear both mechanical jams and basic electrical faults on the same shift.',
    popularFor: 'MSME factories, packaging units, food processing, plastics & moulding units'
  },

  // ── 6. LOGISTICS & SMART WAREHOUSING (Ranks 37–40) ─────────────────────────
  {
    rank: 37,
    slug: 'forklift-mhe-technician',
    urlTradeSlug: 'iti-forklift-mhe-technician',
    name: 'Forklift / MHE Technician',
    shortName: 'Forklift / MHE Tech',
    pillarId: 'logistics-warehousing',
    pillarName: 'Logistics & Smart Warehousing',
    ncvtCode: 'NCVT Mechanic + MHE / Hydraulic',
    certifications: 'NCVT Auto/Electrician + MHE Safety Certification',
    dailyHireRate: '₹720 – ₹1,100 / day',
    monthlyMin: 19500,
    monthlyMax: 34000,
    fresherMonthly: '₹17,000 – ₹22,000',
    experiencedMonthly: '₹24,000 – ₹37,000',
    legacyRoleSlug: 'loader-unloader',
    coreRolesTable: [
      { role: 'Reach Truck & BOPT Maintenance Tech', equipment: '48V traction batteries, Curtis controllers, hydraulic mast seals', cert: 'NCVT + MHE Maintenance' },
      { role: 'Electric/Diesel Forklift Operator & Tech', equipment: 'High-rack pallet stacking (8–12m), fork tilt checks, load charts', cert: 'Verified License + Safety' },
      { role: 'Dock Leveler & Scissor Lift Tech', equipment: 'Hydraulic power packs, safety toe-guards', cert: 'Aadhaar Verified' }
    ],
    pmSetuReadiness: 'Screened on battery distilled-water topping/equalization, mast chain tensioning, and narrow-aisle stacking accuracy.',
    popularFor: '3PL fulfillment centers (Hoskote, Bhiwandi, Dankuni, Tauru), cold storages, ICDs'
  },
  {
    rank: 38,
    slug: 'warehouse-automation-technician',
    urlTradeSlug: 'iti-warehouse-automation-technician',
    name: 'Warehouse Automation Technician',
    shortName: 'Warehouse Automation Tech',
    pillarId: 'logistics-warehousing',
    pillarName: 'Logistics & Smart Warehousing',
    ncvtCode: 'NCVT Electronics / Mechatronics',
    certifications: 'NCVT Electronics/Mechatronics + Conveyor Automation',
    dailyHireRate: '₹780 – ₹1,200 / day',
    monthlyMin: 21000,
    monthlyMax: 36000,
    fresherMonthly: '₹18,000 – ₹23,500',
    experiencedMonthly: '₹25,000 – ₹39,000',
    legacyRoleSlug: 'general-helper',
    coreRolesTable: [
      { role: 'Cross-Belt Sorter & Conveyor Tech', equipment: 'Motorized roller conveyors, barcode scanner heads, photo-eyes', cert: 'NCVT Electronics/Mech' },
      { role: 'ASRS / Shuttle Rack Technician', equipment: 'Servo drives, encoder wheels, busbar power rails', cert: 'PM-SETU / NCVT' },
      { role: 'E-Commerce Sortation Shift Tech', equipment: 'Diverter solenoids, label printer applicators', cert: 'Trade Tested' }
    ],
    pmSetuReadiness: 'Trained for high-speed e-commerce hubs requiring under-15-minute conveyor belt tracking fixes and barcode sensor alignment.',
    popularFor: 'Amazon/Flipkart/Delhivery hubs, automated FMCG distribution parks'
  },
  {
    rank: 39,
    slug: 'cold-storage-technician',
    urlTradeSlug: 'iti-cold-storage-technician',
    name: 'Cold Storage Technician',
    shortName: 'Cold Storage Tech',
    pillarId: 'logistics-warehousing',
    pillarName: 'Logistics & Smart Warehousing',
    ncvtCode: 'NCVT Mechanic RAC',
    certifications: 'NCVT RAC + Ammonia / Freon Cold Chain Safety',
    dailyHireRate: '₹760 – ₹1,150 / day',
    monthlyMin: 20500,
    monthlyMax: 35000,
    fresherMonthly: '₹18,000 – ₹23,000',
    experiencedMonthly: '₹24,500 – ₹38,000',
    legacyRoleSlug: 'ac-technician',
    coreRolesTable: [
      { role: 'Blast Freezer & Chiller Room Tech', equipment: 'Bitzer/Copeland compressors, -20°C defrost heaters, TXV valves', cert: 'NCVT RAC Verified' },
      { role: 'Ammonia / Glycol Plant Operator', equipment: 'Evaporative condensers, NH3 safety masks, suction pressure logs', cert: 'Cold Chain Safety' },
      { role: 'Reefer Dock Seal & Curtain Tech', equipment: 'Rapid roll-up doors, temperature logger audits', cert: 'Aadhaar Verified' }
    ],
    pmSetuReadiness: 'Vetted on defrost timer programming, compressor oil return checks, and ammonia emergency shutoff drills.',
    popularFor: 'Pharma cold chains, dairy plants, seafood/agro cold rooms, quick-commerce dark stores'
  },
  {
    rank: 40,
    slug: 'cctv-access-control-technician',
    urlTradeSlug: 'iti-cctv-access-control-technician',
    name: 'CCTV & Access Control Technician',
    shortName: 'CCTV & Access Tech',
    pillarId: 'logistics-warehousing',
    pillarName: 'Logistics & Smart Warehousing',
    ncvtCode: 'CTS Electronics Mechanic / ICTSM',
    certifications: 'NCVT Electronics / ICTSM',
    dailyHireRate: '₹650 – ₹980 / day',
    monthlyMin: 17500,
    monthlyMax: 29000,
    fresherMonthly: '₹15,500 – ₹20,500',
    experiencedMonthly: '₹21,500 – ₹32,000',
    legacyRoleSlug: 'electrician',
    coreRolesTable: [
      { role: 'IP Camera, NVR & Fiber Backbone Tech', equipment: 'PoE switches, RJ45/Cat6 punching, NVR RAID storage, PTZ optics', cert: 'NCVT ICTSM / Elec' },
      { role: 'Biometric, Boom Barrier & Flap Gate Tech', equipment: 'RFID readers, magnetic EM locks, RS-485/TCP door controllers', cert: 'SCVT / NCVT' },
      { role: 'Perimeter Surveillance Maintenance', equipment: 'Solar pole cameras, surge arrestors, UPS backup', cert: 'Police + Aadhaar Verified' }
    ],
    pmSetuReadiness: 'Assessed on static IP subnetting for NVRs, PoE voltage drop troubleshooting over Cat6 runs, and fail-safe access lock wiring.',
    popularFor: 'Warehouses, residential apartments, retail showrooms, factories, corporate offices'
  }
];

export function getITITradeBySlug(slug) {
  if (!slug) return null;
  const clean = slug.toLowerCase().trim().replace(/^iti-/, '');
  return ITI_TRADES.find(t => t.slug === clean || t.urlTradeSlug === slug.toLowerCase().trim()) || null;
}

export function getRelatedITITrades(currentSlug, limit = 8) {
  const current = getITITradeBySlug(currentSlug);
  if (!current) return ITI_TRADES.slice(0, limit);
  const samePillar = ITI_TRADES.filter(t => t.pillarId === current.pillarId && t.slug !== current.slug);
  const others = ITI_TRADES.filter(t => t.pillarId !== current.pillarId);
  return [...samePillar, ...others].slice(0, limit);
}
