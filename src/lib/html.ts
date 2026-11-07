/**
 * Small string helpers for HTML written by hand (the post bodies, src/lib/posts.ts). No
 * `server-only`: plain functions, safe anywhere.
 */

const ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

/** Text or an attribute value made safe inside HTML (every attribute here is double-quoted). */
export const escapeHtml = (s: string): string => s.replace(/[&<>"]/g, (ch) => ESCAPES[ch]);

/** Markdoc-style tags the admin writes into a body (`{% gallery %}`, `{% /gallery %}`). */
const MARKDOC_TAG = /\{%[^%]*%\}/g;

/** A body without its `{% … %}` tags (each becomes a space), for word counts and summaries. */
export const stripMarkdocTags = (s: string): string => s.replace(MARKDOC_TAG, " ");
