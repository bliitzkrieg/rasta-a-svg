import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/ArticleLayout";

const description =
  "What changed on PNG2SVG.IO and when: converter improvements, new export formats, new guides, and site maintenance. The converter and the site are actively maintained.";

export const metadata: Metadata = {
  title: "Changelog",
  description,
  alternates: { canonical: "/changelog" },
  openGraph: {
    title: "Changelog | PNG2SVG.IO",
    description,
    url: "https://png2svg.io/changelog",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Changelog | PNG2SVG.IO",
  url: "https://png2svg.io/changelog",
  description,
};

export default function ChangelogPage() {
  return (
    <ArticleLayout
      title="Changelog"
      lede="What changed on PNG2SVG.IO and when. The converter and the site are maintained in the open, and this page is updated with every release."
      updated="December 28, 2026"
      crumbs={[{ label: "Home", href: "/" }, { label: "Changelog" }]}
      jsonLd={jsonLd}
      related={[
        {
          href: "/about",
          title: "About PNG2SVG.IO",
          description: "Why the converter exists, how it stays private, and how it stays free.",
        },
        {
          href: "/guides",
          title: "All guides",
          description: "Practical guides to converting images into vectors.",
        },
      ]}
    >
      <h2>December 28, 2026</h2>
      <ul>
        <li>
          Three more guessed addresses now land on the real pages: the
          image converter name goes to the image converter, and the
          logo vectorizer and free PNG to SVG names go to the
          converter, instead of returning a not found page.
        </li>
      </ul>

      <h2>December 27, 2026</h2>
      <ul>
        <li>
          Two more guessed addresses now land on the real pages: the
          WebP to SVG name goes to the image converter, since WebP is
          an accepted input just like JPG, and the plain vectorizer
          name goes to the converter, instead of returning a not
          found page.
        </li>
      </ul>

      <h2>December 26, 2026</h2>
      <ul>
        <li>
          More guessed addresses now land on the real pages: the full
          converter name at the root goes to the converter, and the
          image to vector and SVG converter names go to the image
          converter, instead of returning a not found page.
        </li>
      </ul>

      <h2>December 25, 2026</h2>
      <ul>
        <li>
          Two more guessed addresses now land on the real pages: the
          full converter name under /tools goes to the converter, and
          the how-to guide under /blog goes to the guide itself,
          instead of returning a not found page.
        </li>
      </ul>

      <h2>December 23, 2026</h2>
      <ul>
        <li>
          Sitemap freshness dates corrected for the homepage and the
          guides index: both changed on December 17 when the agent guide
          links went in, but the sitemap still carried October dates.
        </li>
      </ul>

      <h2>December 20, 2026</h2>
      <ul>
        <li>
          More guessed addresses now land on the real pages instead of a
          404: the /convert addresses go to the matching converter
          pages, /api-docs goes to the guide for AI agents, and /pricing
          goes to the FAQ, since the converter is free.
        </li>
      </ul>

      <h2>December 19, 2026</h2>
      <ul>
        <li>
          More guessed addresses now land on the real page instead of a
          404: /jpeg-to-svg goes to the JPG converter, /convert-png-to-svg
          and /png-to-vector go to the converter on the homepage, and
          /cricut goes to the Cricut page.
        </li>
        <li>
          Addresses search results were showing now land on the real pages
          too: /tools/png-to-svg goes to the converter, /blog goes to the
          guides, and the two old /blog guide addresses go to the matching
          guides.
        </li>
      </ul>

      <h2>December 17, 2026</h2>
      <ul>
        <li>
          Agents can now check their own work:{" "}
          <code>window.PNG2SVG.compare(svgText, image)</code> renders an SVG
          at the source image&apos;s size and scores it pixel by pixel,
          returning the share of pixels matching within 24 per channel,
          the exact-match share, and the mean absolute error. Convert,
          compare, and retry with another preset if the score is low. The{" "}
          <Link href="/guides/for-ai-agents">guide for AI agents</Link>{" "}
          documents it. Client-side like everything else, no server
          endpoint.
        </li>
        <li>
          Agent conversions are deterministic now: with no preset, the
          deep link and <code>window.PNG2SVG.convert</code> use
          pixel-perfect, as documented, instead of inheriting whatever
          settings the page was last left on.
        </li>
      </ul>

      <h2>December 16, 2026</h2>
      <ul>
        <li>
          The guessed address /png-to-svg now redirects to the converter on
          the homepage instead of returning a 404. It sits next to
          /png-to-eps and /png-to-dxf, so it is the address people and
          agents try first.
        </li>
      </ul>

      <h2>December 2, 2026</h2>
      <ul>
        <li>
          Agent interfaces, all client-side: a deep link that converts an
          image straight from a URL (?image=, with optional preset and
          format), a <code>window.PNG2SVG.convert</code> call for browser
          agents, and a{" "}
          <Link href="/guides/for-ai-agents">new guide for AI agents</Link>{" "}
          explaining both. No server endpoint, files never leave the device.
        </li>
        <li>
          Agent use is now tracked in analytics, so deep-link and API
          conversions can be told apart from manual ones.
        </li>
      </ul>

      <h2>October 28, 2026</h2>
      <ul>
        <li>
          PNG to DXF page rewritten: what the DXF export contains, how to
          size it for laser and CNC work, and new FAQ entries on units and
          layers.
        </li>
        <li>
          Two new guides:{" "}
          <Link href="/guides/why-is-my-svg-file-so-big">
            why SVG files get big and how to shrink them
          </Link>
          , and{" "}
          <Link href="/guides/transparent-png-to-svg">
            keeping transparency when converting a PNG to SVG
          </Link>
          .
        </li>
        <li>
          Search engine housekeeping: example artwork and the old service
          worker script are now marked noindex, so they stop appearing as
          empty pages in search results.
        </li>
        <li>This changelog page, so maintenance is visible instead of assumed.</li>
      </ul>

      <h2>September 30, 2026</h2>
      <ul>
        <li>
          Cricut cut file mode: a preset that traces flat colors with smooth
          outlines, no background, and one layer per color, sized in inches
          for cutting machines.
        </li>
        <li>
          Near-opaque alpha fix: pixels that are almost but not quite opaque
          no longer trace as stray shapes.
        </li>
        <li>
          Design overhaul across the site: new hero, converter workspace,
          shared header and footer, SEO landing pages, legal pages, and ad
          placements.
        </li>
        <li>New logo, share image, and a faster draggable compare gallery.</li>
      </ul>

      <h2>September 27–29, 2026</h2>
      <ul>
        <li>
          Pixel-perfect preset: traces exact pixel edges and adds a correction
          layer for anti-aliased edge pixels, so the SVG matches the original
          image pixel for pixel at its native size.
        </li>
        <li>
          Transparency fixes in the tracer, including correct handling of
          transparent backgrounds instead of painting them in.
        </li>
        <li>
          EPS and DXF exports moved into the converter worker, so every
          conversion offers all three formats.
        </li>
        <li>
          A run of accuracy fixes from an independent review pass: color path
          residuals, polygon paths, preview honesty, and export errors.
        </li>
      </ul>

      <h2>September 26, 2026</h2>
      <ul>
        <li>
          PNG2SVG.IO launches: a free PNG to SVG converter that runs entirely
          in the browser, with no uploads, no sign-up, and no watermarks.
        </li>
      </ul>

      <h2>Questions or a bad conversion?</h2>
      <p>
        Found a bug, have an image that converts badly, or want a feature?
        Email <a href="mailto:hello@png2svg.io">hello@png2svg.io</a>. Reports
        with the source image attached are the fastest way to get a fix into a
        release.
      </p>
    </ArticleLayout>
  );
}
