/** @prose
 * # The states of 2011
 *
 * Each state and union territory of Census 2011, as the source writes it, with the name the dataset
 * gives it, its two-letter code and its zone.
 *
 * The zones are India's Zonal Councils, from the States Reorganisation Act of
 * 1956, with the North Eastern Council's states as North-East. The Andaman and Nicobar Islands and
 * Lakshadweep belong to no council, so they're put in South, whose council invites them.
 *
 * The codes are the ones India puts on number plates and in ISO 3166-2, as in `UP`. Daman and Diu
 * and Dadra and Nagar Haveli keep the two they had until they merged in 2020.
 */

/** A state's name in the dataset, its two-letter code and its zone. */
export type State = readonly [name: string, code: string, zone: string];

/** Each state by the name the source gives it. */
export const STATES: ReadonlyMap<string, State> = new Map([
  ["JAMMU & KASHMIR", ["Jammu & Kashmir", "JK", "North"]],
  ["HIMACHAL PRADESH", ["Himachal Pradesh", "HP", "North"]],
  ["PUNJAB", ["Punjab", "PB", "North"]],
  ["CHANDIGARH", ["Chandigarh", "CH", "North"]],
  ["UTTARAKHAND", ["Uttarakhand", "UK", "Central"]],
  ["HARYANA", ["Haryana", "HR", "North"]],
  ["NCT OF DELHI", ["Delhi", "DL", "North"]],
  ["RAJASTHAN", ["Rajasthan", "RJ", "North"]],
  ["UTTAR PRADESH", ["Uttar Pradesh", "UP", "Central"]],
  ["BIHAR", ["Bihar", "BR", "East"]],
  ["SIKKIM", ["Sikkim", "SK", "North-East"]],
  ["ARUNACHAL PRADESH", ["Arunachal Pradesh", "AR", "North-East"]],
  ["NAGALAND", ["Nagaland", "NL", "North-East"]],
  ["MANIPUR", ["Manipur", "MN", "North-East"]],
  ["MIZORAM", ["Mizoram", "MZ", "North-East"]],
  ["TRIPURA", ["Tripura", "TR", "North-East"]],
  ["MEGHALAYA", ["Meghalaya", "ML", "North-East"]],
  ["ASSAM", ["Assam", "AS", "North-East"]],
  ["WEST BENGAL", ["West Bengal", "WB", "East"]],
  ["JHARKHAND", ["Jharkhand", "JH", "East"]],
  ["ODISHA", ["Odisha", "OD", "East"]],
  ["CHHATTISGARH", ["Chhattisgarh", "CG", "Central"]],
  ["MADHYA PRADESH", ["Madhya Pradesh", "MP", "Central"]],
  ["GUJARAT", ["Gujarat", "GJ", "West"]],
  ["DAMAN & DIU", ["Daman & Diu", "DD", "West"]],
  ["DADRA & NAGAR HAVELI", ["Dadra & Nagar Haveli", "DN", "West"]],
  ["MAHARASHTRA", ["Maharashtra", "MH", "West"]],
  ["ANDHRA PRADESH", ["Andhra Pradesh", "AP", "South"]],
  ["KARNATAKA", ["Karnataka", "KA", "South"]],
  ["GOA", ["Goa", "GA", "West"]],
  ["LAKSHADWEEP", ["Lakshadweep", "LD", "South"]],
  ["KERALA", ["Kerala", "KL", "South"]],
  ["TAMIL NADU", ["Tamil Nadu", "TN", "South"]],
  ["PUDUCHERRY", ["Puducherry", "PY", "South"]],
  ["ANDAMAN & NICOBAR ISLANDS", ["Andaman & Nicobar Islands", "AN", "South"]],
]);
