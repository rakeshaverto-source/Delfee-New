const checkEnvVariables = require("./check-env-variables")

try {
  checkEnvVariables()
} catch (e) {
  // Allow build even if env vars are missing (CI/CD)
  console.warn("Environment variable check skipped:", e.message)
}

/**
 * Medusa Cloud-related environment variables
 */
const S3_HOSTNAME = process.env.MEDUSA_CLOUD_S3_HOSTNAME
const S3_PATHNAME = process.env.MEDUSA_CLOUD_S3_PATHNAME

/**
 * @type {import('next').NextConfig}
 */
// STATIC_SNAPSHOT=1: build used to crawl a static, DB-free copy of the site
// for plain shared hosting (scripts/static-snapshot.mjs). No image optimizer
// there, so images keep their original URLs; separate distDir so it never
// clobbers the normal .next build.
const STATIC_SNAPSHOT = process.env.STATIC_SNAPSHOT === "1"

const nextConfig = {
  reactStrictMode: true,
  ...(STATIC_SNAPSHOT ? { distDir: ".next-static" } : {}),
  logging: false,
  // Local dev on a low-RAM machine: one worker instead of one per CPU core,
  // otherwise the workers get OOM-killed ("Jest worker encountered 2 child
  // process exceptions"). Production builds (CI) keep the defaults.
  ...(process.env.NODE_ENV !== "production" || STATIC_SNAPSHOT
    ? {
        experimental: {
          cpus: 1,
          workerThreads: false,
          webpackMemoryOptimizations: true,
        },
      }
    : {}),
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: STATIC_SNAPSHOT,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: "medusa-public-images.s3.eu-west-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "medusa-server-testing.s3.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "medusa-server-testing.s3.us-east-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        // Cloudflare R2 — product media. Any *.r2.dev bucket subdomain, so the
        // hostname doesn't need changing if the bucket is ever recreated.
        protocol: "https",
        hostname: "**.r2.dev",
      },
      {
        // Custom domain for R2, once DNS is pointed at the bucket. Harmless
        // while unused; saves a redeploy at the moment we switch off r2.dev.
        protocol: "https",
        hostname: "media.delfee.in",
      },
      {
        // Supabase Storage — legacy. Still referenced by products not yet
        // migrated to R2; remove once the migration is complete.
        protocol: "https",
        hostname: "xhsejjhzxqneoqzlbohv.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      ...(S3_HOSTNAME && S3_PATHNAME
        ? [
            {
              protocol: "https",
              hostname: S3_HOSTNAME,
              pathname: S3_PATHNAME,
            },
          ]
        : []),
    ],
  },
  // Category handles have been renamed twice, and old URLs stay indexed and
  // bookmarked long after. Keep every historical form redirecting to the
  // current one:
  //   1. "Bracelets & Bangles" / "Necklaces & Pendants" were split into
  //      separate categories.
  //   2. Every handle was then standardised to the PLURAL form, which moved
  //      necklace -> necklaces and rakhi -> rakhis.
  async redirects() {
    return [
      {
        source: "/:countryCode/categories/bracelets-bangles",
        destination: "/:countryCode/categories/bracelets",
        permanent: true,
      },
      {
        source: "/:countryCode/categories/necklaces-pendants",
        destination: "/:countryCode/categories/necklaces",
        permanent: true,
      },
      {
        source: "/:countryCode/categories/necklace",
        destination: "/:countryCode/categories/necklaces",
        permanent: true,
      },
      {
        source: "/:countryCode/categories/rakhi",
        destination: "/:countryCode/categories/rakhis",
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
