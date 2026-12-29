import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, getWhatsAppUrl } from '../../config/brand';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT } from '../../data/content';
import { Button } from './Button';
import { Reveal } from './Reveal';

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
    <section aria-label={heading} className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal variant="pop">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50 via-white to-sky-50 px-6 py-12 shadow-xl shadow-slate-900/5 sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-amber-200/35 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-teal-200/40 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-white px-4 py-1 text-xs font-bold text-emerald-700 shadow-xs sm:text-sm">
              {BRAND_CONFIG.name[lang]}
            </span>
            <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl leading-snug">
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{desc}</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Button to="/contact" size="lg" className="w-full sm:w-auto">
                {t(COMMON_TEXT.freeConsultation)}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={getWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                {t(COMMON_TEXT.whatsappCta)}
              </Button>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
};
