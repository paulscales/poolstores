/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ALL_SERVICES_LIST, COMPANY_INFO, PageKey } from './data/companyData';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { PortfolioPage } from './pages/PortfolioPage';
import { QuotePage } from './pages/QuotePage';
import { ServicesPage } from './pages/ServicesPage';

const PAGE_TITLES: Record<PageKey, string> = {
  home: `${COMPANY_INFO.name} — Swimming Pool Contractor in Kampala`,
  services: `Services — ${COMPANY_INFO.name}`,
  portfolio: `Portfolio — ${COMPANY_INFO.name}`,
  about: `About Us — ${COMPANY_INFO.name}`,
  quote: `Request Quote — ${COMPANY_INFO.name}`,
};

function parseHashToPage(hash: string): PageKey {
  const clean = hash.replace(/^#\/?/, '').toLowerCase();
  if (
    clean === 'home' ||
    clean === 'services' ||
    clean === 'portfolio' ||
    clean === 'about' ||
    clean === 'quote'
  ) {
    return clean;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>(() => {
    if (typeof window !== 'undefined') {
      return parseHashToPage(window.location.hash);
    }
    return 'home';
  });

  const [preselectedService, setPreselectedService] = useState<string>(
    ALL_SERVICES_LIST[0]
  );

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashToPage(window.location.hash);
      setCurrentPage(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((page: PageKey) => {
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const targetHash = `#${page}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectServiceForQuote = useCallback(
    (serviceName: string) => {
      setPreselectedService(serviceName);
      navigate('quote');
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectServiceForQuote={handleSelectServiceForQuote}
          />
        )}
        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={navigate}
            onSelectServiceForQuote={handleSelectServiceForQuote}
          />
        )}
        {currentPage === 'portfolio' && (
          <PortfolioPage
            onNavigate={navigate}
            onSelectServiceForQuote={handleSelectServiceForQuote}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'quote' && (
          <QuotePage
            preselectedService={preselectedService}
            onNavigate={navigate}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onSelectServiceForQuote={handleSelectServiceForQuote}
      />
    </div>
  );
}
