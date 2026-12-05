"use client";

import { useLayoutEffect, useState } from "react";
import { applySettings, prePaintScript, readSettings } from "@/lib/accessibility";

/** Set once this document has hydrated; never set on the server (effects don't run there). */
let documentHydrated = false;

/**
 * Pre-paint setup for <html>: the `js` class (scroll reveal) and the visitor's
 * saved accessibility settings (src/lib/accessibility.ts).
 *
 * - Server render + hydration: emits the inline script, which runs while the
 *   HTML is parsed — before first paint, so there is no flash of default styles.
 * - Client-side remount of the root layout (switching /he ↔ /en changes the
 *   root `[locale]` param): React resets <html>'s attributes and would create a
 *   new, never-executed <script> (React warns about it). Instead nothing is
 *   rendered and the same setup is re-applied in a layout effect, which runs
 *   after the DOM update and before the browser paints.
 */
export function PrePaintScript() {
  const [emitScript] = useState(() => !documentHydrated);

  useLayoutEffect(() => {
    documentHydrated = true;
    document.documentElement.classList.add("js");
    applySettings(readSettings());
  }, []);

  return emitScript ? <script dangerouslySetInnerHTML={{ __html: prePaintScript }} /> : null;
}
