import React from 'react';
import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Rotating circular notice badge ("রাউন্ডের মতো নোটিফিকেশন/নোটিশ ঘুরপাক খাচ্ছে")
 * Clickable CTA that gently orbits and draws attention without blocking content.
 */
export const OrbitNoticeBadge: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { lang } = useLanguage();
  const ringText =
    lang === 'bn'
      ? '• ফ্রি কনসালটেশন চালু • ওয়েবসাইট ও ভিডিও অ্যাড • ABM Infotech '
      : '• FREE CONSULTATION OPEN • WEBSITES & VIDEO ADS • ABM INFOTECH ';

  return (
    <Link
      to="/contact"
      aria-label={lang === 'bn' ? 'ফ্রি কনসালটেশন নোটিশ — যোগাযোগ করুন' : 'Free Consultation Notice — Contact Us'}
      className={`group relative inline-flex h-28 w-28 items-center justify-center rounded-full bg-white/95 shadow-lg shadow-emerald-600/15 ring-2 ring-emerald-200/80 transition-transform duration-300 hover:scale-105 ${className}`}
    >
      {/* Slowly rotating circular text */}
      <svg
        viewBox="0 0 120 120"
        className="animate-spin-slow h-full w-full p-1"
        aria-hidden="true"
      >
        <defs>
          <path
            id="orbit-notice-circle"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="#047857"
          fontSize="8.4"
          fontWeight="700"
          letterSpacing="1.2"
        >
          <textPath href="#orbit-notice-circle" startOffset="0%">
            {ringText}
          </textPath>
        </text>
      </svg>

      {/* Center pulsing notice badge */}
      <span className="absolute flex h-12 w-12 flex-col items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/30 transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inset-0 rounded-full bg-emerald-400/50 animate-ping-soft" />
        <Sparkles className="relative h-4.5 w-4.5" aria-hidden="true" />
      </span>
    </Link>
  );
};
