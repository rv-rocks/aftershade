import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { blogPosts } from "@/data/blog";

const staticRoutes: Array<{ path: string; priority: number }> = [
  { path: "", priority: 1 },
  { path: "gallery", priority: 0.9 },
  { path: "pricing", priority: 0.9 },
  { path: "how-it-works", priority: 0.8 },
  { path: "about", priority: 0.8 },
  { path: "order", priority: 0.9 },
  { path: "testimonials", priority: 0.7 },
  { path: "contact", priority: 0.7 },
  { path: "faq", priority: 0.7 },
  { path: "blog", priority: 0.8 },
  { path: "privacy-policy", priority: 0.3 },
  { path: "terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...staticRoutes.map((route) => ({
      url: `${site.siteUrl}/${route.path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: route.priority,
    })),
    ...blogPosts.map((post) => ({
      url: `${site.siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}