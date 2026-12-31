/** @prose
 * # The states that make power
 *
 * Each state and union territory as the source writes it, with the name and the two-letter code the
 * dataset gives it. The names and codes are [the census's](../census/states.ts), with Telangana and
 * Ladakh, which became a state and a union territory after 2011.
 */

/** Each state's name and code, by the name the source gives it. */
export const STATES: ReadonlyMap<string, readonly [name: string, code: string]> = new Map([
  ["Andaman and Nicobar Islands", ["Andaman & Nicobar Islands", "AN"]],
  ["Andhra Pradesh", ["Andhra Pradesh", "AP"]],
  ["Arunachal Pradesh", ["Arunachal Pradesh", "AR"]],
  ["Assam", ["Assam", "AS"]],
  ["Bihar", ["Bihar", "BR"]],
  ["Chandigarh", ["Chandigarh", "CH"]],
  ["Chhattisgarh", ["Chhattisgarh", "CG"]],
  ["Dadra and Nagar Haveli", ["Dadra & Nagar Haveli", "DN"]],
  ["Daman and Diu", ["Daman & Diu", "DD"]],
  ["Delhi", ["Delhi", "DL"]],
  ["Goa", ["Goa", "GA"]],
  ["Gujarat", ["Gujarat", "GJ"]],
  ["Haryana", ["Haryana", "HR"]],
  ["Himachal Pradesh", ["Himachal Pradesh", "HP"]],
  ["Jammu and Kashmir", ["Jammu & Kashmir", "JK"]],
  ["Jharkhand", ["Jharkhand", "JH"]],
  ["Karnataka", ["Karnataka", "KA"]],
  ["Kerala", ["Kerala", "KL"]],
  ["Ladakh", ["Ladakh", "LA"]],
  ["Lakshadweep", ["Lakshadweep", "LD"]],
  ["Madhya Pradesh", ["Madhya Pradesh", "MP"]],
  ["Maharashtra", ["Maharashtra", "MH"]],
  ["Manipur", ["Manipur", "MN"]],
  ["Meghalaya", ["Meghalaya", "ML"]],
  ["Mizoram", ["Mizoram", "MZ"]],
  ["Nagaland", ["Nagaland", "NL"]],
  ["Orissa", ["Odisha", "OD"]],
  ["Puducherry", ["Puducherry", "PY"]],
  ["Punjab", ["Punjab", "PB"]],
  ["Rajasthan", ["Rajasthan", "RJ"]],
  ["Sikkim", ["Sikkim", "SK"]],
  ["Tamil Nadu", ["Tamil Nadu", "TN"]],
  ["Telangana", ["Telangana", "TG"]],
  ["Tripura", ["Tripura", "TR"]],
  ["Uttar Pradesh", ["Uttar Pradesh", "UP"]],
  ["Uttarakhand", ["Uttarakhand", "UK"]],
  ["West Bengal", ["West Bengal", "WB"]],
]);
