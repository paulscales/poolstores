import React from 'react';
import { ArrowRight, Check, MapPin, Phone, Clock, Instagram } from 'lucide-react';
import {
  COMPANY_INFO,
  PageKey,
  PORTFOLIO_ITEMS,
  PROCESS_STEPS,
  PROJECT_IMAGES,
  SERVICE_GROUPS,
} from '../data/companyData';
import { PageHero } from '../components/PageHero';
import { ProjectImage } from '../components/ProjectImage';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (page: PageKey) => void;
  onSelectServiceForQuote: (serviceName: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectServiceForQuote,
}) => {
  const featuredWork = PORTFOLIO_ITEMS.slice(0, 3);

  return (
    <div>
      {/* Full-bleed Hero Section */}
      <PageHero
        eyebrow={`${COMPANY_INFO.motto} · ${COMPANY_INFO.address}`}
        title="Custom Swimming Pools Built for Lasting Water Clarity"
        subtitle="POOL STORES CO. LTD designs, builds, remodels, and maintains residential and commercial swimming pools, water features, spas, and civil waterproofing systems across Kampala."
        image={PROJECT_IMAGES.completedLapPool}
        imageAlt="Completed residential in-ground lap pool with lane tiles and stone deck in Kampala"
        imagePosition="object-center"
        primaryCtaLabel="Request a Quote"
        primaryCtaPage="quote"
        secondaryCtaLabel="Explore 21 Services"
        secondaryCtaPage="services"
        showPhoneAction
        onNavigate={onNavigate}
      />

      {/* Section 1: Four Disciplines Under One Roof (#FFFFFF) */}
      <section className="bg-white py-20 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#1B75A5] mb-2">
                  Core Capabilities
                </p>
                <h2
                  className="font-display font-bold text-[#0F172A] tracking-tight leading-tight"
                  style={{ fontSize: 'var(--text-h1)' }}
                >
                  Four Specialized Disciplines Under One Contractor
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F2460] hover:text-[#1B75A5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View all 21 services</span>
                <ArrowRight className="w-4 h-4 text-[#1B75A5]" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICE_GROUPS.map((group, idx) => (
              <Reveal key={group.number} delay={idx * 0.06}>
                <div className="group h-full rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="font-display text-sm font-bold text-[#1B75A5] tabular-nums">
                        {group.number}
                      </span>
                      <span className="text-xs font-medium text-[#64748B] tabular-nums">
                        {group.services.length} services
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
                      {group.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                      {group.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-5 border-t border-[#E2E8F0]">
                      {group.services.map((srv) => (
                        <li
                          key={srv.id}
                          className="flex items-start gap-2 text-sm text-[#475569]"
                        >
                          <Check className="w-4 h-4 text-[#1B75A5] shrink-0 mt-0.5" />
                          <span>{srv.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectServiceForQuote(group.services[0].name)}
                      className="text-sm font-semibold text-[#0F2460] hover:text-[#1B75A5] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Quote this discipline</span>
                      <ArrowRight className="w-4 h-4 text-[#1B75A5]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('services')}
                      className="text-xs font-medium text-[#64748B] hover:text-[#0F172A] transition-colors cursor-pointer"
                    >
                      Inspect details
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Featured Work (#F4F7FB) */}
      <section className="bg-[#F4F7FB] py-20 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#1B75A5] mb-2">
                  Featured Work
                </p>
                <h2
                  className="font-display font-bold text-[#0F172A] tracking-tight leading-tight"
                  style={{ fontSize: 'var(--text-h1)' }}
                >
                  Recent Pools, Water Features &amp; Architectural Designs
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-[#E2E8F0] text-sm font-semibold text-[#0F2460] hover:border-[#1B75A5] hover:text-[#1B75A5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open full portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredWork.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.07}>
                <article className="group h-full rounded-2xl bg-white border border-[#E2E8F0] p-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
                  <div>
                    <ProjectImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="rounded-xl aspect-[4/3] mb-5"
                      imageClassName={`${item.imagePosition || 'object-center'} transition-transform duration-300 group-hover:scale-[1.03]`}
                    />

                    <div className="px-1">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#64748B] mb-2">
                        <span className="text-[#1B75A5] font-semibold">
                          {item.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.location}</span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#0F172A] tracking-tight leading-snug">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-1 mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onNavigate('portfolio')}
                      className="text-sm font-semibold text-[#0F2460] hover:text-[#1B75A5] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>View in portfolio</span>
                      <ArrowRight className="w-4 h-4 text-[#1B75A5]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectServiceForQuote(item.recommendedService)}
                      className="text-xs font-semibold text-[#64748B] hover:text-[#0F172A] transition-colors cursor-pointer"
                    >
                      Quote similar
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: How We Deliver (#FFFFFF) */}
      <section className="bg-white py-20 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#1B75A5] mb-2">
                Civil &amp; Pool Workflow
              </p>
              <h2
                className="font-display font-bold text-[#0F172A] tracking-tight leading-tight"
                style={{ fontSize: 'var(--text-h1)' }}
              >
                From Kampala Site Inspection to Crystal-Clear Handover
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.step} delay={idx * 0.06}>
                <div className="h-full rounded-2xl bg-[#F4F7FB] border border-[#E2E8F0] p-6 flex flex-col">
                  <span className="font-display text-2xl font-bold text-[#1A348A] tabular-nums mb-4">
                    {step.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0F172A] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Direct Contact & WhatsApp Quote CTA (#F4F7FB) */}
      <section className="bg-[#F4F7FB] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-sm font-semibold text-[#1B75A5]">
                  Ready to Build or Repair?
                </p>
                <h2
                  className="font-display font-bold text-[#0F172A] tracking-tight leading-tight"
                  style={{ fontSize: 'var(--text-h1)' }}
                >
                  Send Your Site Location &amp; Pool Requirements via WhatsApp
                </h2>
                <p className="text-base text-[#475569] leading-relaxed max-w-2xl">
                  Tell us whether you are planning a new in-ground or fibreglass pool, upgrading an existing terrace, fixing cracks or tiles, or sourcing waterproofing materials and equipment.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('quote')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#0F172A] font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={`tel:${COMPANY_INFO.phoneTel}`}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-[#F4F7FB] hover:bg-[#E2E8F0]/60 border border-[#E2E8F0] text-[#0F2460] font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 tabular-nums transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#1B75A5]" />
                    <span>Call {COMPANY_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl bg-[#F4F7FB] border border-[#E2E8F0] p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#1B75A5] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A]">
                      {COMPANY_INFO.address}
                    </p>
                    <p className="text-sm text-[#64748B]">
                      {COMPANY_INFO.serviceArea}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-[#E2E8F0]">
                  <Clock className="w-5 h-5 text-[#1B75A5] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A]">
                      {COMPANY_INFO.hoursSummary}
                    </p>
                    <p className="text-sm text-[#64748B]">
                      {COMPANY_INFO.hoursDetail}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-[#E2E8F0]">
                  <Instagram className="w-5 h-5 text-[#1B75A5] shrink-0 mt-0.5" />
                  <div>
                    <a
                      href={COMPANY_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#0F2460] hover:text-[#1B75A5] transition-colors"
                    >
                      {COMPANY_INFO.instagramHandle}
                    </a>
                    <p className="text-sm text-[#64748B]">
                      Recent site progress &amp; water tests on Instagram
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
