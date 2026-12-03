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
  // Official logo (transparent PNG, 1756×424). width/height = desktop display
  // size with the file's aspect ratio; mobile size is set in Logo.module.css.
  src: "/brand/5thgroup-logo.png" as string | null,
  srcOnDark: null as string | null,
  width: 141,
  height: 34,
  alt: "5THGROUP",
};
