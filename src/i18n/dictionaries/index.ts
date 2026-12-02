import type { Locale } from "../config";
import { en } from "./en";
import { he, type Dictionary } from "./he";

const dictionaries: Record<Locale, Dictionary> = { he, en };

export type { Dictionary };

/** Interface strings for a locale. Plain import — both are small and static. */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
