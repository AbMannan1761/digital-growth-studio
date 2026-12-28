import React from 'react';
import { Info } from 'lucide-react';

interface DemoNoticeProps {
  title: string;
  description: string;
  className?: string;
}

export const DemoNotice: React.FC<DemoNoticeProps> = ({ title, description, className = '' }) => {
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/10 px-4 py-3.5 text-amber-100 sm:px-5 ${className}`}
    >
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
      <div className="text-sm leading-relaxed">
        <span className="font-semibold text-amber-200">{title}: </span>
        <span className="text-amber-100/90">{description}</span>
      </div>
    </div>
  );
};
