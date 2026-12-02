import { notFound } from "next/navigation";

/**
 * Any unknown path under a valid locale (e.g. /he/xyz) renders the localized
 * not-found page (app/[locale]/not-found.tsx) inside the site layout.
 * Real routes always take precedence over this catch-all.
 */
export default function CatchAll() {
  notFound();
}
