// FIX: old robots.txt had a relative Sitemap URL and only blocked /admin for Googlebot.
export const dynamic = "force-static";
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/admin" }],
    sitemap: "https://www.ecoleglobale.com/sitemap.xml",
  };
}
