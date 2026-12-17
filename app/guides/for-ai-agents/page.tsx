import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { ArticleLayout } from "@/components/ArticleLayout";

const description =
  "Instructions for AI agents: convert a PNG to SVG with a deep link or a JavaScript call, then score the result against the source image with window.PNG2SVG.compare. Free, no key, no uploads, everything runs in the browser.";

export const metadata: Metadata = {
  title: "Using PNG2SVG.IO as an AI Agent",
  description,
  alternates: { canonical: "/guides/for-ai-agents" },
  openGraph: {
    title: "Using PNG2SVG.IO as an AI Agent",
    description,
    url: "https://png2svg.io/guides/for-ai-agents",
  },
};

const codeStyle: CSSProperties = {
  background: "var(--surface-soft)",
  border: "1px solid var(--line)",
  borderRadius: "10px",
  padding: "0.75rem 1rem",
  overflowX: "auto",
  fontSize: "0.85rem",
  fontFamily: 'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
  whiteSpace: "pre-wrap",
  wordBreak: "break-all",
};

const steps = [
  {
    name: "Open a deep link",
    text: "Open https://png2svg.io/?image=<image-url> in a browser. The page fetches the image, queues it, and converts it with the default settings. Add &preset=cricut and &format=dxf to pick a preset and a download format.",
  },
  {
    name: "Call window.PNG2SVG.convert",
    text: "From any page on png2svg.io, call await window.PNG2SVG.convert(input, options). Pass a File, a Blob, or an image URL, and get back { format, fileName, content } with the SVG, EPS, or DXF text.",
  },
  {
    name: "Check the result with window.PNG2SVG.compare",
    text: "Call await window.PNG2SVG.compare(svgText, image) with the SVG text and the source image as a File, Blob, or URL. It renders the SVG at the source size and resolves with { score, exactMatch, meanAbsError, width, height, tolerance }, where score is the share of pixels matching the source within 24 per channel. If the score is below your threshold, convert again with another preset and compare again.",
  },
  {
    name: "Use the converter in the browser",
    text: "Open https://png2svg.io, upload a PNG, JPG, or WebP file, and download the SVG, EPS, or DXF. No account, no key, and the file never leaves the device.",
  },
];

const faqs = [
  {
    question: "Do I need an API key?",
    answer:
      "No. There is no key, no account, and no sign-up. The deep link and the JavaScript API work for any visitor, and the converter is free.",
  },
  {
    question: "Is there a server API I can call with HTTP?",
    answer:
      "No, by design. PNG2SVG.IO converts entirely in the browser, so there is no server endpoint to call. Use the deep link if you have a browser, or window.PNG2SVG.convert if you can run JavaScript on the page.",
  },
  {
    question: "What image sizes work?",
    answer:
      "Images up to 25 MB are accepted. Every image is traced at 1000 pixels on its long edge, so a larger source gives the same vector as a 1000 pixel copy.",
  },
  {
    question: "Can I convert more than one image at a time?",
    answer:
      "The deep link and the JavaScript call each handle one image. In the browser, you can queue several images at once and download them all as a ZIP.",
  },
  {
    question: "How do I check whether a conversion is good enough?",
    answer:
      "Call window.PNG2SVG.compare(svgText, image) with the SVG text and the source image. It renders the SVG at the source size and returns a score from 0 to 1: the share of pixels matching the source within 24 per channel, the same tolerance the converter uses to measure itself. It also returns the exact-match share and the mean absolute error per channel. A flat logo on the pixel-perfect preset should score close to 1; a photograph traced with a simplified preset will score lower. If the score is below your threshold, convert again with another preset and compare again.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Using PNG2SVG.IO as an AI Agent",
    description:
      "Convert a PNG image to a vector SVG, EPS, or DXF file with PNG2SVG.IO, using a deep link, a JavaScript call, or the browser converter.",
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Using PNG2SVG.IO as an AI Agent",
    url: "https://png2svg.io/guides/for-ai-agents",
    description,
  },
];

