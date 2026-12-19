/** @prose
 * # The Worker
 *
 * What Cloudflare runs: its name, domain and compatibility date, and `workers.dev` and
 * preview URLs off, so the site answers only on its domain. The `ship` script names the folder
 * it serves.
 *
 * Keep the name equal to the Worker connected to this repository in the dashboard. The build and
 * deploy commands are set on the Worker, as craftz's rules list.
 */
export default {
  worker: {
    name: "datasets",
    domains: ["datasets.amitkaps.com"],
    compatibilityDate: "2026-12-16",
    workersDev: false,
    previewUrls: false,
  },
};
