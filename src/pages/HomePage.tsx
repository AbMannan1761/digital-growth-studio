import React from 'react';
import { AboutPreview } from '../components/sections/AboutPreview';
import { AudienceStrip } from '../components/sections/AudienceStrip';
import { FaqPreview } from '../components/sections/FaqPreview';
import { HeroSection } from '../components/sections/HeroSection';
import { PackagesPreview } from '../components/sections/PackagesPreview';
import { PortfolioPreview } from '../components/sections/PortfolioPreview';
import { ProcessSection } from '../components/sections/ProcessSection';
import { ReviewsSection } from '../components/sections/ReviewsSection';
import { ServicesPreview } from '../components/sections/ServicesPreview';
import { CTABanner } from '../components/ui/CTABanner';
import { PAGE_META } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export const HomePage: React.FC = () => {
  usePageMeta(PAGE_META.home);

  return (
    <>
      <HeroSection />
      <AudienceStrip />
      <ServicesPreview />
      <AboutPreview />
      <ProcessSection compact />
      <PortfolioPreview />
      <PackagesPreview />
      <ReviewsSection />
      <FaqPreview />
      <CTABanner />
    </>
  );
};
