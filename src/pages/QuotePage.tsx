import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import {
  ALL_SERVICES_LIST,
  COMPANY_INFO,
  PageKey,
  PROJECT_IMAGES,
} from '../data/companyData';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

interface QuotePageProps {
  preselectedService: string;
  onNavigate: (page: PageKey) => void;
}

interface FormErrors {
  name?: string;
  location?: string;
  service?: string;
}

export const QuotePage: React.FC<QuotePageProps> = ({
  preselectedService,
  onNavigate,
}) => {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [service, setService] = useState(
    preselectedService || ALL_SERVICES_LIST[0]
  );
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const whatsappLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (preselectedService && ALL_SERVICES_LIST.includes(preselectedService)) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const formattedMessage = useMemo(() => {
    const cleanName = name.trim() || '[Your Name]';
    const cleanLocation = location.trim() || '[Location / Area]';
    const cleanService = service || ALL_SERVICES_LIST[0];
    const cleanNotes = notes.trim();

    const lines = [
      `Hello ${COMPANY_INFO.name},`,
      '',
      `I would like to request a quote for: *${cleanService}*`,
      '',
      `*Name:* ${cleanName}`,
      `*Location / Area:* ${cleanLocation}`,
    ];

    if (cleanNotes) {
      lines.push(`*Project Notes:* ${cleanNotes}`);
    } else {
      lines.push(
        '*Project Notes:* Please advise on site inspection and estimate.'
      );
    }

    lines.push('', 'Sent via the POOL STORES CO. LTD website.');
    return lines.join('\n');
  }, [name, location, service, notes]);

  const whatsappUrl = useMemo(() => {
    return `https://wa.me/${COMPANY_INFO.whatsappDigits}?text=${encodeURIComponent(
      formattedMessage
    )}`;
  }, [formattedMessage]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!location.trim()) {
      nextErrors.location =
        'Please enter your site location or area in Kampala.';
    }
    if (!service.trim()) {
      nextErrors.service = 'Please select a desired service.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitted(true);
    if (whatsappLinkRef.current) {
      whatsappLinkRef.current.click();
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const el = document.createElement('textarea');
      el.value = formattedMessage;
      el.setAttribute('readonly', '');
      el.style.position = 'absolute';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      } finally {
        document.body.removeChild(el);
      }
    }
  };

  return (
    <div>
      {/* Quote Hero */}
      <PageHero
        eyebrow={`Request a Quote · ${COMPANY_INFO.phoneDisplay}`}
        title="Fast Project Estimates &amp; Site Visits via WhatsApp"
        subtitle="Share your name, site location, and required pool or civil service. We organize your inquiry into a structured WhatsApp message ready for our Entebbe Road team."
        image={PROJECT_IMAGES.cascadeWaterFeature}
        imageAlt="Mosaic-tiled swimming pool with crystal clear water cascade"
        imagePosition="object-top"
        secondaryCtaLabel="Browse Services"
        secondaryCtaPage="services"
        showPhoneAction
        onNavigate={onNavigate}
        compact
      />

      {/* Main Quote Form + Live WhatsApp Preview (#F4F7FB) */}
      <section className="bg-[#F4F7FB] py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Clean 4-Field Form */}
            <Reveal className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-9">
                <div className="mb-7">
                  <p className="text-sm font-semibold text-[#1B75A5] mb-1.5">
                    Project Details
                  </p>
                  <h2
                    className="font-display font-bold text-[#0F172A] tracking-tight"
                    style={{ fontSize: 'var(--text-h2)' }}
                  >
                    Tell Us What You Need Built or Repaired
                  </h2>
                  <p className="mt-2 text-sm text-[#475569]">
                    Complete the four fields below and send directly to our WhatsApp line (
                    <span className="tabular-nums font-medium text-[#0F172A]">
                      {COMPANY_INFO.phoneDisplay}
                    </span>
                    ).
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Field 1: Your Name */}
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="e.g. Samuel Kato"
                      className={`w-full px-4 py-3 rounded-lg border bg-white text-[#0F172A] placeholder:text-[#64748B]/70 text-sm sm:text-base transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B75A5] ${
                        errors.name ? 'border-red-500' : 'border-[#E2E8F0]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Field 2: Location / Area */}
                  <div>
                    <label
                      htmlFor="quote-location"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      Location / Area
                    </label>
                    <input
                      id="quote-location"
                      type="text"
                      value={location}
                      onChange={(e) => {
                        setLocation(e.target.value);
                        if (errors.location) {
                          setErrors((prev) => ({
                            ...prev,
                            location: undefined,
                          }));
                        }
                      }}
                      placeholder="e.g. Entebbe Road, Kololo, Muyenga, Kira"
                      className={`w-full px-4 py-3 rounded-lg border bg-white text-[#0F172A] placeholder:text-[#64748B]/70 text-sm sm:text-base transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B75A5] ${
                        errors.location ? 'border-red-500' : 'border-[#E2E8F0]'
                      }`}
                    />
                    {errors.location && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.location}
                      </p>
                    )}
                  </div>

                  {/* Field 3: Desired Service */}
                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      Desired Service
                    </label>
                    <select
                      id="quote-service"
                      value={service}
                      onChange={(e) => {
                        setService(e.target.value);
                        if (errors.service) {
                          setErrors((prev) => ({
                            ...prev,
                            service: undefined,
                          }));
                        }
                      }}
                      className={`w-full px-4 py-3 rounded-lg border bg-white text-[#0F172A] text-sm sm:text-base transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B75A5] ${
                        errors.service ? 'border-red-500' : 'border-[#E2E8F0]'
                      }`}
                    >
                      {ALL_SERVICES_LIST.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  {/* Field 4: Notes */}
                  <div>
                    <label
                      htmlFor="quote-notes"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      Notes
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Optional: estimated pool dimensions (e.g. 8m x 4m), whether it is a new build or repair, or preferred timeline."
                      className="w-full px-4 py-3 rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] placeholder:text-[#64748B]/70 text-sm sm:text-base transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B75A5] resize-y"
                    />
                  </div>

                  <a
                    ref={whatsappLinkRef}
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sr-only"
                    aria-hidden="true"
                    tabIndex={-1}
                  >
                    Open WhatsApp
                  </a>

                  {submitted && (
                    <div
                      role="status"
                      className="rounded-xl bg-[#F4F7FB] border border-[#1B75A5]/40 p-4 text-sm text-[#0F172A]"
                    >
                      <p className="font-semibold text-[#0F2460]">
                        Quote message prepared for WhatsApp.
                      </p>
                      <p className="text-xs text-[#475569] mt-1">
                        If WhatsApp did not open automatically in a new tab, use the{' '}
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#1B75A5] underline"
                        >
                          Open WhatsApp Chat
                        </a>{' '}
                        link or click Copy Message.
                      </p>
                    </div>
                  )}

                  {/* Submit & Secondary Actions */}
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#FACC15] hover:bg-[#EAB308] text-[#0F172A] font-semibold text-sm sm:text-base whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B75A5]"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-lg bg-[#F4F7FB] hover:bg-[#E2E8F0]/70 border border-[#E2E8F0] text-[#0F2460] font-semibold text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#1B75A5]" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#475569]" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`tel:${COMPANY_INFO.phoneTel}`}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-lg bg-white hover:bg-[#F4F7FB] border border-[#E2E8F0] text-[#0F2460] font-semibold text-sm whitespace-nowrap shrink-0 tabular-nums transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#1B75A5]" />
                      <span>Call {COMPANY_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </form>
              </div>
            </Reveal>

            {/* Right Column: Live Formatted WhatsApp Message Preview + Direct Info */}
            <Reveal delay={0.08} className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <MessageSquare className="w-5 h-5 text-[#1B75A5]" />
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      Live WhatsApp Preview
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-[#64748B] tabular-nums">
                    To: {COMPANY_INFO.phoneDisplay}
                  </span>
                </div>

                {/* Inner Preview Frame */}
                <div className="rounded-xl bg-[#0F2460] text-slate-100 p-5 border border-[#1A348A]">
                  <div className="pb-3 mb-3 border-b border-white/15 flex items-center justify-between text-xs text-slate-200">
                    <span className="font-semibold text-white">
                      {COMPANY_INFO.name}
                    </span>
                    <span className="tabular-nums">
                      {COMPANY_INFO.phoneDisplay}
                    </span>
                  </div>
                  <div className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-100">
                    {formattedMessage}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B75A5] hover:underline"
                  >
                    <span>Open directly in WhatsApp</span>
                    <Send className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="text-xs font-semibold text-[#475569] hover:text-[#0F172A] transition-colors cursor-pointer"
                  >
                    {copied ? 'Copied to clipboard' : 'Copy preview text'}
                  </button>
                </div>
              </div>

              {/* Company Office & Hours Card */}
              <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-[#E2E8F0]">
                  <img
                    src={COMPANY_INFO.logoUrl}
                    alt={`${COMPANY_INFO.name} logo`}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 object-contain rounded-lg border border-[#E2E8F0] bg-white p-0.5 shrink-0"
                  />
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0F2460]">
                      {COMPANY_INFO.name}
                    </h3>
                    <p className="text-xs text-[#1B75A5] font-medium">
                      &ldquo;{COMPANY_INFO.motto}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#1B75A5] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-[#0F172A]">
                        {COMPANY_INFO.address}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {COMPANY_INFO.serviceArea}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 pt-3 border-t border-[#E2E8F0]">
                    <Phone className="w-4 h-4 text-[#1B75A5] shrink-0 mt-0.5" />
                    <div>
                      <a
                        href={`tel:${COMPANY_INFO.phoneTel}`}
                        className="font-medium text-[#0F172A] tabular-nums hover:text-[#1B75A5] transition-colors"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                      <p className="text-xs text-[#64748B]">
                        Phone &amp; WhatsApp consultations
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 pt-3 border-t border-[#E2E8F0]">
                    <Clock className="w-4 h-4 text-[#1B75A5] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-[#0F172A]">
                        {COMPANY_INFO.hoursSummary}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {COMPANY_INFO.hoursDetail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
