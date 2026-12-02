/**
 * Visitor-controlled accessibility settings.
 *
 * Settings are stored in localStorage and applied as data-attributes on <html>.
 * CSS in src/styles/accessibility.css reacts to them. With no attributes set,
 * the approved design is completely unchanged.
 *
 * The same logic runs twice:
 *  - `prePaintScript` (inline in <head>) applies saved settings before first paint;
 *  - `applySettings` is used by the panel when the visitor changes something.
 */

export const A11Y_STORAGE_KEY = "5thgroup-a11y";

export const TEXT_STEPS = [-1, 0, 1, 2, 3] as const; // 87.5% · 100% · 112.5% · 125% · 137.5%
export type TextStep = (typeof TEXT_STEPS)[number];

export type A11ySettings = {
  text: TextStep;
  contrast: boolean;
  links: boolean;
  font: boolean;
  motion: boolean;
};

export type A11yToggle = Exclude<keyof A11ySettings, "text">;

export const DEFAULT_A11Y: A11ySettings = {
  text: 0,
  contrast: false,
  links: false,
  font: false,
  motion: false,
};

/** data-attribute name and "on" value for each toggle. */
export const A11Y_ATTRS: Record<A11yToggle, [string, string]> = {
  contrast: ["data-a11y-contrast", "high"],
  links: ["data-a11y-links", "underline"],
  font: ["data-a11y-font", "readable"],
  motion: ["data-a11y-motion", "reduce"],
};

export const textScalePercent = (step: TextStep) => 100 + step * 12.5;

export function readSettings(): A11ySettings {
  try {
    const saved = JSON.parse(localStorage.getItem(A11Y_STORAGE_KEY) ?? "null");
    if (!saved || typeof saved !== "object") return DEFAULT_A11Y;
    const text = TEXT_STEPS.includes(saved.text) ? (saved.text as TextStep) : 0;
    return {
      text,
      contrast: saved.contrast === true,
      links: saved.links === true,
      font: saved.font === true,
      motion: saved.motion === true,
    };
  } catch {
    return DEFAULT_A11Y;
  }
}

export function applySettings(settings: A11ySettings) {
  const root = document.documentElement;
  if (settings.text === 0) root.removeAttribute("data-a11y-text");
  else root.setAttribute("data-a11y-text", String(settings.text));

  for (const key of Object.keys(A11Y_ATTRS) as A11yToggle[]) {
    const [attr, value] = A11Y_ATTRS[key];
    if (settings[key]) root.setAttribute(attr, value);
    else root.removeAttribute(attr);
  }
}

export function saveSettings(settings: A11ySettings) {
  try {
    const isDefault = (Object.keys(DEFAULT_A11Y) as (keyof A11ySettings)[]).every(
      (key) => settings[key] === DEFAULT_A11Y[key],
    );
    if (isDefault) localStorage.removeItem(A11Y_STORAGE_KEY);
    else localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Storage unavailable (private mode) — settings still apply for this page view.
  }
}

/**
 * Inline <head> script: marks JS as available (for scroll reveal) and applies saved
 * accessibility settings before first paint, so there is no flash of the default style.
 */
export const prePaintScript = `(function(){var r=document.documentElement;r.classList.add('js');try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(
  A11Y_STORAGE_KEY,
)})||'null');if(!s)return;if([-1,1,2,3].indexOf(s.text)>-1)r.setAttribute('data-a11y-text',String(s.text));var a=${JSON.stringify(
  A11Y_ATTRS,
)};for(var k in a){if(s[k]===true)r.setAttribute(a[k][0],a[k][1]);}}catch(e){}})();`;
