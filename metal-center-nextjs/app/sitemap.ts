import type { MetadataRoute } from "next";
import { fetchArticles } from "@/lib/cms";

// این فایل به‌صورت خودکار در آدرس /sitemap.xml در دسترس گوگل قرار می‌گیرد.
// صفحه‌های ثابت را به لیست routes اضافه کنید. مقاله‌های پنل خودکار خوانده می‌شوند.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://metalcenterco.ir"; // بعداً با دامنه‌ی نهایی جایگزین شود

  const routes = [
    "",
    "/products",
    "/prices",
    "/rfq",
    "/factories",
    "/knowledge",
    "/knowledge/steel-plate-weight",
    "/steel-weight-calculator",
    "/services",
    "/export",
    "/about",
    "/contact",
  ];

  const articles = (await fetchArticles()) ?? [];

  return [
    ...routes.map((route) => ({
      url: `${base}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "/prices" ? ("hourly" as const) : ("weekly" as const),
      priority: route === "" ? 1 : 0.7,
    })),
    ...articles.map((a) => ({
      url: `${base}/knowledge/${encodeURIComponent(a.slug || a.id)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
