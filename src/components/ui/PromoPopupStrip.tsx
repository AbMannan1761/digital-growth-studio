import React, { useEffect, useState } from 'react';
import { Megaphone, MessageCircle, PhoneCall, Sparkles, Video } from 'lucide-react';
import { BRAND_CONFIG, getWhatsAppUrl } from '../../config/brand';
import { useLanguage } from '../../context/LanguageContext';

const PROMO_SLIDES = [
  {
    icon: Video,
    badge: { bn: 'ভিডিও ও প্রচারণামূলক অ্যাড', en: 'Video & Promo Ads' },
    text: {
      bn: 'আপনার প্রতিষ্ঠানের জন্য যেকোনো আকর্ষণীয় ভিডিও ও প্রচারণামূলক অ্যাড বানাতে আজই যোগাযোগ করুন!',
      en: 'Want eye-catching promotional videos & ads for your business? Contact ABM Infotech today!',
    },
  },
  {
    icon: Megaphone,
    badge: { bn: 'পূর্ণাঙ্গ ডিজিটাল সলিউশন', en: 'All Digital Services' },
    text: {
      bn: 'ওয়েবসাইট তৈরি, YouTube চ্যানেল সেটআপ, Facebook পেজ সেটআপসহ সকল ধরনের ডিজিটাল সার্ভিস এক জায়গায়!',
      en: 'Website development, YouTube & Facebook page setup, and complete digital services under one roof!',
    },
  },
  {
    icon: Sparkles,
    badge: { bn: 'সরাসরি কথা বলুন', en: 'Direct Consultation' },
    text: {
      bn: `আপনার ব্যবসার প্রচারণা শুরু করতে সরাসরি যোগাযোগ করুন: ${BRAND_CONFIG.contact.contactPerson.bn} (${BRAND_CONFIG.contact.phoneDisplay.bn})`,
      en: `Speak directly to launch your digital growth: ${BRAND_CONFIG.contact.contactPerson.en} (${BRAND_CONFIG.contact.phoneDisplay.en})`,
    },
  },
];

/**
 * Attention-grabbing top strip that smoothly pops in, stays readable,
 * briefly hides, and pops back in with the next compelling offer.
 * Pauses automatically on hover so customers can click Call or WhatsApp easily.
 */
export const PromoPopupStrip: React.FC = () => {
  const { lang } = useLanguage();
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      setIsVisible(true);
      return;
    }

    let hideTimer: number | undefined;
    let nextTimer: number | undefined;

    // Show for 4.2s -> hide for 0.7s -> pop back in with next slide
    hideTimer = window.setTimeout(() => {
      setIsVisible(false);
      nextTimer = window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % PROMO_SLIDES.length);
        setIsVisible(true);
      }, 700);
    }, 4200);

    return () => {
      if (hideTimer) window.clearTimeout(hideTimer);
      if (nextTimer) window.clearTimeout(nextTimer);
    };
  }, [index, isPaused]);

  const current = PROMO_SLIDES[index];
  const IconComp = current.icon;

  return (
    <div
      className="mb-7 min-h-[76px] sm:min-h-[64px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        role="status"
        aria-live="polite"
        className={`transition-all duration-500 ease-out ${
          isVisible
            ? 'translate-y-0 scale-100 opacity-100'
            : '-translate-y-2 scale-95 opacity-0 pointer-events-none'
        }`}
      >
        <div className="lighting-border !rounded-2xl !p-[2.5px]">
          <div className="flex flex-col items-start justify-between gap-3 rounded-[calc(1rem-2.5px)] bg-gradient-to-r from-white via-emerald-50/60 to-violet-50/70 px-4 py-3 sm:flex-row sm:items-center sm:px-5">
            <div className="flex items-start gap-3 sm:items-center">
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 via-violet-500 to-emerald-500 text-white shadow-md">
                <span className="animate-ping-soft absolute inset-0 rounded-xl bg-fuchsia-400/50" />
                <IconComp className="relative h-4.5 w-4.5" aria-hidden="true" />
              </span>

              <div className="text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                    {current.badge[lang]}
                  </span>
                  <span className="text-xs font-bold text-violet-700">
                    {BRAND_CONFIG.contact.contactPerson[lang]}
                  </span>
                </div>
                <p className="mt-1 text-sm font-bold text-slate-900 sm:text-[15px] leading-snug">
                  {current.text[lang]}
                </p>
              </div>
            </div>

            {/* Direct Call & WhatsApp Actions */}
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <a
                href={`tel:${BRAND_CONFIG.contact.phoneRaw}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-transform hover:scale-105"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.phoneDisplay[lang]}</span>
              </a>
              <a
                href={getWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-transform hover:scale-105 hover:bg-emerald-700"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
