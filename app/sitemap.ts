import type { MetadataRoute } from "next";
import { appUrl } from "@/lib/supabase-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/upload",
    "/linkedin",
    "/cover-letter",
    "/dashboard",
    "/login",
    "/sample-result",
    "/results",
    "/pricing",
    "/privacy",
    "/trust",
  ].map((path) => ({
      url: `${appUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.7,
    }));
}
