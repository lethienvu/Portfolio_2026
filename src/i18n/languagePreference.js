export const LANGUAGE_PREFERENCE_KEY = 'portfolio.language.v1';
const supported = new Set(['vi', 'en', 'ja', 'zh']);

export function normalizeLanguage(value) {
  if (typeof value !== 'string') return null;
  const primary = value.trim().toLowerCase().replaceAll('_', '-').split('-')[0];
  return supported.has(primary) ? primary : null;
}

export function detectLanguage(environment = globalThis) {
  try {
    const saved = normalizeLanguage(environment.localStorage?.getItem(LANGUAGE_PREFERENCE_KEY));
    if (saved) return saved;
  } catch { /* Storage may be disabled by browser policy. */ }
  const browser = environment.navigator;
  const candidates = [...(browser?.languages || []), browser?.language];
  return candidates.map(normalizeLanguage).find(Boolean) || 'vi';
}

export function saveLanguagePreference(lang, environment = globalThis) {
  if (!supported.has(lang)) return;
  try { environment.localStorage?.setItem(LANGUAGE_PREFERENCE_KEY, lang); }
  catch { /* A blocked preference must not prevent switching this session. */ }
}
