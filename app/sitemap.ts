import type { MetadataRoute } from "next";
import { company } from "@/lib/data";

const paths = ["", "/services", "/our-work", "/about", "/arrey-waah", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: company.url + p }));
}
