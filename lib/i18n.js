import { UI, CATS, MONTHS } from "@/data/dictionary";

export const LOCALES = ["dv", "en"];
export const DIR = { dv: "rtl", en: "ltr" };

export const isLocale = (l) => LOCALES.includes(l);
export const ui = (lang) => UI[lang];
export const catKeys = () => Object.keys(CATS);
export const catLabel = (key, lang) => CATS[key]?.[lang] ?? key;

// Dates are shown in Maldives time (UTC+5) so they match your readers' day,
// whatever time zone the server runs in.
export function formatDate(iso, lang) {
  const d = new Date(new Date(iso).getTime() + 5 * 3600e3);
  return `${d.getUTCDate()} ${MONTHS[lang][d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function today(lang) {
  return formatDate(new Date().toISOString(), lang);
}
