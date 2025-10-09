import en from "./dictionaries/en.json";
import ar from "./dictionaries/ar.json";

export async function getDictionary(lang: string) {
  if (lang === "ar") return ar;
  return en;
}
