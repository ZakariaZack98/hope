import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/about", "/curriculum", "/faq", "/policy", "/enroll"],
      disallow: [
        "/admin",
        "/dashboard",
        "/enroll/consent",
        "/login",
        "/change-password",
        "/forgot-password",
        "/reset-password",
        "/verify",
        "/api/",
      ],
    },
  };
}
