import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ALL_SERVICES_LIST,
  PageKey,
  PROJECT_IMAGES,
  SERVICE_GROUPS,
} from '../data/companyData';
import { PageHero } from '../components/PageHero';
import { ProjectImage } from '../components/ProjectImage';
import { Reveal } from '../components/Reveal';

interface ServicesPageProps {
  onNavigate: (page: PageKey) => void;
  onSelectServiceForQuote: (serviceName: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onSelectServiceForQuote,
}) => {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? SERVICE_GROUPS
      : SERVICE_GROUPS.filter((g) => g.number === selectedGroup);

  return (
    <div>
      {/* Services Hero */}
      <PageHero
        eyebrow={`${ALL_SERVICES_LIST.length} Specialized Capabilities`}
        title="Pool Construction, Structural Repairs &amp; Wellness Systems"
        subtitle="Explore our complete service catalog—from custom in-ground and fibreglass pool builds to crack injection, tiling, equipment supply, and waterproofing materials."
        image={PROJECT_IMAGES.cascadeWaterFeature}
        imageAlt="Crystal clear water cascade pouring into a mosaic-tiled swimming pool"
        imagePosition="object-center"
        primaryCtaLabel="Request a Quote"
        primaryCtaPage="quote"
        secondaryCtaLabel="See Completed Work"
        secondaryCtaPage="portfolio"
        onNavigate={onNavigate}
        compact
      />

      {/* Interactive Discipline Filter Bar (#FFFFFF) */}
      <section className="bg-white border-b border-[#E2E8F0] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedGroup('all')}
              className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedGroup === 'all'
                  ? 'bg-[#0F2460] text-white'
                  : 'bg-[#F4F7FB] text-[#475569] hover:text-[#0F2460] border border-[#E2E8F0]'
              }`}
            >
              All Services ({ALL_SERVICES_LIST.length})
            </button>
            {SERVICE_GROUPS.map((group) => (
              <button
                key={group.number}
                type="button"
                onClick={() => setSelectedGroup(group.number)}
                className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedGroup === group.number
                    ? 'bg-[#1B75A5] text-white'
                    : 'bg-[#F4F7FB] text-[#475569] hover:text-[#0F2460] border border-[#E2E8F0]'
                }`}
              >
                {group.number}. {group.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating Service Group Sections */}
      {visibleGroups.map((group, groupIndex) => {
        const isEven = groupIndex % 2 === 0;
        return (
          <section
            key={group.number}
            className={`py-16 sm:py-20 border-b border-[#E2E8F0] ${
              isEven ? 'bg-[#F4F7FB]' : 'bg-white'
            }`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Group Intro Split */}
              <Reveal>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
                  <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E8F0] p-7 sm:p-9 flex flex-col justify-between">
                    <div>
                      <p className="font-display text-sm font-bold text-[#1B75A5] tabular-nums mb-2">
                        Discipline {group.number}
                      </p>
                      <h2
                        className="font-display font-bold text-[#0F172A] tracking-tight leading-tight"
                        style={{ fontSize: 'var(--text-h1)' }}
                      >
                        {group.title}
                      </h2>
                      <p className="mt-4 text-base text-[#475569] leading-relaxed max-w-2xl">
                        {group.description}
                      </p>
                    </div>
                    <div className="mt-6 pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs font-medium text-[#64748B] tabular-nums">
                        {group.services.length} services in this group
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onSelectServiceForQuote(group.services[0].name)
                        }
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#0F172A] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                      >
                        <span>Request quote</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E2E8F0] p-3">
                    <ProjectImage
                      src={group.image}
                      alt={group.imageAlt}
                      className="rounded-xl h-full min-h-[240px]"
                    />
                  </div>
                </div>
              </Reveal>

              {/* Individual Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.services.map((service, idx) => (
                  <Reveal key={service.id} delay={idx * 0.04}>
                    <article
                      className={`h-full rounded-2xl border border-[#E2E8F0] p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
                        isEven ? 'bg-white' : 'bg-[#F4F7FB]'
                      }`}
                    >
                      <div>
                        <ProjectImage
                          src={service.image}
                          alt={service.imageAlt}
                          className="rounded-xl aspect-[16/10] mb-4"
                          imageClassName={
                            service.imagePosition || 'object-center'
                          }
                        />

                        <p className="text-xs font-semibold text-[#1B75A5] mb-1.5">
                          {service.category}
                        </p>

                        <h3 className="font-display text-lg font-bold text-[#0F172A] tracking-tight">
                          {service.name}
                        </h3>

                        <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                          {service.summary}
                        </p>

                        <ul className="mt-4 pt-4 border-t border-[#E2E8F0] space-y-1.5">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-[#475569]"
                            >
                              <Check className="w-3.5 h-3.5 text-[#1B75A5] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#E2E8F0]">
                        <button
                          type="button"
                          onClick={() => onSelectServiceForQuote(service.name)}
                          className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#0F172A] text-sm font-semibold transition-colors cursor-pointer"
                        >
                          <span>Quote: {service.name}</span>
                          <ArrowRight className="w-4 h-4 shrink-0 ml-2" />
                        </button>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};
