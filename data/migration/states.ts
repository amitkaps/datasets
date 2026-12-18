/** @prose
 * # The states' tables
 *
 * Census 2001's D-3 table, migrants by place of last residence, comes on data.gov.in as one
 * resource a state or union territory, the place they were counted in. This lists each, in census
 * code order, by the name its resource gives it, with where [the fetch](fetch.ts) keeps the
 * snapshot that [the build](make.ts) pins.
 */
import { join } from "node:path";

/** Each place of enumeration's name and its data.gov.in resource, in census code order. */
export const STATES: readonly (readonly [string, string])[] = [
  ["Jammu & Kashmir", "740c4d0e-08a5-4175-bc24-829bdc9c0f4c"],
  ["Himachal Pradesh", "c902b970-dffa-4f53-bc1f-785a721c618f"],
  ["Punjab", "c1551d3f-b3f2-46f1-9d96-e23619d28d20"],
  ["Chandigarh", "3753c8e4-9410-4694-9f48-c67511750319"],
  ["Uttaranchal", "4c97a506-b966-4619-b5ca-ae0f63132ffd"],
  ["Haryana", "435cb527-7d13-457b-95a5-16a4ca9d8c8f"],
  ["Delhi", "7e62fe6e-a8c3-4d1e-83d4-295b89baa7da"],
  ["Rajasthan", "44d8fd92-05c1-49c3-be55-02d165bfcc01"],
  ["Uttar Pradesh", "e4a0be1a-cef4-4e36-899c-8f76379840ec"],
  ["Bihar", "27214bf9-41cb-4be8-8828-05ececcd0d39"],
  ["Sikkim", "8471beac-5519-4562-9884-06813d0ed043"],
  ["Arunachal Pradesh", "b5bc4c51-e733-477a-8011-36ba629a4ff1"],
  ["Nagaland", "a3f4516c-aca4-47ff-80e8-964a06e93c29"],
  ["Manipur", "c0db0ace-f1f0-4e93-b188-994efe84d6a1"],
  ["Mizoram", "d01435ab-d7f7-4bbd-bdae-59f1d92082f2"],
  ["Tripura", "2116ad1d-c30a-4dc3-9685-7a9763498ea3"],
  ["Meghalaya", "6830a328-38a4-410c-bf24-9809b1659002"],
  ["Assam", "fd7de564-2cf6-4062-9191-7aae76bd2d08"],
  ["West Bengal", "4ad49f0f-765a-4904-9671-622b218ddd28"],
  ["Jharkhand", "29d5e5bd-5e10-45e1-9fde-e18bcbe83a9b"],
  ["Orissa", "e5f94d51-44ef-4e68-8bec-19bdfd09cf06"],
  ["Chhattisgarh", "f76e1a4b-f6ed-4ac4-8b81-ce84775b5b08"],
  ["Madhya Pradesh", "1cddd4be-9e4b-4727-b9b9-2979f24fbee5"],
  ["Gujarat", "36b2e2c8-eeb9-4376-aca4-48938da2387f"],
  ["Daman & Diu", "c21fc5c5-52ed-4fe8-a684-4bfe55e70a30"],
  ["Dadra & Nagar Haveli", "d81f0f6d-57a3-42f9-b6f8-6c27d4824777"],
  ["Maharashtra", "e4d0002c-ee36-4624-98f7-e4b0e877d696"],
  ["Andhra Pradesh", "dc9f43f2-cca7-42e6-8105-e4a696d9c2d2"],
  ["Karnataka", "1b85780f-a44e-429e-b3e6-3554b03e8e54"],
  ["Goa", "7923705d-4649-45b1-bbd7-add8d076cdc1"],
  ["Lakshadweep", "c0605a49-92d0-496f-88ae-041a3c18a20f"],
  ["Kerala", "8d64c79b-837b-407b-9cf6-f7b9fb959e60"],
  ["Tamil Nadu", "e9f96408-624e-4dd9-a30c-f6099d1c8361"],
  ["Pondicherry", "65f00d2f-54e3-494d-b546-4546f0217e96"],
  ["Andaman & Nicobar Islands", "6d893f6d-5af5-446d-967a-8d8fc214cf82"],
];

/** The filters that keep a state's own rows for all migrants, every duration and place. */
export const FILTERS = {
  district_code: "00",
  total__rural__urban: "Total",
  duration_of_residence: "All durations of residence",
  last_residence___rural_urban: "Total",
};

/** The snapshot of every state's kept rows, as the API gave them. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "migration-2001.csv.gz");
