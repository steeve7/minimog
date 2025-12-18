export type LanguageCode = "en" | "fr" | "es" | "de" | "pt" | "ar";

export interface Language {
  code: LanguageCode;
  name: string;
}

export const languages: Language[] = [
  { code: "en", name: "English" },
  { code: "fr", name: "French" },
  { code: "es", name: "Spanish" },
  { code: "de", name: "German" },
  { code: "pt", name: "Portuguese" },
  { code: "ar", name: "Arabic" },
];
