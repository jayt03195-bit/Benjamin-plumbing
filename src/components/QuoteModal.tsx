import React, { useEffect, useState } from 'react';
import { CheckCircle2, Phone, ShieldCheck, X } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/plumbingData';

interface QuoteFormFieldsProps {
  defaultService?: string;
  onSubmitted?: () => void;
  variant?: 'modal' | 'inline';
}

export const QuoteFormFields: React.FC<QuoteFormFieldsProps> = ({
  defaultService = '',
  onSubmitted,
  variant = 'modal',
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [service, setService] = useState(defaultService || SERVICES[0].title);
  const [message, setMessage] = useState('');
  const [hasWrittenQuote, setHasWrittenQuote] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    const cleanedZip = zip.trim();

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!/^\d{5}$/.test(cleanedZip)) {
      setError('Please enter a 5-digit New York ZIP code.');
      return;
    }

    setError(null);
    setSubmitted(true);
    if (onSubmitted) {
      onSubmitted();
    }
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-[#140826]">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
          <div>
            <h3 className="font-display text-xl font-bold text-[#140826]">
              Quote Request Received
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Thank you, {name.trim()}. A licensed Benjamin Plumbing and Heating engineer will review
              your request for <span className="font-semibold">{service}</span> (ZIP {zip}) and
              reach out shortly at <span className="font-semibold tabular-nums">{phone}</span>.
            </p>
            <p className="mt-3 text-sm font-medium text-[#2A0B5C]">
              Need immediate emergency dispatch? Call{' '}
              <a href={BUSINESS_INFO.phoneHref} className="font-bold text-[#E3262E] underline">
                {BUSINESS_INFO.phoneDisplay}
              </a>{' '}
              now.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setMessage('');
              }}
              className="mt-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#2A0B5C] underline hover:text-[#E3262E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2A0B5C]"
            >
              Submit another request
            </button>
          </div>
        </div>
      </div>
    );
  }

  const labelClass =
    variant === 'inline'
      ? 'block text-xs font-semibold uppercase tracking-[0.08em] text-white/90 mb-1.5'
      : 'block text-xs font-semibold uppercase tracking-[0.08em] text-[#140826] mb-1.5';

  const inputClass =
    variant === 'inline'
      ? 'w-full rounded-lg border border-white/25 bg-white px-3.5 py-2.5 text-sm text-[#140826] placeholder:text-slate-400 focus:border-[#F4B400] focus:outline-none focus:ring-2 focus:ring-[#F4B400]/40'
      : 'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#140826] placeholder:text-slate-400 focus:border-[#2A0B5C] focus:outline-none focus:ring-2 focus:ring-[#2A0B5C]/20';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-[#E3262E]"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`quote-name-${variant}`} className={labelClass}>
            Your Name *
          </label>
          <input
            id={`quote-name-${variant}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jordan Alvarez"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`quote-phone-${variant}`} className={labelClass}>
            Phone Number *
          </label>
          <input
            id={`quote-phone-${variant}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(347) 555-0192"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`quote-zip-${variant}`} className={labelClass}>
            NY ZIP Code *
          </label>
          <input
            id={`quote-zip-${variant}`}
            type="text"
            inputMode="numeric"
            maxLength={5}
            required
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, '').slice(0, 5))}
            placeholder="10018"
            className={`${inputClass} tabular-nums`}
          />
        </div>
        <div>
          <label htmlFor={`quote-service-${variant}`} className={labelClass}>
            Service Needed
          </label>
          <select
            id={`quote-service-${variant}`}
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={inputClass}
          >
            {SERVICES.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`quote-message-${variant}`} className={labelClass}>
          How Can We Help?
        </label>
        <textarea
          id={`quote-message-${variant}`}
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what's happening (e.g., leaking pipe under sink, no hot water, clogged drain, or remodeling estimate)..."
          className={inputClass}
        />
      </div>

      <label
        className={`flex cursor-pointer items-center gap-2.5 text-sm ${
          variant === 'inline' ? 'text-white/90' : 'text-slate-700'
        }`}
      >
        <input
          type="checkbox"
          checked={hasWrittenQuote}
          onChange={(e) => setHasWrittenQuote(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-[#E3262E] focus:ring-[#E3262E]"
        />
        <span>I have a genuine written quote I want you to beat</span>
      </label>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-lg bg-[#E3262E] px-6 py-3 font-display text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#c51e25] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3262E] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Get My Free NY Quote
        </button>
        {variant === 'modal' && (
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#2A0B5C] px-5 py-3 font-display text-sm font-bold uppercase tracking-wider text-[#2A0B5C] transition-colors hover:bg-[#2A0B5C] hover:text-white whitespace-nowrap shrink-0"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {BUSINESS_INFO.phoneDisplay}
          </a>
        )}
      </div>

      <p
        className={`flex items-center gap-1.5 text-xs ${
          variant === 'inline' ? 'text-white/75' : 'text-slate-500'
        }`}
      >
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#F4B400]" aria-hidden="true" />
        <span>Flat NY pricing anywhere in the 5 boroughs &amp; surrounding areas. No obligation.</span>
      </p>
    </form>
  );
};

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedService?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  selectedService = '',
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#140826]/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quote form"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-[#F4F4F7] hover:text-[#140826] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-8">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#E3262E]">
            Free Upfront Estimate · Talk Directly to an Engineer
          </p>
          <h2
            id="quote-modal-title"
            className="mt-1.5 font-display text-2xl font-extrabold uppercase tracking-tight text-[#140826] sm:text-3xl"
          >
            Get a Free NY Plumbing Quote
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Same flat price anywhere in New York. Need urgent help right now? Call{' '}
            <a href={BUSINESS_INFO.phoneHref} className="font-bold text-[#E3262E] underline">
              {BUSINESS_INFO.phoneDisplay}
            </a>
            .
          </p>
        </div>

        <div className="mt-6">
          <QuoteFormFields defaultService={selectedService} />
        </div>
      </div>
    </div>
  );
};

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#140826]/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close privacy policy"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-[#F4F4F7] hover:text-[#140826] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
        <h2
          id="privacy-modal-title"
          className="font-display text-2xl font-extrabold uppercase text-[#140826]"
        >
          Privacy Policy
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
          <p>
            Benjamin Plumbing and Heating collects your name, phone number, New York ZIP code, and
            service description solely to provide your requested plumbing, heating, or cooling
            estimate and coordinate dispatch.
          </p>
          <p>
            We never sell, rent, or trade your personal contact information to third-party lead
            brokers or outside marketers. When you contact us, you communicate directly with our
            licensed New York team.
          </p>
          <p>
            To update or remove your inquiry details, call{' '}
            <a href={BUSINESS_INFO.phoneHref} className="font-semibold text-[#2A0B5C] underline">
              {BUSINESS_INFO.phoneDisplay}
            </a>{' '}
            or email{' '}
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="font-semibold text-[#2A0B5C] underline"
            >
              {BUSINESS_INFO.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};
