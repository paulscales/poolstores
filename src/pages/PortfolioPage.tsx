import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import {
  PageKey,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
  PROJECT_IMAGES,
} from '../data/companyData';
import { PageHero } from '../components/PageHero';
import { ProjectImage } from '../components/ProjectImage';
import { Reveal } from '../components/Reveal';

interface PortfolioPageProps {
  onNavigate: (page: PageKey) => void;
  onSelectServiceForQuote: (serviceName: string) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onNavigate,
  onSelectServiceForQuote,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>('All Projects');
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(
    null
  );

  const filteredItems =
    activeCategory === 'All Projects'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const activeLightboxItem: PortfolioItem | null =
    selectedItemIndex !== null && filteredItems[selectedItemIndex]
      ? filteredItems[selectedItemIndex]
      : null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedItemIndex === null) return;
      if (e.key === 'Escape') {
        setSelectedItemIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedItemIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedItemIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItemIndex, filteredItems.length]);

  const handleCategoryChange = (category: PortfolioCategory) => {
    setSelectedItemIndex(null);
    setActiveCategory(category);
  };

  return (
    <div>
      {/* Portfolio Hero */}
      <PageHero
        eyebrow="Project Portfolio"
        title="Completed Builds, Architectural Layouts &amp; Craft Details"
        subtitle="Browse real swimming pool installations, dual-level architectural concepts, cascade water features, and precision mosaic and stone tiling."
        image={PROJECT_IMAGES.dualLevelDesign}
        imageAlt="Architectural overhead view of a two-level custom swimming pool with lush landscaping"
        imagePosition="object-center"
        primaryCtaLabel="Request a Quote"
        primaryCtaPage="quote"
        secondaryCtaLabel="Explore Services"
        secondaryCtaPage="services"
        onNavigate={onNavigate}
        compact
      />

      {/* Category Filter Tabs (#FFFFFF) */}
      <section className="bg-white border-b border-[#E2E8F0] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F2460] text-white'
                      : 'bg-[#F4F7FB] text-[#475569] hover:text-[#0F2460] border border-[#E2E8F0]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p className="text-xs font-medium text-[#64748B] tabular-nums">
            Showing {filteredItems.length} of {PORTFOLIO_ITEMS.length} entries · Click any card to inspect
          </p>
        </div>
      </section>

      {/* Portfolio Grid (#F4F7FB) */}
      <section className="bg-[#F4F7FB] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article className="group h-full rounded-2xl bg-white border border-[#E2E8F0] p-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedItemIndex(idx)}
                      aria-label={`Inspect ${item.title}`}
                      className="relative block w-full text-left rounded-xl overflow-hidden mb-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B75A5]"
                    >
                      <ProjectImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="aspect-[4/3] rounded-xl"
                        imageClassName={`${item.imagePosition || 'object-center'} transition-transform duration-300 group-hover:scale-[1.03]`}
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F2460]/88 text-white text-xs font-medium backdrop-blur-sm">
                        <Maximize2 className="w-3.5 h-3.5 text-[#4DA6D9]" />
                        <span>Inspect</span>
                      </span>
                    </button>

                    <div className="px-1">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#64748B] mb-2">
                        <span className="text-[#1B75A5] font-semibold">
                          {item.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.location}</span>
                      </div>

                      <h2 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight">
                        {item.title}
                      </h2>

                      <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-1 mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedItemIndex(idx)}
                      className="text-sm font-semibold text-[#0F2460] hover:text-[#1B75A5] transition-colors cursor-pointer"
                    >
                      Inspect details
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSelectServiceForQuote(item.recommendedService)
                      }
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F172A] px-3 py-1.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] transition-colors cursor-pointer"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxItem && selectedItemIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F2460]/85 backdrop-blur-sm"
          onClick={() => setSelectedItemIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl bg-white border border-[#E2E8F0] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Viewport */}
            <div className="lg:col-span-7 bg-[#0F2460] relative flex items-center justify-center min-h-[260px] sm:min-h-[380px]">
              <ProjectImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.imageAlt}
                className="w-full h-full max-h-[60vh] lg:max-h-[85vh]"
                imageClassName={
                  activeLightboxItem.imagePosition || 'object-center'
                }
              />

              {filteredItems.length > 1 && (
                <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex items-center justify-between pointer-events-none">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() =>
                      setSelectedItemIndex(
                        (selectedItemIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    className="pointer-events-auto w-10 h-10 rounded-lg bg-[#0F2460]/85 hover:bg-[#0F2460] text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() =>
                      setSelectedItemIndex(
                        (selectedItemIndex + 1) % filteredItems.length
                      )
                    }
                    className="pointer-events-auto w-10 h-10 rounded-lg bg-[#0F2460]/85 hover:bg-[#0F2460] text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Project Inspection Panel */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
                    <span className="text-[#1B75A5] font-semibold">
                      {activeLightboxItem.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeLightboxItem.location}</span>
                  </div>
                  <button
                    type="button"
                    aria-label="Close modal"
                    onClick={() => setSelectedItemIndex(null)}
                    className="w-9 h-9 rounded-lg bg-[#F4F7FB] hover:bg-[#E2E8F0] text-[#0F172A] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <h3
                  id="lightbox-title"
                  className="font-display text-2xl font-bold text-[#0F172A] tracking-tight leading-snug"
                >
                  {activeLightboxItem.title}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                  {activeLightboxItem.summary}
                </p>

                <dl className="mt-6 pt-5 border-t border-[#E2E8F0] space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-[#64748B] mb-1">
                      Scope of Work
                    </dt>
                    <dd className="text-[#0F172A] font-medium">
                      {activeLightboxItem.scope}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#64748B] mb-1">
                      Materials &amp; Systems
                    </dt>
                    <dd className="text-[#475569]">
                      {activeLightboxItem.materials}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const service = activeLightboxItem.recommendedService;
                    setSelectedItemIndex(null);
                    onSelectServiceForQuote(service);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#0F172A] font-semibold text-sm transition-colors cursor-pointer"
                >
                  <span>Request Similar Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedItemIndex(null)}
                  className="px-4 py-3 rounded-lg border border-[#E2E8F0] bg-[#F4F7FB] hover:bg-[#E2E8F0]/60 text-[#0F172A] text-sm font-medium transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
