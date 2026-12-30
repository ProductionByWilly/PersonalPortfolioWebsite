import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep old resume links working
  async redirects() {
    return ["Dorry-Resume", "William_Dorry_Resume_IT"].map((name) => ({
      source: `/MiscFiles/${name}.pdf`,
      destination: "/MiscFiles/William_Dorry_Resume.pdf",
      permanent: true,
    }));
  },
};

export default nextConfig;
