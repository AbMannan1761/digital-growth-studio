import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../../config/brand';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT } from '../../data/content';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { lang, t } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />

      {/* Floating WhatsApp Quick Button */}
      <a
        href={getWhatsAppUrl(lang)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t(COMMON_TEXT.whatsappCta)}
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-emerald-950/50 transition-transform duration-200 hover:scale-105 hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
};
