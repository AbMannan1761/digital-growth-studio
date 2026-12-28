import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, getWhatsAppUrl } from '../../config/brand';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT } from '../../data/content';
import { Button } from './Button';

interface CTABannerProps {
  title?: string;
  subtitle?: string;
}

export const CTABanner: React.FC<CTABannerProps> = ({ title, subtitle }) => {
  const { lang, t } = useLanguage();

  const heading =
    title ??
    (lang === 'bn'
      ? 'আপনার ব্যবসার ডিজিটাল পরিকল্পনা নিয়ে কথা বলতে প্রস্তুত?'
      : 'Ready to Discuss Your Business Digital Plan?');
  const desc =
    subtitle ??
    (lang === 'bn'
      ? 'কোনো বাধ্যবাধকতা ছাড়াই একটি ফ্রি কনসালটেশন নিন। আপনার ব্যবসার লক্ষ্য ও বাজেট অনুযায়ী বাস্তবসম্মত দিকনির্দেশনা পাবেন।'
      : 'Book a no-obligation free consultation. We will discuss your goals, channels, and a realistic roadmap tailored to your budget.');

  return (
    <section aria-label={heading} className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-br from-[#0f1a36] via-[#131838] to-[#1a1338] px-6 py-12 shadow-2xl sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold text-sky-300 sm:text-sm">
              {BRAND_CONFIG.name[lang]}
            </span>
            <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl lg:text-4xl leading-snug">
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">{desc}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Button to="/contact" size="lg" className="w-full sm:w-auto">
                {t(COMMON_TEXT.freeConsultation)}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={getWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {t(COMMON_TEXT.whatsappCta)}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
