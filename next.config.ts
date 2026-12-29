import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  redirects() {
    return [
      {
        source: "/resume",
        destination:
          "https://drive.google.com/file/d/1S7q83NTCC9s7ulO11rgPBIiDSyt_aLHU/view",
        permanent: false,
      },
      {
        source: "/gh",
        destination: "https://github.com/Dhruval7878",
        permanent: false,
      },
      {
        source: "/x",
        destination: "https://x.com/Dhruval254",
        permanent: false,
      },
      {
        source: "/li",
        destination: "https://linkedin.com/in/dhruval0254",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
