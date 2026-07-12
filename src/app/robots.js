export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://aipatanisho.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/dashboard/", "/api/", "/auth/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
