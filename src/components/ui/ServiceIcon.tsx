import React from 'react';
import {
  BarChart3,
  Globe,
  LayoutGrid,
  Megaphone,
  Palette,
  Search,
  Share2,
  Sparkles,
  Video,
} from 'lucide-react';
import type { ServiceItem } from '../../data/types';

interface ServiceIconProps {
  name: ServiceItem['icon'];
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({ name, className = 'h-6 w-6' }) => {
  switch (name) {
    case 'megaphone':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'layout':
      return <LayoutGrid className={className} aria-hidden="true" />;
    case 'share':
      return <Share2 className={className} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    case 'video':
      return <Video className={className} aria-hidden="true" />;
    case 'barChart':
      return <BarChart3 className={className} aria-hidden="true" />;
  }
};
