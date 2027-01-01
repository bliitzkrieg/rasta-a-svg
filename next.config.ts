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
      // Guessable addresses that used to 404 (Dec 20): the /convert/*
      // family, /api-docs, and /pricing. Each lands on the real page
      // that matches the intent. Preventive only: a re-check of Search
      // Console the same day showed Google is not surfacing these, so
      // no impressions are claimed for them.
      { source: "/convert", destination: "/", permanent: true },
      { source: "/convert/png-to-svg", destination: "/", permanent: true },
      { source: "/convert/jpg-to-svg", destination: "/jpg-to-svg", permanent: true },
      { source: "/convert/webp-to-svg", destination: "/image-to-svg", permanent: true },
      { source: "/convert/logo-to-svg", destination: "/logo-to-vector", permanent: true },
      {
        source: "/convert/png-to-svg-with-transparent-background",
        destination: "/guides/transparent-png-to-svg",
        permanent: true,
      },
      { source: "/convert/svg-to-png", destination: "/guides/png-vs-svg", permanent: true },
      { source: "/convert/:path*", destination: "/", permanent: true },
      { source: "/api-docs", destination: "/guides/for-ai-agents", permanent: true },
      { source: "/pricing", destination: "/faq", permanent: true },
      // More guessable addresses that used to 404 (Dec 25): the full
      // converter name under /tools, and the how-to guide under /blog.
      // Preventive only: exact-page checks in Search Console the same
      // day showed no impressions for either, so none are claimed.
      { source: "/tools/png-to-svg-converter", destination: "/", permanent: true },
      {
        source: "/blog/how-to-convert-png-to-svg",
        destination: "/guides/how-to-convert-png-to-svg",
        permanent: true,
      },
      // More guessable addresses that used to 404 (Dec 26): the full
      // converter name at the root, and the vector wording people use
      // for the image converter. Preventive only, no impressions claimed.
      { source: "/png-to-svg-converter", destination: "/", permanent: true },
      {
        source: "/image-to-vector",
        destination: "/image-to-svg",
        permanent: true,
      },
      { source: "/svg-converter", destination: "/image-to-svg", permanent: true },
      // More guessable addresses that used to 404 (Dec 27): the WebP
      // sibling of /jpg-to-svg (WebP is an accepted input), and the
      // plain vectorizer name. Preventive only, no impressions claimed.
      { source: "/webp-to-svg", destination: "/image-to-svg", permanent: true },
      { source: "/vectorizer", destination: "/", permanent: true },
      // More guessable addresses that used to 404 (Dec 28): the image
      // converter name, the logo vectorizer name, and the free PNG to
      // SVG name. Preventive only, no impressions claimed.
      { source: "/image-converter", destination: "/image-to-svg", permanent: true },
      { source: "/logo-vectorizer", destination: "/", permanent: true },
      { source: "/free-png-to-svg", destination: "/", permanent: true },
      // More guessable addresses that used to 404 (Dec 29): the PNG
      // vectorizer name, the vectorize verb, and the EPS and DXF
      // converter names beside their format pages. Preventive only,
      // no impressions claimed.
      { source: "/png-vectorizer", destination: "/", permanent: true },
      { source: "/vectorize-image", destination: "/image-to-svg", permanent: true },
      { source: "/eps-converter", destination: "/png-to-eps", permanent: true },
      { source: "/dxf-converter", destination: "/png-to-dxf", permanent: true },
      // More guessable addresses that used to 404 (Dec 30): the
      // vectorize verb with PNG, the logo to SVG name, and the plain
      // convert and PNG converter names. Preventive only, no
      // impressions claimed.
      { source: "/vectorize-png", destination: "/", permanent: true },
      { source: "/logo-to-svg", destination: "/logo-to-vector", permanent: true },
      {
        source: "/convert-image-to-svg",
        destination: "/image-to-svg",
        permanent: true,
      },
      { source: "/png-converter", destination: "/", permanent: true },
      // More guessable addresses that used to 404 (Dec 31): the trace
      // wording people use for vectorizing, and the logo names beside
      // /logo-to-vector. Preventive only, no impressions claimed.
      { source: "/trace-image", destination: "/image-to-svg", permanent: true },
      { source: "/image-tracer", destination: "/image-to-svg", permanent: true },
      { source: "/vectorize-logo", destination: "/logo-to-vector", permanent: true },
      { source: "/logo-converter", destination: "/logo-to-vector", permanent: true },
      // More guessable addresses that used to 404 (Jan 1): the online
      // wording for the converter, and the plain convert-to and maker
      // names. Preventive only, no impressions claimed.
      { source: "/png-to-svg-online", destination: "/", permanent: true },
      { source: "/online-png-to-svg", destination: "/", permanent: true },
      { source: "/convert-to-svg", destination: "/image-to-svg", permanent: true },
      { source: "/vector-converter", destination: "/image-to-svg", permanent: true },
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
