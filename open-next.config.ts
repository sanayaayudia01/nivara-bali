import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No incremental cache override — every route in this app is statically
// generated at build time (generateStaticParams, no revalidate/ISR), so
// there's nothing for an R2-backed cache to do. Add r2IncrementalCache here
// if the app ever grows on-demand/revalidating routes.
export default defineCloudflareConfig();
