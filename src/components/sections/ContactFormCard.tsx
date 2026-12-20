import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import { isFirebaseConfigured } from '../../config/firebase';
import { submitContactMessage } from '../../services/firestoreService';
import type { ServiceCategory } from '../../types/booking';
import {
  checkContactRateLimit,
  isValidEmailFormat,
  markContactSubmitted,
  SERVICE_OPTIONS,
  VALIDATION_LIMITS,
} from '../../utils/validation';
import { Button } from '../ui/Button';
import { GlassCard } from '../ui/GlassCard';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  form?: string;
}

export function ContactFormCard() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<ServiceCategory>('Web Design');
  const [message, setMessage] = useState('');
  // Honeypot anti-spam field (must stay empty)
  const [websiteHoneypot, setWebsiteHoneypot] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const firebaseReady = isFirebaseConfigured();

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < VALIDATION_LIMITS.nameMin) {
      nextErrors.name = 'Please enter your name.';
    } else if (trimmedName.length > VALIDATION_LIMITS.nameMax) {
      nextErrors.name = `Name must be under ${VALIDATION_LIMITS.nameMax} characters.`;
    }

    if (!isValidEmailFormat(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (trimmedMessage.length < VALIDATION_LIMITS.messageMin) {
      nextErrors.message = 'Please share at least a few words about your project.';
    } else if (trimmedMessage.length > VALIDATION_LIMITS.messageMax) {
      nextErrors.message = `Message must be under ${VALIDATION_LIMITS.messageMax} characters.`;
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors({});

    // Silently ignore bot submissions that fill the honeypot
    if (websiteHoneypot.trim().length > 0) {
      setIsSubmitted(true);
      return;
    }

    const rate = checkContactRateLimit();
    if (!rate.allowed) {
      setErrors({
        form: `Please wait ${rate.waitSeconds} seconds before sending another message.`,
      });
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await submitContactMessage({
        name,
        email,
        phone,
        service,
        message,
      });
      markContactSubmitted();
      setIsSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setService('Web Design');
      setMessage('');
    } catch {
      setErrors({
        form: 'Unable to send your message right now. Please check your connection and try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <GlassCard className="p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-[#0071E3]/10 dark:bg-[#2997FF]/15 text-[#0071E3] dark:text-[#2997FF]">
          <Mail className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-[22px] font-semibold text-[var(--text-primary)]">
            Send a Message
          </h3>
          <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
            Share a few details about your business and I&apos;ll reply from info@abrar1.site.
          </p>
        </div>
      </div>

      {!firebaseReady && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-[10px] border border-[var(--border)] bg-[var(--pale-blue)] p-3.5 text-[13px] text-[var(--text-primary)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#0071E3] dark:text-[#2997FF]" aria-hidden="true" />
          <span>
            Firebase configuration is missing. Contact submissions require active Firestore settings.
          </span>
        </div>
      )}

      {isSubmitted ? (
        <div
          role="status"
          className="mt-6 rounded-[12px] border border-[var(--border)] bg-[var(--pale-blue)] p-6 text-center animate-reveal-up"
        >
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0071E3]/10 dark:bg-[#2997FF]/15 text-[#0071E3] dark:text-[#2997FF]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h4 className="mt-4 font-[family-name:var(--font-display)] text-[18px] font-semibold text-[var(--text-primary)]">
            Message Sent
          </h4>
          <p className="mt-1.5 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
            Thanks for reaching out. Your note has been saved and Abrar will respond shortly.
          </p>
          <div className="mt-5">
            <Button
              variant="outline"
              onClick={() => setIsSubmitted(false)}
            >
              Send another message
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {/* Honeypot field */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-website-hp">Website</label>
            <input
              id="contact-website-hp"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={websiteHoneypot}
              onChange={(e) => setWebsiteHoneypot(e.target.value)}
            />
          </div>

          {errors.form && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-[8px] border border-red-500/35 bg-red-50 dark:bg-[#2A1519]/90 p-3 text-[13px] text-[var(--danger-muted)]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errors.form}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="contact-name"
              className="block font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--text-primary)]"
            >
              Name <span className="text-[#0071E3] dark:text-[#2997FF]">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              maxLength={VALIDATION_LIMITS.nameMax}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Your full name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              className="mt-1.5 w-full rounded-[8px] border border-[var(--border)] bg-[var(--white)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[#0071E3] dark:focus:border-[#2997FF] focus:ring-2 focus:ring-[#0071E3]/15 dark:focus:ring-[#2997FF]/15 focus:outline-none"
            />
            {errors.name && (
              <p
                id="contact-name-error"
                className="mt-1 text-[12px] text-[var(--danger-muted)]"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-email"
                className="block font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--text-primary)]"
              >
                Email <span className="text-[#0071E3] dark:text-[#2997FF]">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                required
                maxLength={VALIDATION_LIMITS.emailMax}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="you@yourcompany.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className="mt-1.5 w-full rounded-[8px] border border-[var(--border)] bg-[var(--white)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[#0071E3] dark:focus:border-[#2997FF] focus:ring-2 focus:ring-[#0071E3]/15 dark:focus:ring-[#2997FF]/15 focus:outline-none"
              />
              {errors.email && (
                <p
                  id="contact-email-error"
                  className="mt-1 text-[12px] text-[var(--danger-muted)]"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-phone"
                className="block font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--text-primary)]"
              >
                Phone <span className="font-normal text-[var(--text-secondary)]">(optional)</span>
              </label>
              <input
                id="contact-phone"
                type="tel"
                maxLength={VALIDATION_LIMITS.phoneMax}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(555) 019-2834"
                className="mt-1.5 w-full rounded-[8px] border border-[var(--border)] bg-[var(--white)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[#0071E3] dark:focus:border-[#2997FF] focus:ring-2 focus:ring-[#0071E3]/15 dark:focus:ring-[#2997FF]/15 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-service"
              className="block font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--text-primary)]"
            >
              What do you need help with?
            </label>
            <select
              id="contact-service"
              value={service}
              onChange={(e) => setService(e.target.value as ServiceCategory)}
              className="mt-1.5 w-full rounded-[8px] border border-[var(--border)] bg-[var(--white)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] focus:border-[#0071E3] dark:focus:border-[#2997FF] focus:ring-2 focus:ring-[#0071E3]/15 dark:focus:ring-[#2997FF]/15 focus:outline-none"
            >
              {SERVICE_OPTIONS.map((option) => {
                const labelMap: Record<ServiceCategory, string> = {
                  'Web Design': 'Custom Website Design',
                  'AI Automation': 'Website Redesign',
                  'Lead Generation': 'Responsive Build & Launch',
                  Other: 'Other Web Design Inquiry',
                };
                return (
                  <option key={option} value={option}>
                    {labelMap[option]}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-[family-name:var(--font-display)] text-[13px] font-semibold text-[var(--text-primary)]"
            >
              Message <span className="text-[#0071E3] dark:text-[#2997FF]">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              maxLength={VALIDATION_LIMITS.messageMax}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              placeholder="Tell me about your business, your current website, or the kind of site you want to build..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              className="mt-1.5 w-full resize-y rounded-[8px] border border-[var(--border)] bg-[var(--white)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:border-[#0071E3] dark:focus:border-[#2997FF] focus:ring-2 focus:ring-[#0071E3]/15 dark:focus:ring-[#2997FF]/15 focus:outline-none"
            />
            {errors.message && (
              <p
                id="contact-message-error"
                className="mt-1 text-[12px] text-[var(--danger-muted)]"
              >
                {errors.message}
              </p>
            )}
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting || !firebaseReady}
              className="w-full"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
            </Button>
          </div>
        </form>
      )}
    </GlassCard>
  );
}
