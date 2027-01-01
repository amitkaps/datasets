/** @prose
 * # The countries' source
 *
 * The World Bank's indicators that [the fetch](fetch.ts) asks for, and where it keeps the snapshots
 * that [the build](make.ts) pins. They're grouped under the UN's 17 Sustainable Development Goals,
 * two to four to a goal. Some stand in for a goal and aren't the UN's own indicators for it.
 */
import { join } from "node:path";

/** The World Bank's service for its World Development Indicators. */
export const SERVICE = "https://api.worldbank.org/v2";

/** The first year and the last that a country's latest value may come from. */
export const YEARS: readonly [first: number, last: number] = [2015, 2025];

const SOURCES = join(import.meta.dirname, "sources");

/** The snapshot of each country, with its region and income group. */
export const COUNTRIES = join(SOURCES, "countries.csv");

/** The snapshot of each indicator's name, source and licence. */
export const INDICATORS = join(SOURCES, "indicators.csv");

/** The snapshot of every value in those years, each as the World Bank gave it. */
export const VALUES = join(SOURCES, "values.csv.gz");

/** The population, which the weighted fields are weighted by. */
export const POPULATION = "SP.POP.TOTL";

/** Each column's indicator, by goal. */
export const GOALS: Readonly<Record<number, Readonly<Record<string, string>>>> = {
  1: {
    poverty: "SI.POV.DDAY",
    national_poverty: "SI.POV.NAHC",
    protected: "per_allsp.cov_pop_tot",
  },
  2: { undernourished: "SN.ITK.DEFC.ZS", stunted: "SH.STA.STNT.ZS", overweight: "SH.STA.OWGH.ZS" },
  3: {
    maternal_deaths: "SH.STA.MMRT",
    child_deaths: "SH.DYN.MORT",
    tobacco: "SH.PRV.SMOK",
    suicides: "SH.STA.SUIC.P5",
  },
  4: {
    literacy: "SE.ADT.LITR.ZS",
    primary_completion: "SE.PRM.CMPT.ZS",
    trained_teachers: "SE.PRM.TCAQ.ZS",
    education_spending: "SE.XPD.TOTL.GD.ZS",
  },
  5: {
    women_in_parliament: "SG.GEN.PARL.ZS",
    women_managers: "SL.EMP.SMGT.FE.ZS",
    married_by_18: "SP.M18.2024.FE.ZS",
  },
  6: {
    safe_water: "SH.H2O.SMDW.ZS",
    safe_toilets: "SH.STA.SMSS.ZS",
    water_stress: "ER.H2O.FWST.ZS",
  },
  7: {
    electricity: "EG.ELC.ACCS.ZS",
    clean_cooking: "EG.CFT.ACCS.ZS",
    renewables: "EG.FEC.RNEW.ZS",
  },
  8: {
    growth: "NY.GDP.PCAP.KD.ZG",
    unemployment: "SL.UEM.TOTL.ZS",
    bank_account: "FX.OWN.TOTL.ZS",
  },
  9: {
    manufacturing: "NV.IND.MANF.ZS",
    research_spending: "GB.XPD.RSDV.GD.ZS",
    researchers: "SP.POP.SCIE.RD.P6",
  },
  10: { gini: "SI.POV.GINI", below_half_median: "SI.DST.50MD", top_tenth: "SI.DST.10TH.10" },
  11: {
    slums: "EN.POP.SLUM.UR.ZS",
    fine_dust: "EN.ATM.PM25.MC.M3",
    largest_city: "EN.URB.LCTY.UR.ZS",
  },
  12: { depletion: "NY.ADJ.DRES.GN.ZS", resource_rents: "NY.GDP.TOTL.RT.ZS" },
  13: {
    greenhouse_gases: "EN.GHG.ALL.PC.CE.AR5",
    carbon: "EN.GHG.CO2.PC.CE.AR5",
    carbon_intensity: "EN.GHG.CO2.RT.GDP.PP.KD",
  },
  14: {
    protected_seas: "ER.MRN.PTMR.ZS",
    fish_catch: "ER.FSH.PROD.MT",
    threatened_fish: "EN.FSH.THRD.NO",
  },
  15: {
    forest: "AG.LND.FRST.ZS",
    protected_land: "ER.LND.PTLD.ZS",
    threatened_mammals: "EN.MAM.THRD.NO",
  },
  16: {
    homicides: "VC.IHR.PSRC.P5",
    registered_births: "SP.REG.BRTH.ZS",
    bribes: "IC.FRM.BRIB.ZS",
  },
  17: {
    internet: "IT.NET.USER.ZS",
    broadband: "IT.NET.BBND.P2",
    remittances: "BX.TRF.PWKR.DT.GD.ZS",
    tax_revenue: "GC.TAX.TOTL.GD.ZS",
  },
};

/** Each column that holds an indicator and its code, in the file's order. */
export const COLUMNS: readonly (readonly [column: string, code: string])[] = [
  ["population", POPULATION],
  ...Object.values(GOALS).flatMap((goal) => Object.entries(goal)),
];
