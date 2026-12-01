import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BadgeDollarSign,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPinOff,
  Phone,
  ShieldCheck,
  Star,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PrivacyModal, QuoteFormFields, QuoteModal } from './components/QuoteModal';
import { ServiceAreaMapSection } from './components/ServiceAreaMapSection';
import { ServiceVisual } from './components/ServiceVisual';
import {
  BRANDS_SERVICED,
  BUSINESS_INFO,
  FAQS,
  HERO_STATS,
  IMAGES,
  PROCESS_STEPS,
  REVIEWS,
  SERVICES,
  TRUST_CREDENTIALS,
  VALUE_BENEFITS,
} from './data/plumbingData';

type ServiceFilter = 'all' | 'emergency' | 'heating-cooling' | 'installations';

export function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [serviceFilter, setServiceFilter] = useState<ServiceFilter>('all');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);
  const [heroImgError, setHeroImgError] = useState(false);
  const [aboutImgError, setAboutImgError] = useState(false);
  const [vanImgError, setVanImgError] = useState(false);

  const openQuoteModal = (serviceName = '') => {
    setSelectedService(serviceName);
    setQuoteOpen(true);
  };

  const filteredServices =
    serviceFilter === 'all'
      ? SERVICES
      : SERVICES.filter((item) => item.category === serviceFilter);

  const benefitIcons = [BadgeDollarSign, MapPinOff, Clock, Wrench];

  return (
    <div id="home" className="min-h-screen bg-white text-[#140826]">
      {/* 1. HEADER */}
      <Header onOpenQuote={openQuoteModal} />

      <main>
        {/* 2. HERO */}
        <section
          aria-labelledby="hero-heading"
          className="relative overflow-hidden bg-[#2A0B5C] text-white"
        >
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Hero Copy Column */}
            <div className="relative z-10 flex flex-col justify-center px-4 py-12 sm:px-6 lg:col-span-7 lg:py-20 lg:pr-10">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#F4B400]">
                Licensed NYC Plumbing &amp; Heating · 24/7 Dispatch
              </p>

              <h1
                id="hero-heading"
                className="mt-3 max-w-2xl font-display text-[34px] font-extrabold uppercase leading-[1.1] tracking-tight text-white [text-wrap:balance] sm:text-5xl lg:text-[56px]"
              >
                Fast, Licensed Plumber in New York — 24/7 Emergency Service
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-[17px]">
                On-site fast across NYC and surrounding areas. Talk directly to our licensed
                engineers—never a call center. Same flat price anywhere in NY, and we&apos;ll beat
                any genuine written quote.
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-lg bg-[#E3262E] px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#c51e25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Call Now: {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="inline-flex min-h-[50px] items-center justify-center rounded-lg border-2 border-white/60 px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-[#2A0B5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Get a Free Quote
                </button>
              </div>

              {/* Trust Row: Google / Facebook / Yelp */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-sm">
                {[
                  { name: 'Google', sub: '5-Star Rated' },
                  { name: 'Facebook', sub: 'Verified Local' },
                  { name: 'Yelp', sub: 'Top NYC Pro' },
                ].map((platform) => (
                  <div key={platform.name} className="flex items-center gap-2">
                    <span className="font-display text-sm font-bold text-white">
                      {platform.name}
                    </span>
                    <span className="flex text-[#F4B400]" aria-label={`5 stars on ${platform.name}`}>
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </span>
                    <span className="text-xs text-white/75">{platform.sub}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Technician Image Column */}
            <div className="relative min-h-[320px] lg:col-span-5 lg:min-h-full">
              {!heroImgError ? (
                <img
                  src={IMAGES.heroTechnician}
                  alt="Licensed plumber in New York holding a brass pipe wrench inside a residential kitchen"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                />
              ) : (
                <div className="flex h-full min-h-[320px] items-center justify-center bg-[#3B0A1E] p-8 text-center">
                  <div>
                    <Wrench className="mx-auto h-12 w-12 text-[#F4B400]" />
                    <p className="mt-3 font-display text-lg font-bold uppercase text-white">
                      Licensed NYC Plumbing Engineers
                    </p>
                  </div>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A0B5C] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#2A0B5C] lg:via-[#2A0B5C]/25 lg:to-transparent"
              />
            </div>
          </div>
        </section>

        {/* 3. SOCIAL PROOF STATS BANNER */}
        <section
          aria-label="Company Credentials"
          className="border-b border-slate-200 bg-white"
        >
          <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-12">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 bg-[#F4F4F7] p-6"
                >
                  <p className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#2A0B5C] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-display text-base font-bold uppercase text-[#140826]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. ABOUT US */}
        <section id="about" aria-labelledby="about-heading" className="bg-white py-16 lg:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Engineer Image */}
            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#2A0B5C] lg:col-span-5">
              {!aboutImgError ? (
                <img
                  src={IMAGES.aboutEngineer}
                  alt="Licensed New York plumbing and heating engineer inspecting copper boiler manifold gauges"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setAboutImgError(true)}
                  className="h-full min-h-[340px] w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[340px] items-center justify-center p-8 text-white">
                  <ShieldCheck className="h-12 w-12 text-[#F4B400]" />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#140826]/90 via-[#140826]/65 to-transparent p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#F4B400]">
                  People-to-People Service
                </p>
                <p className="mt-1 text-sm font-medium text-white/95">
                  Speak directly with the licensed engineer handling your repair or installation.
                </p>
              </div>
            </div>

            {/* About Copy */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#E3262E]">
                About Benjamin Plumbing &amp; Heating
              </p>
              <h2
                id="about-heading"
                className="mt-2 font-display text-[28px] font-extrabold uppercase leading-[1.15] tracking-tight text-[#140826] [text-wrap:balance] sm:text-[40px]"
              >
                Your Local, Licensed Plumbing &amp; Heating Team.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-[17px]">
                When a pipe bursts or your building loses hot water, you shouldn&apos;t have to
                explain your problem to a script-reading call center. At Benjamin Plumbing and
                Heating, we believe in true people-to-people service—when you call, you talk
                directly to our licensed engineers.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-[17px]">
                We serve New York homeowners, landlords, property managers, and small business
                owners with one straightforward standard: 100% customer satisfaction, honest flat
                pricing across every borough, and work that passes inspection the first time.
              </p>

              {/* 3 Checkmarks */}
              <ul className="mt-6 space-y-3">
                {[
                  'Fast emergency response across all five boroughs and surrounding NY',
                  'Same flat price anywhere in New York—no travel fees',
                  'Modern thermal, acoustic, and drain diagnostic equipment',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-base font-medium text-[#140826]">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E3262E] text-white">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#E3262E] px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#c51e25] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Request a Free Estimate
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#2A0B5C] px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-[#2A0B5C] transition-colors hover:bg-[#2A0B5C] hover:text-white whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 5. VALUE / BENEFITS */}
        <section
          aria-labelledby="benefits-heading"
          className="border-y border-slate-200 bg-[#F4F4F7] py-16 lg:py-20"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#E3262E]">
                Why Choose Us
              </p>
              <h2
                id="benefits-heading"
                className="mt-2 font-display text-[28px] font-extrabold uppercase leading-[1.15] tracking-tight text-[#140826] [text-wrap:balance] sm:text-[40px]"
              >
                Honest Pricing &amp; Direct Engineer Access
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {VALUE_BENEFITS.map((benefit, index) => {
                const IconComponent = benefitIcons[index];
                return (
                  <article
                    key={benefit.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
                  >
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#E3262E]/10 text-[#E3262E]">
                        <IconComponent className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-xl font-bold uppercase leading-snug text-[#140826]">
                        {benefit.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {benefit.outcome}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. SERVICES */}
        <section id="services" aria-labelledby="services-heading" className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#E3262E]">
                  Residential &amp; Commercial Solutions
                </p>
                <h2
                  id="services-heading"
                  className="mt-2 font-display text-[28px] font-extrabold uppercase leading-[1.15] tracking-tight text-[#140826] [text-wrap:balance] sm:text-[40px]"
                >
                  Complete Plumbing &amp; Heating Services in NYC.
                </h2>
              </div>

              {/* Functional Category Filter Tabs */}
              <div
                className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F4F4F7] p-1"
                role="tablist"
                aria-label="Filter services by category"
              >
                {(
                  [
                    { id: 'all', label: 'All Services (9)' },
                    { id: 'emergency', label: 'Emergency & Drains' },
                    { id: 'heating-cooling', label: 'Heating & AC' },
                    { id: 'installations', label: 'Remodels & Fixtures' },
                  ] as const
                ).map((tab) => {
                  const active = serviceFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setServiceFilter(tab.id)}
                      className={`rounded-md px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#2A0B5C] text-white'
                          : 'text-[#140826] hover:bg-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => (
                <article
                  key={service.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-[#2A0B5C]/40"
                >
                  <ServiceVisual service={service} />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold uppercase leading-tight text-[#140826]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {service.benefit}
                      </p>
                    </div>
                    <div className="mt-5 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => openQuoteModal(service.title)}
                        className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#E3262E] transition-colors hover:text-[#2A0B5C] cursor-pointer"
                      >
                        <span>Get a Quote</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. TRUST */}
        <section aria-labelledby="trust-heading" className="bg-[#3B0A1E] py-16 text-white lg:py-20">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#F4B400]">
                  Licensed, Insured &amp; Guaranteed
                </p>
                <h2
                  id="trust-heading"
                  className="mt-2 font-display text-[28px] font-extrabold uppercase leading-[1.15] tracking-tight text-white [text-wrap:balance] sm:text-[38px]"
                >
                  Our Promise Before We Touch a Pipe
                </h2>
                <p className="mt-4 text-base leading-relaxed text-white/90">
                  You speak directly with the engineer handling your home or commercial property. We
                  give you a clear flat New York price upfront, beat any genuine written quote from a
                  licensed competitor, and stand 100% behind every repair.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#E3262E] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#c51e25] whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {TRUST_CREDENTIALS.map((item, idx) => {
                  const icons = [ShieldCheck, BadgeDollarSign, Award, UserCheck];
                  const IconComp = icons[idx];
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/15 bg-white/5 p-5"
                    >
                      <IconComp className="h-6 w-6 text-[#F4B400]" aria-hidden="true" />
                      <h3 className="mt-3 font-display text-lg font-bold uppercase text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/80">{item.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Brands Serviced */}
            <div className="mt-12 border-t border-white/15 pt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#F4B400]">
                Major Residential &amp; Commercial Brands We Service
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
                {BRANDS_SERVICED.map((brand) => (
                  <div
                    key={brand}
                    className="flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-3 py-2.5 text-center font-display text-xs font-bold uppercase tracking-wider text-white/90"
                  >
                    {brand}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. PROCESS */}
        <section aria-labelledby="process-heading" className="bg-[#2A0B5C] py-16 text-white lg:py-24">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left Heading + CTA */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#F4B400]">
                How It Works
              </p>
              <h2
                id="process-heading"
                className="mt-2 font-display text-[28px] font-extrabold uppercase leading-[1.15] tracking-tight text-white [text-wrap:balance] sm:text-[40px]"
              >
                Easy, Hassle-Free Plumbing in 3 Steps.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/85">
                From your first phone call to final cleanup, our process keeps your home or
                building protected with zero surprises.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#E3262E] px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#c51e25] whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Talk to a Specialist</span>
                </a>
              </div>
            </div>

            {/* Right 3 Steps */}
            <div className="space-y-4 lg:col-span-7">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex flex-col gap-3 rounded-xl border border-white/15 bg-white/5 p-6 sm:flex-row sm:items-start sm:gap-5"
                >
                  <span className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-[#E3262E] px-3 font-display text-sm font-extrabold uppercase tracking-wider text-white tabular-nums">
                    Step {item.step}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. SOCIAL PROOF (TESTIMONIALS) + NYC SERVICE AREAS */}
        <section id="reviews" aria-labelledby="reviews-heading" className="bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#E3262E]">
                Verified Local Feedback
              </p>
              <h2
                id="reviews-heading"
                className="mx-auto mt-2 max-w-2xl font-display text-[28px] font-extrabold uppercase leading-[1.15] tracking-tight text-[#140826] [text-wrap:balance] sm:text-[40px]"
              >
                Trusted by Homeowners Across New York.
              </h2>
            </div>

            {/* Rating Centerpiece + 6 NYC Reviews */}
            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Google Rating Summary Block */}
              <div className="flex flex-col justify-between rounded-xl bg-[#3B0A1E] p-7 text-white lg:col-span-4">
                <div>
                  <p className="font-display text-5xl font-extrabold text-white tabular-nums">
                    5.0
                  </p>
                  <div className="mt-2 flex text-[#F4B400]" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-3 font-display text-2xl font-bold uppercase tracking-tight">
                    Google Reviews
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">
                    Homeowners, brownstone owners, co-op boards, and small businesses across all 5
                    NYC boroughs rely on Benjamin Plumbing and Heating.
                  </p>
                </div>

                <div className="mt-6 space-y-3 border-t border-white/15 pt-6">
                  <a
                    href="https://www.google.com/search?q=Benjamin+Plumbing+and+Heating+New+York"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#E3262E] px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#c51e25]"
                  >
                    Read Reviews on Google
                  </a>
                  <button
                    type="button"
                    onClick={() => openQuoteModal()}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-white/35 px-4 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#3B0A1E] cursor-pointer"
                  >
                    Get Your Free Quote
                  </button>
                </div>
              </div>

              {/* 6 NYC Review Cards */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
                {REVIEWS.map((review) => (
                  <article
                    key={review.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F4F7] p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex text-[#F4B400]" aria-label={`${review.rating} stars`}>
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                          ))}
                        </div>
                        <span className="text-xs font-semibold text-slate-500">
                          {review.service}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#140826]">
                        &ldquo;{review.text}&rdquo;
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-3 border-t border-slate-200 pt-3">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2A0B5C] font-display text-xs font-bold text-white">
                        {review.author.charAt(0)}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#140826]">{review.author}</p>
                        <p className="text-xs text-slate-600">
                          {review.propertyType} · {review.neighborhood}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* NYC Service Areas Map Section */}
        <ServiceAreaMapSection onOpenQuote={openQuoteModal} />

        {/* 10. CTA BANNER */}
        <section
          aria-labelledby="cta-banner-heading"
          className="relative overflow-hidden bg-[#2A0B5C] text-white"
        >
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="relative z-10 flex flex-col justify-center px-4 py-14 sm:px-6 lg:col-span-7 lg:py-20">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#F4B400]">
                24/7 NYC Emergency &amp; Scheduled Service
              </p>
              <h2
                id="cta-banner-heading"
                className="mt-2 max-w-xl font-display text-[28px] font-extrabold uppercase leading-[1.12] tracking-tight text-white [text-wrap:balance] sm:text-[40px]"
              >
                Need a Reliable Plumber? We&apos;re Ready 24/7.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-white/90">
                Same flat price anywhere in New York—plus our written quote price-beat guarantee.
                Talk directly to an engineer right now.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-lg bg-[#E3262E] px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#c51e25] whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="inline-flex min-h-[50px] items-center justify-center rounded-lg border-2 border-white/60 px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-[#2A0B5C] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Get a Free Quote
                </button>
              </div>
            </div>

            <div className="relative min-h-[260px] lg:col-span-5 lg:min-h-full">
              {!vanImgError ? (
                <img
                  src={IMAGES.ctaVan}
                  alt="Commercial plumbing service van parked on a New York City brownstone residential street"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setVanImgError(true)}
                  className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                />
              ) : (
                <div className="flex h-full min-h-[260px] items-center justify-center bg-[#3B0A1E] p-8">
                  <CheckCircle2 className="h-12 w-12 text-[#F4B400]" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2A0B5C] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#2A0B5C] lg:via-[#2A0B5C]/30 lg:to-transparent"
              />
            </div>
          </div>
        </section>

        {/* 11. FAQ */}
        <section id="faq" aria-labelledby="faq-heading" className="bg-[#F4F4F7] py-16 lg:py-24">
          <div className="mx-auto max-w-[920px] px-4 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#E3262E]">
                Frequently Asked Questions
              </p>
              <h2
                id="faq-heading"
                className="mt-2 font-display text-[28px] font-extrabold uppercase leading-[1.15] tracking-tight text-[#140826] sm:text-[40px]"
              >
                Got Questions? We&apos;ve Got Answers
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`overflow-hidden rounded-xl border transition-colors ${
                      isOpen
                        ? 'border-[#3B0A1E] bg-[#3B0A1E] text-white'
                        : 'border-slate-200 bg-white text-[#140826]'
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`${faq.id}-panel`}
                        onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-display text-base font-bold sm:text-lg cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#F4B400]' : 'text-[#2A0B5C]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={`${faq.id}-panel`}
                        className="border-t border-white/15 px-6 pb-5 pt-3 text-sm leading-relaxed text-white/90 sm:text-base"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* INLINE CONTACT / QUOTE FORM SECTION */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="border-t border-slate-200 bg-white py-16 lg:py-20"
        >
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#E3262E]">
                Direct Engineer Estimate
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-[28px] font-extrabold uppercase leading-[1.15] tracking-tight text-[#140826] sm:text-[38px]"
              >
                Get Your Free NY Quote Online
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Tell us what needs repair or installation. We&apos;ll respond promptly with clear,
                honest options—or call{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-bold text-[#E3262E] underline tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>{' '}
                for 24/7 emergency dispatch.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm font-medium text-[#140826]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#E3262E]" aria-hidden="true" />
                  <span>Same flat price anywhere in New York</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#E3262E]" aria-hidden="true" />
                  <span>We&apos;ll beat any genuine written quote</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#E3262E]" aria-hidden="true" />
                  <span>Talk directly to licensed plumbing &amp; heating engineers</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl bg-[#2A0B5C] p-6 shadow-sm sm:p-8 lg:col-span-7">
              <QuoteFormFields variant="inline" defaultService={selectedService} />
            </div>
          </div>
        </section>
      </main>

      {/* 12. FOOTER */}
      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} onOpenQuote={openQuoteModal} />

      {/* Mobile Sticky Tap-to-Call Bar (<15% viewport height) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#140826] px-3 py-2 md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#E3262E] px-3 font-display text-xs font-bold uppercase tracking-wider text-white tabular-nums"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call {BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="inline-flex h-11 items-center justify-center rounded-lg border border-white/35 bg-white/10 px-4 font-display text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
          >
            Free Quote
          </button>
        </div>
      </div>

      {/* Modals */}
      <QuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        selectedService={selectedService}
      />
      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}

export default App;
