import type { MetadataRoute } from "next";
import { WORKS, SITE } from "@/lib/work";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/isler", ...WORKS.map(w => `/isler/${w.slug}`)].map(p => ({ url: SITE + (p || "/") }));
}
