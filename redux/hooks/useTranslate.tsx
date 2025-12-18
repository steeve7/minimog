"use client";

import { useAppSelector } from "@/redux/hooks";
import { translations, LanguageCode } from "@/components/constant/translations";

export function useTranslate() {
  const languageCode = useAppSelector((state) => state.language.code);
  return translations[(languageCode as LanguageCode) ?? "en"];
}
