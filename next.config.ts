import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        // The converter lives on the homepage, but /png-to-svg is the
        // obvious sibling of /png-to-eps and /png-to-dxf, so people and
        // agents guess it. Send them to the converter instead of a 404.
        source: "/png-to-svg",
        destination: "/",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Example artwork is page furniture, not indexable content.
        source: "/examples/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        // Servable script, not a page. Kept for old installs; never indexed.
        source: "/sw.js",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
