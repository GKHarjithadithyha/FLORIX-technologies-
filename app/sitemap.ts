import { MetadataRoute } from "next";
import { SERVICES } from "@/data/servicesData";
import { SOLUTIONS } from "@/data/solutionsData";
import { INDUSTRIES } from "@/data/industriesData";
import { INSIGHTS } from "@/data/insightsData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.florix.in";

  const staticRoutes = [
    "",
    "/about",
    "/expertise",
    "/services",
    "/solutions",
    "/industries",
    "/technology-practices",
    "/blog",
    "/resources",
    "/florix-connect",
    "/contact",
    "/consultation",
    "/privacy-policy",
    "/terms-and-conditions"
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8
  }));

  const solutionRoutes = SOLUTIONS.map((s) => ({
    url: `${baseUrl}/solutions/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.85
  }));

  const industryRoutes = INDUSTRIES.map((i) => ({
    url: `${baseUrl}/industries/${i.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.85
  }));

  const practiceRoutes = [
    "managed-it-cloud",
    "digital-software",
    "hardware-infrastructure",
    "professional-it-programs"
  ].map((p) => ({
    url: `${baseUrl}/technology-practices/${p}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75
  }));

  const blogRoutes = INSIGHTS.map((b) => ({
    url: `${baseUrl}/blog/${b.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...solutionRoutes,
    ...industryRoutes,
    ...practiceRoutes,
    ...blogRoutes
  ];
}
