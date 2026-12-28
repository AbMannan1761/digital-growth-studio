import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { FaqItem } from '../../data/types';

interface AccordionProps {
  items: FaqItem[];
  defaultOpenId?: string;
}

export const Accordion: React.FC<AccordionProps> = ({ items, defaultOpenId }) => {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3.5">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-btn-${item.id}`;

        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition-colors duration-200 ${
              isOpen
                ? 'border-blue-500/45 bg-[#11182c]/95'
                : 'border-slate-800/90 bg-[#0b1120]/80 hover:border-slate-700'
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6 sm:py-5 cursor-pointer"
              >
                <div className="space-y-1">
                  <span className="inline-block text-xs font-medium text-sky-400">
                    {t(item.category)}
                  </span>
                  <span className="block text-base font-semibold text-white sm:text-lg leading-snug">
                    {t(item.question)}
                  </span>
                </div>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-300 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 border-blue-500/50 text-sky-300' : ''
                  }`}
                >
                  <ChevronDown className="h-5 w-5" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 pb-5 sm:px-6 sm:pb-6"
            >
              <p className="border-t border-slate-800/80 pt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {t(item.answer)}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
