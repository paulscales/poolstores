import React from 'react';
import {
  ArrowRight,
  Clock,
  Instagram,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  ABOUT_VALUES,
  COMPANY_INFO,
  PageKey,
  PROJECT_IMAGES,
} from '../data/companyData';
import { PageHero } from '../components/PageHero';
import { ProjectImage } from '../components/ProjectImage';
import { Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (page: PageKey) => void;
}

const COVERAGE_AREAS = [
  'Entebbe Road Corridor',
  'Kampala Central & Kololo',
  'Muyenga & Buziga',
  'Bugolobi & Naguru',
  'Kira, Najjera & Ntinda',
  'Wakiso & Entebbe',
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* About Hero */}
      <PageHero
        eyebrow={`About ${COMPANY_INFO.name} · "${COMPANY_INFO.motto}"`}
        title="Civil Pool Engineering Rooted on Entebbe Road"
        subtitle="We combine reinforced concrete construction, waterproofing chemistry, hydraulic filtration, and clean architectural finishes to build pools that hold water and value."
        image={PROJECT_IMAGES.completedLapPool}
        imageAlt="Residential construction site and finished stone-decked swimming pool in Kampala"
        imagePosition="object-top"
        primaryCtaLabel="Request a Quote"
        primaryCtaPage="quote"
        secondaryCtaLabel="View Portfolio"
        secondaryCtaPage="portfolio"
        onNavigate={onNavigate}
        compact
      />

      {/* Company Overview & Visual Split (#FFFFFF) */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#1B75A5] mb-2">
                  Who We Are
                </p>
                <h2
                  className="font-display font-bold text-[#0F172A] tracking-tight leading-tight"
                  style={{ fontSize: 'var(--text-h1)' }}
                >
                  A Dedicated Swimming Pool &amp; Civil Finishing Team in Kampala
                </h2>
                <div className="mt-5 space-y-4 text-base text-[#475569] leading-relaxed">
                  <p>
                    {COMPANY_INFO.name} operates from Entebbe Road, Kampala, serving private homeowners, apartment developments, hotels, schools, and leisure centres across Kampala and nearby areas.
                  </p>
                  <p>
                    A swimming pool is both a hydraulic machine and a permanent civil structure. When shell reinforcement, pipe pressure testing, or waterproofing membranes are cut short, owners face costly leaks and lifted tiles years later. We execute every structural, mechanical, and decorative layer in-house—and supply the equipment, mosaic tiles, and waterproofing materials to back it up.
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <p className="font-display text-2xl font-bold text-[#0F2460] tabular-nums">
                    21
                  </p>
                  <p className="text-xs text-[#64748B] mt-1">
                    Pool, wellness &amp; civil services
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#0F2460]">
                    In-House
                  </p>
                  <p className="text-xs text-[#64748B] mt-1">
                    Design, build, tiling &amp; repairs
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#0F2460]">
                    Kampala
                  </p>
                  <p className="text-xs text-[#64748B] mt-1">
                    Entebbe Road &amp; surrounding districts
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal
              delay={0.08}
              className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="rounded-2xl bg-[#F4F7FB] border border-[#E2E8F0] p-3 flex flex-col">
                <ProjectImage
                  src={PROJECT_IMAGES.cascadeWaterFeature}
                  alt="Water cascade feature and glass mosaic wall"
                  className="rounded-xl flex-1 min-h-[220px]"
                />
                <p className="mt-3 px-1 text-xs font-medium text-[#475569]">
                  Water features, fountains &amp; mosaic waterline finishing
                </p>
              </div>
              <div className="rounded-2xl bg-[#F4F7FB] border border-[#E2E8F0] p-3 flex flex-col">
                <ProjectImage
                  src={PROJECT_IMAGES.dualLevelDesign}
                  alt="Architectural split-level pool and garden landscaping"
                  className="rounded-xl flex-1 min-h-[220px]"
                />
                <p className="mt-3 px-1 text-xs font-medium text-[#475569]">
                  Custom pool design, spas, saunas &amp; poolside landscaping
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Operating Principles (#F4F7FB) */}
      <section className="bg-[#F4F7FB] py-16 sm:py-24 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-sm font-semibold text-[#1B75A5] mb-2">
                Engineering Standards
              </p>
              <h2
                className="font-display font-bold text-[#0F172A] tracking-tight leading-tight"
                style={{ fontSize: 'var(--text-h1)' }}
              >
                How We Approach Every Site
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ABOUT_VALUES.map((val, idx) => (
              <Reveal key={val.number} delay={idx * 0.06}>
                <div className="h-full rounded-2xl bg-white border border-[#E2E8F0] p-7">
                  <span className="font-display text-2xl font-bold text-[#1A348A] tabular-nums block mb-4">
                    {val.number}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0F172A] mb-3">
                    {val.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Location, Hours, Brand Logo & Service Area (#FFFFFF) */}
      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 rounded-2xl bg-[#F4F7FB] border border-[#E2E8F0] p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#1B75A5] mb-2">
                    Service Territory
                  </p>
                  <h2
                    className="font-display font-bold text-[#0F172A] tracking-tight"
                    style={{ fontSize: 'var(--text-h2)' }}
                  >
                    Serving Kampala &amp; Nearby Areas
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                    Our civil crews, maintenance technicians, and material deliveries cover residential estates and commercial properties across Greater Kampala.
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {COVERAGE_AREAS.map((area) => (
                      <div
                        key={area}
                        className="flex items-center gap-2.5 rounded-xl bg-white border border-[#E2E8F0] px-4 py-3 text-sm font-medium text-[#0F172A]"
                      >
                        <ShieldCheck className="w-4 h-4 text-[#1B75A5] shrink-0" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('quote')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#0F172A] font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <span>Book a Site Assessment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={`tel:${COMPANY_INFO.phoneTel}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-[#E2E8F0] hover:border-[#1B75A5] text-[#0F2460] font-semibold text-sm tabular-nums transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#1B75A5]" />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#0F2460] text-white p-7 sm:p-9 flex flex-col justify-between">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-xl bg-white p-1.5 shrink-0 shadow-sm">
                      <img
                        src={COMPANY_INFO.logoUrl}
                        alt={`${COMPANY_INFO.name} — ${COMPANY_INFO.motto}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#4DA6D9] mb-1">
                        Official Contractor Identity
                      </p>
                      <h3 className="font-display text-xl font-bold text-white">
                        {COMPANY_INFO.name}
                      </h3>
                      <p className="text-xs text-slate-300 mt-1">
                        {COMPANY_INFO.category} · &ldquo;{COMPANY_INFO.motto}&rdquo;
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-4 text-sm pt-4 border-t border-white/12">
                    <li className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#4DA6D9] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-white">
                          {COMPANY_INFO.address}
                        </p>
                        <p className="text-slate-300 text-xs mt-0.5">
                          {COMPANY_INFO.serviceArea}
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-[#4DA6D9] shrink-0 mt-0.5" />
                      <div>
                        <a
                          href={`tel:${COMPANY_INFO.phoneTel}`}
                          className="font-semibold text-white tabular-nums hover:text-[#FACC15] transition-colors"
                        >
                          {COMPANY_INFO.phoneDisplay}
                        </a>
                        <p className="text-slate-300 text-xs mt-0.5">
                          Direct calls &amp; WhatsApp project inquiries
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-[#4DA6D9] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-white">
                          {COMPANY_INFO.hoursSummary}
                        </p>
                        <p className="text-slate-300 text-xs mt-0.5">
                          {COMPANY_INFO.hoursDetail}
                        </p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Instagram className="w-5 h-5 text-[#4DA6D9] shrink-0 mt-0.5" />
                      <div>
                        <a
                          href={COMPANY_INFO.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-white hover:text-[#FACC15] transition-colors"
                        >
                          {COMPANY_INFO.instagramHandle}
                        </a>
                        <p className="text-slate-300 text-xs mt-0.5">
                          Follow recent Kampala builds on Instagram
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