export default function ForAiAgentsPage() {
  return (
    <ArticleLayout
      title="Using PNG2SVG.IO as an AI agent"
      lede="PNG2SVG.IO converts PNG, JPG, and WebP images into SVG, EPS, and DXF files, entirely in the browser. There is no server API and no key. This page tells an agent exactly how to use it."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Guides", href: "/guides" },
        { label: "For AI agents" },
      ]}
      jsonLd={jsonLd}
      related={[
        {
          href: "/guides/how-to-convert-png-to-svg",
          title: "How to convert PNG to SVG",
          description: "The basic workflow: drop an image, choose a preset, compare, and download.",
        },
        {
          href: "/png-to-dxf",
          title: "PNG to DXF converter",
          description: "DXF files for laser cutters, CNC machines, Silhouette Studio, and CAD software.",
        },
        {
          href: "/png-to-eps",
          title: "PNG to EPS converter",
          description: "EPS files for print shops, stock vector sites, and older design software.",
        },
        {
          href: "/faq",
          title: "Frequently asked questions",
          description: "Short answers about privacy, file limits, formats, presets, and compatibility.",
        },
      ]}
    >
      <h2>What this tool does</h2>
      <p>
        Give it a raster image and it traces the shapes into a layered vector
        file, one layer per color. Every conversion produces SVG, EPS, and DXF
        from the same trace. The tracing runs as WebAssembly in the browser,
        so the image never leaves the device, and nothing is uploaded to a
        server.
      </p>

      <h2>Method 1: open a deep link</h2>
      <p>
        The simplest way to convert one image. Open a link like this in a
        browser and the page fetches the image, queues it, and converts it
        automatically. The converted file is ready to download from the page.
        Downloads never start on their own, so the agent or the user clicks
        the download button.
      </p>
      <pre style={codeStyle}>
        <code>
          https://png2svg.io/?image=https%3A%2F%2Fexample.com%2Flogo.png&preset=cricut&format=dxf
        </code>
      </pre>
      <p>The link takes three parameters:</p>
      <ul>
        <li>
          <strong>image</strong> (required): a public http or https URL to a
          PNG, JPG, or WebP image. The browser fetches it, so the host must
          allow cross-origin requests. If the fetch is blocked, download the
          image first and use method 2 or 3 instead.
        </li>
        <li>
          <strong>preset</strong> (optional): one of{" "}
          <code>pixel-perfect</code>, <code>smaller-file</code>,{" "}
          <code>cricut</code>, or <code>black-white</code>. It wins over any
          saved settings. Pixel-perfect is the default.
        </li>
        <li>
          <strong>format</strong> (optional): the main download button
          becomes <code>svg</code>, <code>eps</code>, or <code>dxf</code>.
          SVG is the default. All three formats stay available in the menu.
        </li>
      </ul>
      <p>
        Unknown or invalid parameters are ignored, so a bad link just opens
        the plain converter.
      </p>

      <AdSlot name="articleInline" minHeight={280} />

      <h2>Method 2: call the JavaScript API</h2>
      <p>
        On any page of the site, <code>window.PNG2SVG.convert</code> converts
        an image and resolves with the vector text. It accepts a File, a Blob,
        or an image URL, and it accepts the same presets and formats as the
        deep link. With no preset it uses pixel-perfect, regardless of the
        settings showing in the page.
      </p>
      <pre style={codeStyle}>
        <code>
          {`const result = await window.PNG2SVG.convert(
  "https://example.com/logo.png",
  { preset: "cricut", format: "dxf" }
);
// result = { format: "dxf", fileName: "logo.dxf", content: "..." }`}
        </code>
      </pre>
      <pre style={codeStyle}>
        <code>
          {`const file = document.querySelector('input[type="file"]').files[0];
const result = await window.PNG2SVG.convert(file);
// result = { format: "svg", fileName: "logo.svg", content: "<svg ..." }`}
        </code>
      </pre>
      <p>
        The promise resolves with <code>format</code>, <code>fileName</code>,
        and <code>content</code>, where content is the SVG, EPS, or DXF text.
        It rejects if the input is not a PNG, JPG, or WebP image under 25
        MB, if the conversion fails, or if it takes longer than two minutes.
        The version is available as <code>window.PNG2SVG.version</code>.
      </p>

      <h2>Check the result: score it against the source</h2>
      <p>
        Converting is only half the job. <code>window.PNG2SVG.compare</code>{" "}
        renders an SVG at the source image&apos;s size and scores it pixel
        by pixel, so an agent can verify a conversion before accepting it,
        or pick between presets by number instead of by guess.
      </p>
      <pre style={codeStyle}>
        <code>
          {`const result = await window.PNG2SVG.convert(file);
const check = await window.PNG2SVG.compare(result.content, file);
// check = { score: 0.98, exactMatch: 0.91, meanAbsError: 1.4,
//           width: 800, height: 600, tolerance: 24 }
if (check.score < 0.95) {
  // convert again with another preset and compare again
}`}
        </code>
      </pre>
      <p>
        The <code>score</code> is the share of pixels matching the source
        within 24 per channel, the same tolerance the converter uses to
        measure itself, so 1 means every pixel is within tolerance.{" "}
        <code>exactMatch</code> is the share of pixels identical in all four
        channels, and <code>meanAbsError</code> is the average absolute
        difference per channel, from 0 for identical to 255. The image can
        be a File, a Blob, or a URL, and the comparison renders at the
        source size with the long edge capped at 2000 pixels. It is a
        pixel-similarity measure, nothing more: a simplified cut file will
        score lower than a pixel-perfect trace by design, and that can
        still be the right output for the job.
      </p>

      <h2>Method 3: use the converter in the browser</h2>
      <p>
        Open <Link href="/">png2svg.io</Link>, drop a PNG anywhere on the
        page or use the file picker, and the conversion starts on its own.
        Pick a preset, drag the compare slider to check the result against
        the original, then download SVG, EPS, or DXF. Several images queue
        up at once, and Download all gives a ZIP with every format. This is
        the fallback when the image URL cannot be fetched, or when a human
        is driving.
      </p>

      <h2>Presets and formats</h2>
      <ul>
        <li>
          <strong>pixel-perfect</strong>: the default. Exact pixel edges plus
          a correction layer, so the SVG matches the image at its original
          size.
        </li>
        <li>
          <strong>smaller-file</strong>: simplified polygon paths. Much
          lighter, no longer pixel-exact.
        </li>
        <li>
          <strong>cricut</strong>: a cut file with a few flat colors, smooth
          curves, and no background, one layer per color.
        </li>
        <li>
          <strong>black-white</strong>: a single-color silhouette for
          stencils, vinyl, and laser cutting.
        </li>
      </ul>
      <p>
        Every conversion exports all three formats: <strong>SVG</strong> for
        the web and design apps, <strong>EPS</strong> for print workflows, and{" "}
        <strong>DXF</strong> for laser cutters, CNC machines, and CAD
        software. DXF coordinates use the traced size, so a 4000 pixel source
        gives a 1000 unit wide DXF, and detail past 1000 pixels adds nothing.
      </p>

      <h2>Limits to know about</h2>
      <ul>
        <li>Images up to 25 MB. Larger files are refused before decoding.</li>
        <li>
          Images are traced at 1000 pixels on the long edge. A larger source
          gives the same vector as a 1000 pixel copy.
        </li>
        <li>
          The <code>image</code> link parameter needs a URL the browser can
          fetch. Hosts that block cross-origin requests will fail, so
          download the image first in that case.
        </li>
        <li>
          There is no server API, no key, and no rate limit to ask about.
          Everything runs on the device doing the converting.
        </li>
        <li>
          Files never leave the device. Nothing is uploaded, stored, or
          logged on a server.
        </li>
      </ul>

      <h2>Questions agents ask</h2>
      {faqs.map((faq) => (
        <div key={faq.question}>
          <h3>{faq.question}</h3>
          <p>{faq.answer}</p>
        </div>
      ))}
    </ArticleLayout>
  );
}
