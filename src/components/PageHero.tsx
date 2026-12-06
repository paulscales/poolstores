import React, { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { COMPANY_INFO, PageKey } from '../data/companyData';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  primaryCtaLabel?: string;
  primaryCtaPage?: PageKey;
  secondaryCtaLabel?: string;
  secondaryCtaPage?: PageKey;
  showPhoneAction?: boolean;
  onNavigate?: (page: PageKey) => void;
  compact?: boolean;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  imagePosition = 'object-center',
  primaryCtaLabel,
  primaryCtaPage,
  secondaryCtaLabel,
  secondaryCtaPage,
  showPhoneAction = false,
  onNavigate,
  compact = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      className={`relative overflow-hidden bg-[#0F2460] text-white ${
        compact ? 'pt-28 pb-16 sm:pt-32 sm:pb-20' : 'pt-32 pb-20 sm:pt-40 sm:pb-28'
      }`}
    >
      {/* Full-bleed Background Photography */}
      {!imgFailed ? (
        <img
          src={image}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover ${imagePosition}`}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#0F2460] via-[#1A348A] to-[#1B75A5]"
        />
      )}

      {/* Balanced Royal Cobalt Gradient Overlay matching the brand logo */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, rgba(15, 36, 96, 0.93) 0%, rgba(26, 52, 138, 0.78) 52%, rgba(15, 36, 96, 0.56) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F2460]/88 to-transparent"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold tracking-wide text-[#4DA6D9] mb-3">
            {eyebrow}
          </p>

          <h1
            className="font-display font-bold tracking-tight text-white leading-[1.08]"
            style={{ fontSize: 'var(--text-display)' }}
          >
            {title}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-100 leading-relaxed max-w-2xl">
            {subtitle}
          </p>

          {(primaryCtaLabel || secondaryCtaLabel || showPhoneAction) && (
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {primaryCtaLabel && primaryCtaPage && onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate(primaryCtaPage)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#0F172A] font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              {secondaryCtaLabel && secondaryCtaPage && onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate(secondaryCtaPage)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-white/12 hover:bg-white/20 border border-white/25 text-white font-medium text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DA6D9]"
                >
                  {secondaryCtaLabel}
                </button>
              )}

              {showPhoneAction && (
                <a
                  href={`tel:${COMPANY_INFO.phoneTel}`}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-white/12 hover:bg-white/20 border border-white/25 text-white font-medium text-sm sm:text-base whitespace-nowrap shrink-0 tabular-nums transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4DA6D9]"
                >
                  <Phone className="w-4 h-4 text-[#4DA6D9]" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
