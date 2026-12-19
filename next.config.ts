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
      // Same idea for the other obvious guesses: the full spelling of
      // jpg, the plain-English convert address, the vector synonym, and
      // the bare Cricut name. Each lands on the real page, not a 404.
      { source: "/jpeg-to-svg", destination: "/jpg-to-svg", permanent: true },
      { source: "/convert-png-to-svg", destination: "/", permanent: true },
      { source: "/png-to-vector", destination: "/", permanent: true },
      { source: "/cricut", destination: "/svg-for-cricut", permanent: true },
      // Addresses Search Console surfaces while they 404 (Dec 19:
      // /tools/png-to-svg 48 imp, /blog/png-to-svg-guide 33 at pos 10.4,
      // /blog/svg-to-png-guide 31 at pos 9.8): land on the real pages.
      { source: "/tools/png-to-svg", destination: "/", permanent: true },
      { source: "/blog", destination: "/guides", permanent: true },
      {
        source: "/blog/png-to-svg-guide",
        destination: "/guides/how-to-convert-png-to-svg",
        permanent: true,
      },
      {
        source: "/blog/svg-to-png-guide",
        destination: "/guides/png-vs-svg",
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
