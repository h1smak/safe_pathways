import { type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Button from './Button';
import { CONTACT_CONFIG, getContactEndpoint } from '../config/contact';

interface FormData {
  name: string;
  email: string;
  city: string;
  message: string;
  botField: string; // Honeypot field to block automated bot spam
}

interface ContactFormProps {
  showCity?: boolean;
  cityOptions?: { value: string; label: string }[];
  messageLabel?: string;
  successMessage?: string;
}

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm({
  showCity = true,
  cityOptions,
  messageLabel,
  successMessage,
}: ContactFormProps) {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    city: '',
    message: '',
    botField: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const defaultCityOptions = [
    { value: 'riga', label: 'Riga' },
    { value: 'rotterdam', label: 'Rotterdam' },
    { value: 'barcelona', label: 'Barcelona' },
    { value: 'taipei', label: 'Taipei' },
    { value: 'other', label: 'Other' },
  ];

  const options = cityOptions || defaultCityOptions;

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Please enter a message';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Honeypot check: bots fill hidden fields, humans do not
    if (formData.botField) {
      // Silently simulate success to trap bot
      setStatus('success');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const endpoint = getContactEndpoint();

      let payload: Record<string, string>;
      if (endpoint.provider === 'web3forms') {
        payload = {
          access_key: CONTACT_CONFIG.web3FormsKey || '',
          name: formData.name.trim(),
          email: formData.email.trim(),
          city: formData.city || 'Not specified',
          message: formData.message.trim(),
          subject: `SafePathways Enquiry: ${formData.name.trim()}${formData.city ? ` [${formData.city}]` : ''}`,
          from_name: 'SafePathways Contact Form',
        };
      } else if (endpoint.provider === 'formspree') {
        payload = {
          name: formData.name.trim(),
          email: formData.email.trim(),
          city: formData.city || 'Not specified',
          message: formData.message.trim(),
          _subject: `SafePathways Enquiry: ${formData.name.trim()}${formData.city ? ` [${formData.city}]` : ''}`,
        };
      } else {
        payload = {
          name: formData.name.trim(),
          email: formData.email.trim(),
          city: formData.city || 'Not specified',
          message: formData.message.trim(),
          _subject: `SafePathways Enquiry: ${formData.name.trim()}${formData.city ? ` [${formData.city}]` : ''}`,
          _replyto: formData.email.trim(),
          _template: 'table',
          _captcha: 'false',
        };
      }

      const response = await fetch(endpoint.url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || (data && data.success === false)) {
        const parsedMessage =
          data?.message || data?.error || `Server responded with status ${response.status}`;
        throw new Error(parsedMessage);
      }

      setStatus('success');
    } catch (err: unknown) {
      console.error('SafePathways: Contact form submission error', err);
      const isFetchFailure =
        err instanceof TypeError &&
        (err.message.includes('fetch') || err.message.includes('Failed to fetch'));
      const msg = isFetchFailure
        ? 'Connection blocked by browser security or local network filter. Please send your message directly via email below.'
        : err instanceof Error && err.message
          ? err.message
          : 'Unable to deliver message automatically.';
      setErrorMessage(msg);
      setStatus('error');
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      city: '',
      message: '',
      botField: '',
    });
    setErrors({});
    setStatus('idle');
    setErrorMessage('');
  };

  // Pre-generate fallback mailto URL in case the user wishes to open their email client
  const fallbackMailto = `mailto:${CONTACT_CONFIG.projectLeaderEmail}?subject=${encodeURIComponent(
    `SafePathways Contact: ${formData.name || 'Website Inquiry'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nCity: ${formData.city || 'N/A'}\n\nMessage:\n${formData.message}`
  )}`;

  if (status === 'success') {
    return (
      <div
        className="rounded-2xl bg-gradient-to-br from-accent-green/25 to-secondary/30 border border-accent-green-dark/30 p-8 text-center animate-fade-in"
        role="alert"
        aria-live="polite"
      >
        <div
          className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white shadow-sm border border-accent-green-dark/20 flex items-center justify-center text-3xl"
          aria-hidden="true"
        >
          ✉️
        </div>
        <h3 className="text-xl font-bold text-navy mb-2">Message Sent!</h3>
        <p className="text-base text-navy/80 max-w-md mx-auto mb-6">
          {successMessage || t('contact.formSuccess')}
        </p>
        <Button
          type="button"
          variant="outline"
          size="md"
          onClick={handleReset}
          className="bg-white hover:bg-white/80"
        >
          {t('contact.formSendAnother', 'Send another message')}
        </Button>
      </div>
    );
  }

  const inputClasses =
    'w-full px-4 py-3 rounded-xl border-2 border-secondary bg-white text-navy placeholder-navy-light/80 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors disabled:bg-gray-100 disabled:opacity-70 disabled:cursor-not-allowed';
  const errorClasses = 'text-sm text-red-600 mt-1';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-label="Contact form">
      {/* Honeypot field to filter spam bots without annoying CAPTCHAs */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website-url">Do not fill this field</label>
        <input
          id="contact-website-url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.botField}
          onChange={(e) => setFormData({ ...formData, botField: e.target.value })}
        />
      </div>

      {status === 'error' && (
        <div
          className="rounded-xl bg-red-50 border border-red-200 p-4 text-left space-y-3"
          role="alert"
        >
          <div className="flex items-start gap-3">
            <span className="text-xl shrink-0" aria-hidden="true">⚠️</span>
            <div className="text-sm text-red-900">
              <p className="font-semibold">
                {t('contact.formError', "We couldn't deliver your message automatically.")}
              </p>
              {errorMessage && (
                <p className="text-xs text-red-700/80 mt-1 font-mono">{errorMessage}</p>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setStatus('idle')}
              className="bg-white text-red-700 border-red-300 hover:bg-red-50"
            >
              {t('contact.formTryAgain', 'Try Again')}
            </Button>
            <a
              href={fallbackMailto}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors shadow-xs"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              {t('contact.formSendDirect', 'Send via Email App')}
            </a>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="contact-name" className="block text-sm font-semibold text-navy mb-1.5">
          {t('contact.formName')} *
        </label>
        <input
          id="contact-name"
          type="text"
          required
          autoComplete="name"
          disabled={status === 'submitting'}
          className={inputClasses}
          value={formData.name}
          onChange={(e) => {
            setFormData({ ...formData, name: e.target.value });
            if (errors.name) setErrors({ ...errors, name: undefined });
          }}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <p id="name-error" className={errorClasses} role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-semibold text-navy mb-1.5">
          {t('contact.formEmail')} *
        </label>
        <input
          id="contact-email"
          type="email"
          required
          autoComplete="email"
          disabled={status === 'submitting'}
          className={inputClasses}
          value={formData.email}
          onChange={(e) => {
            setFormData({ ...formData, email: e.target.value });
            if (errors.email) setErrors({ ...errors, email: undefined });
          }}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" className={errorClasses} role="alert">
            {errors.email}
          </p>
        )}
      </div>

      {showCity && (
        <div>
          <label htmlFor="contact-city" className="block text-sm font-semibold text-navy mb-1.5">
            {t('contact.formCity')}
          </label>
          <div className="relative">
            <select
              id="contact-city"
              disabled={status === 'submitting'}
              className={`${inputClasses} appearance-none pr-10 cursor-pointer`}
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            >
              <option value="">Select a city</option>
              {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-navy/60">
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-navy mb-1.5">
          {messageLabel || t('contact.formMessage')} *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          disabled={status === 'submitting'}
          className={inputClasses}
          value={formData.message}
          onChange={(e) => {
            setFormData({ ...formData, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <p id="message-error" className={errorClasses} role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          size="lg"
          disabled={status === 'submitting'}
          className="w-full sm:w-auto"
        >
          {status === 'submitting' ? (
            <span className="flex items-center gap-2">
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span>{t('contact.formSubmitting', 'Sending message...')}</span>
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" fill="currentColor" fillOpacity="0.2" />
              </svg>
              <span>{t('contact.formSubmit')}</span>
            </span>
          )}
        </Button>
      </div>
    </form>
  );
}
