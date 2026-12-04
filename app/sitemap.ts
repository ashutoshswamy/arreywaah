import type { MetadataRoute } from "next";
import { company } from "@/lib/data";

const paths = ["", "/services", "/our-work", "/our-team", "/about", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: company.url + p }));
}
