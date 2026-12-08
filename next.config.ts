import type { NextConfig } from "next";

const isCpanel = process.env.CPANEL === "1";

const nextConfig: NextConfig = {
  // Static HTML for cPanel/Apache (upload the zip from dist-cpanel/ to public_html).
  // Export mode cannot use Cache Components / PPR.
  ...(isCpanel
    ? {
        output: "export" as const,
        images: { unoptimized: true },
        trailingSlash: true,
        // Site is extracted to public_html/nextjs-live/ beside WordPress.
        basePath: "/nextjs-live",
        assetPrefix: "/nextjs-live",
        cacheComponents: false,
        partialPrefetching: false,
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
