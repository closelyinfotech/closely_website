import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/seo";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }];
}
