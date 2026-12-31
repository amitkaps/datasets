/** @prose
 * # The states of 2011
 *
 * Each state and union territory of Census 2011, as the source writes it, with the name the dataset
 * gives it and its zone.
 *
 * The zones are India's Zonal Councils, from the States Reorganisation Act of
 * 1956, with the North Eastern Council's states as North-East. The Andaman and Nicobar Islands and
 * Lakshadweep belong to no council, so they're put in South, whose council invites them.
 */

/** A state's name in the dataset, and its zone. */
export type State = readonly [name: string, zone: string];

/** Each state by the name the source gives it. */
export const STATES: ReadonlyMap<string, State> = new Map([
  ["JAMMU & KASHMIR", ["Jammu & Kashmir", "North"]],
  ["HIMACHAL PRADESH", ["Himachal Pradesh", "North"]],
  ["PUNJAB", ["Punjab", "North"]],
  ["CHANDIGARH", ["Chandigarh", "North"]],
  ["UTTARAKHAND", ["Uttarakhand", "Central"]],
  ["HARYANA", ["Haryana", "North"]],
  ["NCT OF DELHI", ["Delhi", "North"]],
  ["RAJASTHAN", ["Rajasthan", "North"]],
  ["UTTAR PRADESH", ["Uttar Pradesh", "Central"]],
  ["BIHAR", ["Bihar", "East"]],
  ["SIKKIM", ["Sikkim", "North-East"]],
  ["ARUNACHAL PRADESH", ["Arunachal Pradesh", "North-East"]],
  ["NAGALAND", ["Nagaland", "North-East"]],
  ["MANIPUR", ["Manipur", "North-East"]],
  ["MIZORAM", ["Mizoram", "North-East"]],
  ["TRIPURA", ["Tripura", "North-East"]],
  ["MEGHALAYA", ["Meghalaya", "North-East"]],
  ["ASSAM", ["Assam", "North-East"]],
  ["WEST BENGAL", ["West Bengal", "East"]],
  ["JHARKHAND", ["Jharkhand", "East"]],
  ["ODISHA", ["Odisha", "East"]],
  ["CHHATTISGARH", ["Chhattisgarh", "Central"]],
  ["MADHYA PRADESH", ["Madhya Pradesh", "Central"]],
  ["GUJARAT", ["Gujarat", "West"]],
  ["DAMAN & DIU", ["Daman & Diu", "West"]],
  ["DADRA & NAGAR HAVELI", ["Dadra & Nagar Haveli", "West"]],
  ["MAHARASHTRA", ["Maharashtra", "West"]],
  ["ANDHRA PRADESH", ["Andhra Pradesh", "South"]],
  ["KARNATAKA", ["Karnataka", "South"]],
  ["GOA", ["Goa", "West"]],
  ["LAKSHADWEEP", ["Lakshadweep", "South"]],
  ["KERALA", ["Kerala", "South"]],
  ["TAMIL NADU", ["Tamil Nadu", "South"]],
  ["PUDUCHERRY", ["Puducherry", "South"]],
  ["ANDAMAN & NICOBAR ISLANDS", ["Andaman & Nicobar Islands", "South"]],
]);
