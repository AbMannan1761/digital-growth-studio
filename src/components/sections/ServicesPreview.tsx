import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { COMMON_TEXT, SERVICES } from '../../data/content';
import { Button } from '../ui/Button';
import { SectionHeader } from '../ui/SectionHeader';
import { ServiceIcon } from '../ui/ServiceIcon';

export const ServicesPreview: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="services" className="py-18 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={lang === 'bn' ? 'আমাদের সেবাসমূহ' : 'Our Services'}
          title={
            lang === 'bn'
              ? 'ব্যবসার ডিজিটাল প্রয়োজনে ৯টি সমন্বিত সেবা'
              : '9 Integrated Digital Services Under One Roof'
          }
          subtitle={
            lang === 'bn'
              ? 'আলাদা আলাদা এজেন্সি বা ফ্রিল্যান্সার সামলানোর ঝামেলা ছাড়াই বিজ্ঞাপন, ডিজাইন, ব্র্যান্ডিং, ওয়েবসাইট ও কৌশল এক জায়গায় পান।'
              : 'Skip juggling multiple vendors—get paid ads, creative design, branding, websites, SEO, and strategy aligned in one place.'
          }
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/25 bg-gradient-to-br from-blue-600/20 to-violet-600/20 text-sky-300">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">{t(service.title)}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {t(service.shortDesc)}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800/80">
                <Link
                  to={`/services#${service.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300"
                >
                  {t(COMMON_TEXT.learnMore)}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <Button to="/services" variant="outline" size="md">
            {t(COMMON_TEXT.allServices)}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button to="/contact" size="md">
            {t(COMMON_TEXT.freeConsultation)}
          </Button>
        </div>
      </div>
    </section>
  );
};
