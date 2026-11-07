/**
 * Widths the Next image optimizer serves (next.config.ts `images.deviceSizes`) and the quality
 * of post images. Shared so the hand-written post figures (src/lib/posts.ts) ask only for widths
 * the optimizer accepts. No `server-only`: next.config.ts imports it too.
 */
export const IMAGE_WIDTHS = [480, 768, 1080, 1440, 1920, 2560] as const;
export const IMAGE_QUALITY = 75;
