import { zh } from "./zh";
import { en } from "./en";

export type { Messages } from "./zh";

const locales = { zh, en };

type Locale = keyof typeof locales;

function resolveLocale(): Locale {
  const raw = process.env.LOCALE ?? "zh";
  return raw in locales ? (raw as Locale) : "zh";
}

export const t = locales[resolveLocale()];
