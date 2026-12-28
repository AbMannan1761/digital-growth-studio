import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { PageMeta } from '../data/types';

export function usePageMeta(meta: PageMeta) {
  const { lang } = useLanguage();

  useEffect(() => {
    document.title = meta.title[lang];

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', meta.description[lang]);
    }
  }, [lang, meta]);
}
