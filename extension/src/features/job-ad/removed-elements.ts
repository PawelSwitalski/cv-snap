/** Elements a snapshot never keeps: active content, embedded pages and page-wide overrides. */
export const REMOVED_ELEMENTS = [
  "script",
  "noscript",
  "iframe",
  "frame",
  "frameset",
  "object",
  "embed",
  "applet",
  "base",
  "portal",
  "meta[http-equiv]",
].join(",");
