import type { NextConfig } from "next";
import { redirects } from "./redirects";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite"],
  // Course PDFs live in private-files/ and are only sent to people with access (see src/app/api/files).
  outputFileTracingIncludes: { "/api/files/[...path]": ["./private-files/**/*"] },
  async redirects() {
    return redirects;
  },
};

export default nextConfig;
