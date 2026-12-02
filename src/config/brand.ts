/**
 * ============================================================================
 *  LOGO — single place to replace the brand logo
 * ============================================================================
 *  Until a final logo exists, `src` is `null` and the <Logo> component renders
 *  a typographic "5THGROUP" wordmark placeholder.
 *
 *  To use the real logo:
 *    1. Put the file in /public/brand/ (SVG preferred), e.g. /public/brand/logo.svg
 *    2. Set `src` to "/brand/logo.svg" and update `width` / `height` to its
 *       intrinsic size (used for aspect ratio, prevents layout shift).
 *    3. Optionally add `srcOnDark` for a light version used on the green footer.
 * ============================================================================
 */
export const brandLogo = {
  src: null as string | null,
  srcOnDark: null as string | null,
  width: 160,
  height: 32,
  alt: "5THGROUP",
};
