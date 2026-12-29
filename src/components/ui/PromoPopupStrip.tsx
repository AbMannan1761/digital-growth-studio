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
    badge: { bn: 'সরাসরি পরামর্শ ও সার্ভিস', en: 'Direct Consultation' },
    text: {
      bn: 'ব্যবসার ব্র্যান্ডিং, বিজ্ঞাপন ও ডিজিটাল গ্রোথ শুরু করতে সরাসরি কল বা WhatsApp করুন!',
      en: 'Call or WhatsApp directly to launch your branding, paid ads, and digital growth!',
    },
  },
];

/**
 * Clean, borderless attention-grabbing top strip that pops in, holds,
 * briefly hides, and pops back in with the next compelling offer.
 * Phone & WhatsApp sit right beside the enlarged contact person name.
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
      className="mb-7 min-h-[78px] sm:min-h-[68px]"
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
        <div className="flex items-start gap-3.5 py-2 sm:items-center">
          <span className="relative mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 via-violet-500 to-emerald-500 text-white shadow-md sm:mt-0">
            <span className="animate-ping-soft absolute inset-0 rounded-xl bg-fuchsia-400/50" />
            <IconComp className="relative h-5 w-5" aria-hidden="true" />
          </span>

          <div className="text-left">
            {/* Top row: Badge + Phone/WhatsApp right beside enlarged Name */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="inline-flex items-center rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-3 py-0.5 text-xs font-bold tracking-wider text-white shadow-2xs">
                {current.badge[lang]}
              </span>

              <span className="text-base font-extrabold tracking-[0.04em] text-violet-800 sm:text-lg">
                {BRAND_CONFIG.contact.contactPerson[lang]}
              </span>

              <a
                href={`tel:${BRAND_CONFIG.contact.phoneRaw}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3.5 py-1 text-xs font-bold tracking-[0.06em] text-white shadow-sm transition-transform hover:scale-105 sm:text-sm"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.phoneDisplay[lang]}</span>
              </a>

              <a
                href={getWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold tracking-wider text-white shadow-sm transition-transform hover:scale-105 hover:bg-emerald-700"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Bottom row: Promo text with crisp letter spacing */}
            <p className="mt-1.5 text-sm font-bold tracking-[0.035em] text-slate-900 sm:text-base leading-relaxed">
              {current.text[lang]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
