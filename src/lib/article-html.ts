import sanitizeHtml from "sanitize-html";

/** Shared by server rendering and client navigation, including previously stored articles. */
export function sanitizeArticleHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      ...sanitizeHtml.defaults.allowedTags,
      "img",
      "video",
      "source",
      "details",
      "summary",
    ],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "width", "height", "loading", "decoding"],
      video: [
        "src",
        "poster",
        "controls",
        "playsinline",
        "preload",
        "width",
        "height",
        "aria-label",
        "style",
      ],
      source: ["src", "type"],
      details: ["open"],
      th: ["colspan", "rowspan", "scope"],
      td: ["colspan", "rowspan"],
      "*": ["class"],
    },
    allowedClasses: {
      "*": [],
      figure: ["pin", "pin-pair", "film", "brush-detail", "brush-wide"],
      aside: ["short", "ask"],
      ol: ["timeline"],
    },
    allowedStyles: {
      video: {
        display: [/^block$/],
        width: [/^100%$/],
        "max-width": [/^\d+(?:px|rem)$/],
        "aspect-ratio": [/^\d+\s*\/\s*\d+$/],
        margin: [/^0 auto$/],
        background: [/^#000$/],
        "object-fit": [/^contain$/],
      },
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: {
      img: ["http", "https"],
      video: ["http", "https"],
      source: ["http", "https"],
    },
    allowedSchemesAppliedToAttributes: ["href", "src", "poster"],
    allowProtocolRelative: false,
    transformTags: {
      a: (tagName, attributes) => ({
        tagName,
        attribs:
          attributes["target"] === "_blank"
            ? { ...attributes, rel: "noopener noreferrer" }
            : attributes,
      }),
    },
  });
}
