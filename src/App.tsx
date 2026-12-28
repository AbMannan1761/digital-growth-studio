import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { LanguageProvider } from './context/LanguageContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { EcommerceDemoPage } from './pages/demos/EcommerceDemoPage';
import { EducationDemoPage } from './pages/demos/EducationDemoPage';
import { PersonalBrandDemoPage } from './pages/demos/PersonalBrandDemoPage';
import { RestaurantDemoPage } from './pages/demos/RestaurantDemoPage';
import { SmbDemoPage } from './pages/demos/SmbDemoPage';
import { StartupDemoPage } from './pages/demos/StartupDemoPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PackagesPage } from './pages/PackagesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProcessPage } from './pages/ProcessPage';
import { ServicesPage } from './pages/ServicesPage';

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash]);

  return null;
};

export function App() {
  return (
    <LanguageProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Interactive Industry Demo Landing Pages */}
            <Route path="/demo/smb" element={<SmbDemoPage />} />
            <Route path="/demo/ecommerce" element={<EcommerceDemoPage />} />
            <Route path="/demo/restaurant" element={<RestaurantDemoPage />} />
            <Route path="/demo/education" element={<EducationDemoPage />} />
            <Route path="/demo/personal-brand" element={<PersonalBrandDemoPage />} />
            <Route path="/demo/startup" element={<StartupDemoPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
