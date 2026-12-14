import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import { en } from './locales/en';
import { zh, type Dictionary } from './locales/zh';

export type Language = 'zh' | 'en';

export const DICTIONARIES: Record<Language, Dictionary> = { zh, en };
export const DEFAULT_LANGUAGE: Language = 'zh';

type I18nValue = {
  lang: Language;
  t: Dictionary;
  setLang: (lang: Language) => void;
};

const I18nContext = createContext<I18nValue | null>(null);

/**
 * Provides the current UI language. Chinese is the default.
 * TODO(M2): persist the chosen language in settings.json.
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>(DEFAULT_LANGUAGE);
  const value = useMemo(() => ({ lang, t: DICTIONARIES[lang], setLang }), [lang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>');
  return ctx;
}
