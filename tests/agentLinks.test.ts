import { describe, expect, it } from "vitest";
import {
  buildAgentLink,
  fileNameFromUrl,
  mimeTypeForLinkedImage,
  parseAgentParams,
} from "@/lib/agentLinks";

describe("parseAgentParams", () => {
  it("accepts a valid image URL, preset, and format", () => {
    expect(
      parseAgentParams("?image=https%3A%2F%2Fexample.com%2Flogo.png&preset=cricut&format=dxf"),
    ).toEqual({
      imageUrl: "https://example.com/logo.png",
      preset: "cricut",
      format: "dxf",
    });
  });

  it("accepts a query string without the leading question mark", () => {
    expect(parseAgentParams("image=https://example.com/a.jpg")).toEqual({
      imageUrl: "https://example.com/a.jpg",
    });
  });

  it("returns an empty object for an empty query", () => {
    expect(parseAgentParams("")).toEqual({});
  });

  it("drops a non-http(s) image URL", () => {
    expect(parseAgentParams("?image=ftp://example.com/logo.png")).toEqual({});
    expect(parseAgentParams("?image=javascript:alert(1)")).toEqual({});
  });

  it("drops a relative image URL", () => {
    expect(parseAgentParams("?image=/examples/logo.png")).toEqual({});
  });

  it("drops an unknown preset and format but keeps a valid image", () => {
    expect(
      parseAgentParams("?image=https://example.com/logo.png&preset=poster&format=pdf"),
    ).toEqual({ imageUrl: "https://example.com/logo.png" });
  });

  it("accepts each preset and format", () => {
    expect(parseAgentParams("?preset=pixel-perfect")).toEqual({ preset: "pixel-perfect" });
    expect(parseAgentParams("?preset=smaller-file")).toEqual({ preset: "smaller-file" });
    expect(parseAgentParams("?preset=black-white")).toEqual({ preset: "black-white" });
    expect(parseAgentParams("?format=svg")).toEqual({ format: "svg" });
    expect(parseAgentParams("?format=eps")).toEqual({ format: "eps" });
  });
});

describe("buildAgentLink", () => {
  it("builds a link with all three parameters", () => {
    expect(
      buildAgentLink("https://png2svg.io/", {
        imageUrl: "https://example.com/logo.png",
        preset: "cricut",
        format: "dxf",
      }),
    ).toBe(
      "https://png2svg.io/?image=https%3A%2F%2Fexample.com%2Flogo.png&preset=cricut&format=dxf",
    );
  });

  it("returns the base unchanged when there are no parameters", () => {
    expect(buildAgentLink("https://png2svg.io/", {})).toBe("https://png2svg.io/");
  });

  it("appends with an ampersand when the base already has a query", () => {
    expect(buildAgentLink("https://png2svg.io/?ref=agent", { format: "eps" })).toBe(
      "https://png2svg.io/?ref=agent&format=eps",
    );
  });
});

describe("fileNameFromUrl", () => {
  it("takes the file name from the URL path", () => {
    expect(fileNameFromUrl("https://example.com/assets/my-logo.PNG")).toBe("my-logo.PNG");
  });

  it("ignores a query string on the URL", () => {
    expect(fileNameFromUrl("https://example.com/logo.jpg?size=large")).toBe("logo.jpg");
  });

  it("falls back when the URL has no file name", () => {
    expect(fileNameFromUrl("https://example.com/")).toBe("linked-image.png");
    expect(fileNameFromUrl("https://example.com/image")).toBe("linked-image.png");
  });

  it("falls back for an unusable file name", () => {
    expect(fileNameFromUrl("https://example.com/logo.gif")).toBe("linked-image.png");
    expect(fileNameFromUrl("not a url")).toBe("linked-image.png");
  });
});

describe("mimeTypeForLinkedImage", () => {
  it("prefers the content type header", () => {
    expect(mimeTypeForLinkedImage("https://example.com/logo.png", "image/png")).toBe(
      "image/png",
    );
    expect(mimeTypeForLinkedImage("https://example.com/logo.png", "image/jpeg; charset=binary")).toBe(
      "image/jpeg",
    );
  });

  it("falls back to the URL extension when the header is missing or unusable", () => {
    expect(mimeTypeForLinkedImage("https://example.com/logo.webp", null)).toBe("image/webp");
    expect(mimeTypeForLinkedImage("https://example.com/logo.jpg", "application/octet-stream")).toBe(
      "image/jpeg",
    );
  });

  it("returns undefined when neither the header nor the extension helps", () => {
    expect(mimeTypeForLinkedImage("https://example.com/logo.gif", null)).toBeUndefined();
    expect(mimeTypeForLinkedImage("https://example.com/logo", "text/html")).toBeUndefined();
  });
});
