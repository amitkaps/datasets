/** @prose
 * # The states' tables
 *
 * Census 2011's C-16 table, population by mother tongue, comes on data.gov.in as one resource a
 * state or union territory. This lists each, in census code order, with where
 * [the fetch](fetch.ts) keeps the snapshot that [the build](make.ts) pins.
 */
import { join } from "node:path";

/** Each state's name and its data.gov.in resource, in census code order. */
export const STATES: readonly (readonly [string, string])[] = [
  ["Jammu & Kashmir", "ae9033a6-893f-4c38-83a8-2d5e867f4d9b"],
  ["Himachal Pradesh", "1ce99bcc-959e-4216-9a86-553887ff19b2"],
  ["Punjab", "709331ae-f878-41bb-98ab-7c2de849bd83"],
  ["Chandigarh", "534cdf94-be6a-43d7-8c8a-4efbb5ae1ce9"],
  ["Uttarakhand", "ab89393b-4f54-446b-a0f7-024bab8997d6"],
  ["Haryana", "df187d5d-8c8e-4239-81ff-98f03e2ba1df"],
  ["Delhi", "0e62d52c-1267-4b23-abea-6ae70402327d"],
  ["Rajasthan", "aefbbd61-f637-44c3-8783-171a419b9ac9"],
  ["Uttar Pradesh", "fcc76f97-dc7e-4952-87a8-a3ae08718b31"],
  ["Bihar", "b99d8b7a-7432-4e03-99ee-1ed0c473b156"],
  ["Sikkim", "560d7d11-079f-4d81-a5db-016ea4f60b47"],
  ["Arunachal Pradesh", "c6cc6054-22fe-444a-b5c8-4f8814200351"],
  ["Nagaland", "06d90ff2-4ee6-497f-ac7b-c9e212a780f4"],
  ["Manipur", "261b5ddb-5924-45b3-b5c3-d70ef7be0b57"],
  ["Mizoram", "492b9fb4-8d1c-4f59-9dec-daaec8489f50"],
  ["Tripura", "67d83a22-4927-451f-9669-0d48612f9485"],
  ["Meghalaya", "a2b26602-ee8f-4a72-8833-f88a5d5208d1"],
  ["Assam", "7d7b8ac8-b86d-47bf-8ee4-02a2ad4ac32a"],
  ["West Bengal", "0f727854-c190-462d-afbf-8e263b4fd880"],
  ["Jharkhand", "0802f4fa-97d6-4b97-a76a-4018e2578b3b"],
  ["Odisha", "625b0cd8-a857-440a-84c3-25bf80177b49"],
  ["Chhattisgarh", "e38b7a68-875b-43de-b14d-b427ab988bb1"],
  ["Madhya Pradesh", "9b854a4a-ae1e-4087-b2ee-d538759b773c"],
  ["Gujarat", "ce48f3bf-47b6-41ba-95e9-0683a74d81e1"],
  ["Daman & Diu", "d16758c1-2fb1-4c0f-8a14-f0f0ff8b467c"],
  ["Dadra & Nagar Haveli", "e8d36db0-0ce6-4ee0-9cb5-0c42f6e900ac"],
  ["Maharashtra", "53cae504-2467-401c-87d4-bb95ec902f14"],
  ["Andhra Pradesh", "6930bdcb-df1c-4175-954b-210bacc88224"],
  ["Karnataka", "657739f1-7e45-4eae-b78d-ba1559e22be7"],
  ["Goa", "44b55584-be8f-4761-b62a-fcb322c8927e"],
  ["Lakshadweep", "582aaa35-768a-46ad-992e-cfd67da843c7"],
  ["Kerala", "d6401b6f-b873-4858-82e1-0043a0fea4a1"],
  ["Tamil Nadu", "cb807dfc-bb18-4937-93aa-f352de399790"],
  ["Puducherry", "4eb40e51-7377-4e02-947b-d22f96c0865f"],
  ["Andaman & Nicobar Islands", "702d7044-1576-4640-86fb-cb7eca8e9be6"],
];

/** The code of a whole district or state, in place of a town's. */
export const NOT_A_TOWN = "000000";

/** The snapshot of every state's language totals. */
export const SNAPSHOT = join(import.meta.dirname, "sources", "languages-2011.csv.gz");
