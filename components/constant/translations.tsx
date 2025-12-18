export interface Translate{
    topMessage: string;
    language: string
}

export type LanguageCode = "en" | "fr" | "es" | "de" | "pt" | "ar";


export const translations: Record<LanguageCode, Translate>= {
  en: {
    topMessage: "Open Doors To A World Of Fashion",
    language: "English",
  },
  fr: {
    topMessage: "Ouvrez les portes d’un monde de la mode",
    language: "Français",
  },
  es: {
    topMessage: "Abre las puertas a un mundo de la moda",
    language: "Español",
  },
  de: {
    topMessage: "Öffnen Sie die Türen zu einer Welt der Mode",
    language: "Deutsch",
  },
  pt: {
    topMessage: "Abra portas para um mundo da moda",
    language: "Português",
  },
  ar: {
    topMessage: "افتح الأبواب لعالم من الموضة",
    language: "العربية",
  },
} as const;
