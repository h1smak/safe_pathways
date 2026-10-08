import { type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Button from './Button';

interface FormData {
  name: string;
  email: string;
  city: string;
  message: string;
}

interface ContactFormProps {
  showCity?: boolean;
  cityOptions?: { value: string; label: string }[];
  messageLabel?: string;
  successMessage?: string;
}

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
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const defaultCityOptions = [
    { value: 'riga', label: 'Riga' },
    { value: 'rotterdam', label: 'Rotterdam' },
    { value: 'barcelona', label: 'Barcelona' },
    { value: 'taipei', label: 'Taipei' },
    { value: 'other', label: 'Other' },
  ];

  const options = cityOptions || defaultCityOptions;

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Please enter a message';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // TODO: Integrate with form backend (Formspree, Netlify Forms, etc.)
      console.log('Form submitted:', formData);
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-accent-green/20 p-8 text-center" role="alert">
        <div className="text-4xl mb-4" aria-hidden="true">✉️</div>
        <p className="text-lg font-semibold text-navy">
          {successMessage || t('contact.formSuccess')}
        </p>
      </div>
    );
  }

  const inputClasses =
    'w-full px-4 py-3 rounded-xl border-2 border-secondary bg-white text-navy placeholder-navy-light/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-colors';
  const errorClasses = 'text-sm text-red-600 mt-1';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="contact-name" className="block text-sm font-semibold text-navy mb-1.5">
          {t('contact.formName')} *
        </label>
        <input
          id="contact-name"
          type="text"
          required
          autoComplete="name"
          className={inputClasses}
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
          className={inputClasses}
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
            {messageLabel ? t('getInvolved.formCity') : t('contact.formCity')}
          </label>
          <select
            id="contact-city"
            className={inputClasses}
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
          className={inputClasses}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <p id="message-error" className={errorClasses} role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto">
        {t('contact.formSubmit')}
      </Button>
    </form>
  );
}
