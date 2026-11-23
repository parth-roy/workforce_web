/**
 * Karnataka Minimum Wages Structure (2026-27 Statutory Revision)
 * Governed by Karnataka Labour Department (Notification No. KLD/MW/2026)
 * Zones:
 * - Zone I: BBMP / Greater Bengaluru Urban Agglomeration & Major Municipal Areas
 * - Zone II: City Corporations & District Headquarters (Mysuru, Mangaluru, Hubballi-Dharwad, Belagavi, etc.)
 * - Zone III: Taluk Headquarters, Rural Industrial Areas & KIADB Remote Estates
 */

export const KARNATAKA_MINIMUM_WAGES_2026 = {
  effectiveFrom: "2026-04-01",
  zoneDescriptions: {
    zone1: "Zone I: BBMP / Bengaluru Urban Area",
    zone2: "Zone II: City Municipal Corporations & District Headquarters",
    zone3: "Zone III: Taluk Headquarters & Other Industrial Areas"
  },
  statutoryContributions: {
    epfEmployerPercent: 13.00, // 12% PF + 0.5% Admin + 0.5% EDLI
    esicEmployerPercent: 3.25,  // ESIC Employer contribution
    bonusPercent: 8.33,         // Payment of Bonus Act minimum
    gratuityPercent: 4.81,      // Gratuity provision
    leaveWithWagesPercent: 5.00 // Statutory annual earned leave provision
  },
  rates: {
    unskilled: {
      category: "Unskilled",
      designations: "Factory General Helpers, Loaders/Unloaders (Hamali), Housekeeping Sweepers, Scrap Handlers, Material Movement Helpers",
      zone1: {
        basicMonthly: 14850,
        vdaMonthly: 2420,
        grossMonthly: 17270,
        dailyWage: 664.23,
        epfAmount: 1950.00,
        esicAmount: 561.28,
        estimatedCTC: 21850
      },
      zone2: {
        basicMonthly: 14120,
        vdaMonthly: 2420,
        grossMonthly: 16540,
        dailyWage: 636.15,
        epfAmount: 1950.00,
        esicAmount: 537.55,
        estimatedCTC: 20980
      },
      zone3: {
        basicMonthly: 13450,
        vdaMonthly: 2420,
        grossMonthly: 15870,
        dailyWage: 610.38,
        epfAmount: 1950.00,
        esicAmount: 515.78,
        estimatedCTC: 20170
      }
    },
    semiSkilled: {
      category: "Semi-Skilled",
      designations: "Warehouse Pickers & Packers, Junior Mechanics, Assistant Plumbers/Electricians, Drill Operators, Pallet Jack (BOPT) Handlers",
      zone1: {
        basicMonthly: 16200,
        vdaMonthly: 2420,
        grossMonthly: 18620,
        dailyWage: 716.15,
        epfAmount: 1950.00,
        esicAmount: 605.15,
        estimatedCTC: 23480
      },
      zone2: {
        basicMonthly: 15420,
        vdaMonthly: 2420,
        grossMonthly: 17840,
        dailyWage: 686.15,
        epfAmount: 1950.00,
        esicAmount: 579.80,
        estimatedCTC: 22540
      },
      zone3: {
        basicMonthly: 14710,
        vdaMonthly: 2420,
        grossMonthly: 17130,
        dailyWage: 658.85,
        epfAmount: 1950.00,
        esicAmount: 556.73,
        estimatedCTC: 21680
      }
    },
    skilled: {
      category: "Skilled",
      designations: "Industrial Electricians (HT/LT), Commercial Plumbers, ARC/MIG/TIG Welders, Conventional Lathe & Milling Machinists, Forklift Drivers, STP/ETP Operators",
      zone1: {
        basicMonthly: 17950,
        vdaMonthly: 2420,
        grossMonthly: 20370,
        dailyWage: 783.46,
        epfAmount: 1950.00,
        esicAmount: 662.03,
        estimatedCTC: 25580
      },
      zone2: {
        basicMonthly: 17100,
        vdaMonthly: 2420,
        grossMonthly: 19520,
        dailyWage: 750.77,
        epfAmount: 1950.00,
        esicAmount: 634.40,
        estimatedCTC: 24560
      },
      zone3: {
        basicMonthly: 16320,
        vdaMonthly: 2420,
        grossMonthly: 18740,
        dailyWage: 720.77,
        epfAmount: 1950.00,
        esicAmount: 609.05,
        estimatedCTC: 23620
      }
    },
    highlySkilled: {
      category: "Highly Skilled",
      designations: "CNC & VMC Programmers/Operators, Central Chiller Plant Operators, PLC Automation Technicians, Senior Riggers, Production Shift Supervisors",
      zone1: {
        basicMonthly: 19900,
        vdaMonthly: 2420,
        grossMonthly: 22320,
        dailyWage: 858.46,
        epfAmount: 1950.00,
        esicAmount: 0.00, // Above ESIC wage ceiling of ₹21,000; covered under Group Medical Insurance
        estimatedCTC: 27850
      },
      zone2: {
        basicMonthly: 18950,
        vdaMonthly: 2420,
        grossMonthly: 21370,
        dailyWage: 821.92,
        epfAmount: 1950.00,
        esicAmount: 0.00,
        estimatedCTC: 26720
      },
      zone3: {
        basicMonthly: 18100,
        vdaMonthly: 2420,
        grossMonthly: 20520,
        dailyWage: 789.23,
        epfAmount: 1950.00,
        esicAmount: 666.90,
        estimatedCTC: 25760
      }
    }
  }
};

export default KARNATAKA_MINIMUM_WAGES_2026;
