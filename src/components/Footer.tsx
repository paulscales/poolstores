import React from 'react';
import { Clock, Instagram, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, PageKey } from '../data/companyData';

interface FooterProps {
  onNavigate: (page: PageKey) => void;
  onSelectServiceForQuote: (serviceName: string) => void;
}

const FOOTER_LINKS: { key: PageKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'services', label: 'Services' },
  { key: 'portfolio', label: 'Portfolio' },
  { key: 'about', label: 'About Us' },
  { key: 'quote', label: 'Request Quote' },
];

const FEATURED_CAPABILITIES = [
  'Custom swimming pool design',
  'In-ground pool installation',
  'Fibreglass swimming pool construction',
  'Swimming pool crack repair',
  'Waterproofing materials',
];

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectServiceForQuote,
}) => {
  return (
    <footer className="bg-[#0F2460] text-slate-200 border-t border-white/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Official Logo + Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-label={`${COMPANY_INFO.name} Home`}
                className="w-20 h-20 rounded-xl bg-white p-1.5 shrink-0 shadow-sm hover:scale-[1.02] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DA6D9]"
              >
                <img
                  src={COMPANY_INFO.logoUrl}
                  alt={`${COMPANY_INFO.name} — ${COMPANY_INFO.motto}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </button>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="font-display text-lg font-bold tracking-tight text-white hover:text-[#FACC15] transition-colors cursor-pointer text-left"
                >
                  {COMPANY_INFO.name}
                </button>
                <p className="text-xs font-medium text-[#4DA6D9] mt-0.5">
                  &ldquo;{COMPANY_INFO.motto}&rdquo;
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-200 leading-relaxed max-w-sm">
              Full-service swimming pool contractor, water feature builder, and civil waterproofing specialist based along Entebbe Road, Kampala.
            </p>
            <div className="pt-1">
              <a
                href={COMPANY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/16 border border-white/18 text-sm font-medium text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#4DA6D9]" />
                <span>{COMPANY_INFO.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-300" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white tracking-wide">
              Navigation
            </h2>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.key}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.key)}
                    className="text-sm text-slate-200 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Services */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white tracking-wide">
              Core Services
            </h2>
            <ul className="space-y-2.5">
              {FEATURED_CAPABILITIES.map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForQuote(service)}
                    className="text-sm text-slate-200 hover:text-[#FACC15] transition-colors text-left cursor-pointer"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact, Location & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white tracking-wide">
              Contact &amp; Hours
            </h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#4DA6D9] shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">{COMPANY_INFO.address}</p>
                  <p className="text-slate-300 text-xs mt-0.5">
                    {COMPANY_INFO.serviceArea}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#4DA6D9] shrink-0 mt-0.5" />
                <a
                  href={`tel:${COMPANY_INFO.phoneTel}`}
                  className="text-white font-medium tabular-nums hover:text-[#FACC15] transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#4DA6D9] shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">
                    {COMPANY_INFO.hoursSummary}
                  </p>
                  <p className="text-slate-300 text-xs mt-0.5">
                    {COMPANY_INFO.hoursDetail}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-300">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>
            {COMPANY_INFO.category} · {COMPANY_INFO.address}
          </p>
        </div>
      </div>
    </footer>
  );
};
