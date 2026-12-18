/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useRef, useState } from 'react';
import vi from './vi';
import { detectLanguage, saveLanguagePreference } from './languagePreference.js';
const loaders = { en: () => import('./en.js'), ja: () => import('./ja.js'), zh: () => import('./zh.js') };
const translations = { vi };
const pending = {};

function loadLanguage(lang) {
  if (translations[lang]) return Promise.resolve(translations[lang]);
  if (!loaders[lang]) return Promise.reject(new Error('Unsupported language'));
  return pending[lang] ||= loaders[lang]().then(module => {
    translations[lang] = module.default;
    return module.default;
  }).catch(error => { delete pending[lang]; throw error; });
}

let initialLanguage = 'vi';

// Resolve the first dictionary before mounting, without rendering a fallback flash.
export async function initializeLanguage() {
  const detected = detectLanguage();
  try {
    await loadLanguage(detected);
    initialLanguage = detected;
  } catch { initialLanguage = 'vi'; }
  document.documentElement.lang = initialLanguage;
}

const LanguageContext = createContext(null);

/**
 * LanguageProvider — wraps the app and provides language state.
 * lang: 'vi' | 'en' | 'ja' | 'zh'
 * t: translation object for the current language
 * setLang: switches between languages
 */
export function LanguageProvider({ children }) {
  const [lang, commitLang] = useState(initialLanguage);
  const [isLanguageLoading, setIsLanguageLoading] = useState(false);
  const [languageError, setLanguageError] = useState(false);
  const request = useRef(0);

  const setLang = async (next) => {
    const current = ++request.current;
    setLanguageError(false);
    setIsLanguageLoading(true);
    try {
      await loadLanguage(next);
      if (current === request.current) {
        commitLang(next);
        document.documentElement.lang = next;
        saveLanguagePreference(next);
      }
    } catch {
      if (current === request.current) setLanguageError(true);
    } finally {
      if (current === request.current) setIsLanguageLoading(false);
    }
  };

  // Keep toggleLang for compatibility if used elsewhere, but ideally we use setLang
  const toggleLang = () => {
    setLang(lang === 'vi' ? 'en' : 'vi');
  };

  const value = {
    lang,
    setLang,
    toggleLang,
    t: translations[lang],
    isLanguageLoading,
    languageError,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
      <span className="sr-only" role="status">{isLanguageLoading ? 'Loading language…' : ''}</span>
      {languageError && <div className="language-load-error" role="alert">{lang === 'vi' ? 'Không thể tải ngôn ngữ. Vui lòng chọn lại.' : 'Could not load language. Please select it again.'}</div>}
    </LanguageContext.Provider>
  );
}

/**
 * useLanguage — consume language context anywhere in the tree.
 * Usage:  const { t, lang, setLang } = useLanguage();
 */
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}
