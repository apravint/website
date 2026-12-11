import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE = "https://www.pravintamilan.com";

// Every page Google should index. /privacy/ and /terms/ are left out: their canonical is /legal/.
// Add new pages here (for example a new app's privacy page) so Google finds them.
export const SITEMAP_PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1.0 },
  { path: "/apps/", priority: 0.9 },
  { path: "/thirukkural/", priority: 0.9 },
  { path: "/kavithai/", priority: 0.8 },
  { path: "/calendar/", priority: 0.8 },
  { path: "/iram-os/", priority: 0.8 },
  { path: "/projects/", priority: 0.7 },
  { path: "/markets/", priority: 0.6 },
  { path: "/arcade/", priority: 0.5 },
  { path: "/tv/", priority: 0.5 },
  { path: "/ai/", priority: 0.5 },
  { path: "/legal/", priority: 0.3 },
  { path: "/launcher/privacy/", priority: 0.3 },
  { path: "/desk-clock/privacy/", priority: 0.3 },
  { path: "/city-guides/privacy/", priority: 0.3 },
  { path: "/tools/qr/privacy/", priority: 0.3 },
  { path: "/tools/scanner/privacy/", priority: 0.3 },
  { path: "/tools/age/privacy/", priority: 0.3 },
  { path: "/tools/puthagam/privacy/", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return SITEMAP_PAGES.map(({ path, priority }) => ({ url: `${BASE}${path}`, lastModified, priority }));
}
