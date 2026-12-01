import type { Locale } from "@/config/site";
import { enDictionary, type Dictionary } from "./en";
import { esDictionary } from "./es";

export function getDictionary(locale: Locale): Dictionary {
  return locale === "es" ? esDictionary : enDictionary;
}
