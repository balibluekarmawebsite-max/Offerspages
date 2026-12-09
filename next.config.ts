import type { NextConfig } from "next";

/**
 * Content-Security-Policy.
 *
 * This site self-hosts everything: fonts come from `next/font` (served from our
 * own origin), images live under /public, and there are no third-party scripts,
 * analytics or iframes. So the policy can be tight.
 *
 * - 'unsafe-inline' in script-src/style-src is required by the Next.js App
 *   Router (inline hydration bootstrap) and next/font (injected <style>). It is
 *   the one unavoidable relaxation; everything else is locked to 'self'.
 * - frame-ancestors 'none' + object-src 'none' + base-uri 'self' close the
 *   common clickjacking / base-tag / plugin vectors.
 * - img-src allows https: so CMS-hosted images keep working if we ever point
 *   <img> at the Directus asset host; images are a low-risk sink for CSP.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  // Force HTTPS for 2 years, include subdomains, and allow HSTS preload.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // Block framing entirely (clickjacking). frame-ancestors above is the modern
  // equivalent; this covers older browsers.
  { key: "X-Frame-Options", value: "DENY" },
  // Stop MIME-sniffing of responses.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Don't leak full URLs to other origins.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Deny access to powerful browser features we never use.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  // Isolate this origin's browsing context group.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "Content-Security-Policy", value: csp },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Don't advertise the framework/version in the Server header.
  poweredByHeader: false,
  images: {
    // next/image is not used (we render plain <img>), but the /_next/image
    // optimizer endpoint still exists. Restrict it to our own origin so it
    // can't be abused as an open image proxy / SSRF vector. Add the Directus
    // asset host here if images are ever served cross-origin.
    remotePatterns: [
      { protocol: "https", hostname: "offers.bluekarmasecrets.com" },
    ],
  },
  async headers() {
    return [
      {
        // Apply the security headers to every route.
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
