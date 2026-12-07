import type { NextConfig } from "next";

// Security headers sent with every page. They tell the visitor's browser to be stricter:
const securityHeaders = [
  // Always use HTTPS for this site (for the next 2 years)
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  // Don't let other websites show this site inside a frame (stops "clickjacking"),
  // don't load plugins, and only send forms / set the base address to this site itself
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'" },
  { key: "X-Frame-Options", value: "DENY" }, // same as frame-ancestors, for older browsers
  // Don't guess file types (a text file can't be run as a script)
  { key: "X-Content-Type-Options", value: "nosniff" },
  // When a visitor clicks a link to another site, only tell it the domain, not the full page address
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The site never needs the camera, microphone or location, so switch them off
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false, // don't advertise which framework the site runs on
  headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Old single-portfolio addresses (shared before the platform existed) keep
  // working: they now lead to the first portfolio, /netchenchen.
  redirects() {
    return [
      { source: "/projects/:path*", destination: "/netchenchen/projects/:path*", permanent: false },
      { source: "/projects", destination: "/netchenchen/projects", permanent: false },
      { source: "/interests", destination: "/netchenchen/interests", permanent: false },
      { source: "/about", destination: "/netchenchen/about", permanent: false },
      { source: "/contact", destination: "/netchenchen/contact", permanent: false },
      { source: "/admin/:path*", destination: "/dashboard", permanent: false },
      { source: "/admin", destination: "/dashboard", permanent: false },
    ];
  },
};

export default nextConfig;
