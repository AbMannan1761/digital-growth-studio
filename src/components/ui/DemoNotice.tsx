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
      className={`flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 px-4 py-3.5 text-amber-950 sm:px-5 ${className}`}
    >
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
      <div className="text-sm leading-relaxed">
        <span className="font-bold text-amber-900">{title}: </span>
        <span className="text-amber-900/90">{description}</span>
      </div>
    </div>
  );
};
