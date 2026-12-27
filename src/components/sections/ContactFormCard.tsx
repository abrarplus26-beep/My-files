import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react';
import {
  checkContactRateLimit,
  isValidEmailFormat,
  markContactSubmitted,
  VALIDATION_LIMITS,
} from '../../utils/validation';
import { Button } from '../ui/Button';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = 'e85e2916-bca1-407c-8a96-c351c8891c66';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  form?: string;
}

export function ContactFormCard() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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

    if (botcheck) {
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
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'New Website Inquiry — ABRAR',
          from_name: 'ABRAR Portfolio',
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !payload.success) {
        throw new Error(payload.message || 'Submission failed');
      }

      markContactSubmitted();
      setIsSubmitted(true);
      setName('');
      setEmail('');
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
    <div className="flex h-full flex-col justify-between rounded-[22px] border border-black/10 dark:border-white/15 bg-[#F5F5F7] dark:bg-[#161617] p-7 sm:p-9 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
      <div>
        <div className="flex items-start gap-4">
          <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[#FFFFFF] dark:bg-[#000000] text-[#1D1D1F] dark:text-[#F5F5F7]">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
              Send a Message
            </h3>
            <p className="mt-1 text-[16px] text-[#6E6E73] dark:text-[#A1A1A6]">
              Share a few details about your project and I&apos;ll reply from info@abrar1.site.
            </p>
          </div>
        </div>

        {isSubmitted ? (
          <div
            role="status"
            className="mt-8 rounded-[16px] border border-black/10 dark:border-white/12 bg-[#FFFFFF] dark:bg-[#000000] p-8 text-center animate-reveal-up"
          >
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#000000] dark:bg-[#FFFFFF] text-[#FFFFFF] dark:text-[#000000]">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <h4 className="mt-4 font-[family-name:var(--font-display)] text-[22px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
              Message Sent
            </h4>
            <p className="mt-2 text-[16px] leading-[1.6] text-[#6E6E73] dark:text-[#A1A1A6]">
              Thanks for reaching out. Your message has been delivered and Abrar will reply shortly.
            </p>
            <div className="mt-6">
              <Button variant="outline" onClick={() => setIsSubmitted(false)}>
                Send another message
              </Button>
            </div>
          </div>
        ) : (
          <form
            action={WEB3FORMS_ENDPOINT}
            method="POST"
            onSubmit={handleSubmit}
            noValidate
            className="mt-7 space-y-5"
          >
            <input
              type="hidden"
              name="access_key"
              value={WEB3FORMS_ACCESS_KEY}
            />
            <input
              type="hidden"
              name="subject"
              value="New Website Inquiry — ABRAR"
            />
            <input
              type="checkbox"
              name="botcheck"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              className="sr-only"
              tabIndex={-1}
              aria-hidden="true"
            />

            {errors.form && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-[12px] border border-red-500/35 bg-red-50 dark:bg-[#2A1519]/90 p-4 text-[15px] text-[var(--danger-muted)]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{errors.form}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-[family-name:var(--font-display)] text-[15px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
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
                  className="mt-2 w-full rounded-[12px] border border-black/15 dark:border-white/20 bg-[#FFFFFF] dark:bg-[#000000] px-4 py-3.5 text-[16px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#6E6E73]/75 dark:placeholder:text-[#A1A1A6]/70 focus:border-[#000000] dark:focus:border-[#FFFFFF] focus:ring-2 focus:ring-black/15 dark:focus:ring-white/15 focus:outline-none"
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="mt-1.5 text-[14px] text-[var(--danger-muted)]"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-[family-name:var(--font-display)] text-[15px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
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
                  className="mt-2 w-full rounded-[12px] border border-black/15 dark:border-white/20 bg-[#FFFFFF] dark:bg-[#000000] px-4 py-3.5 text-[16px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#6E6E73]/75 dark:placeholder:text-[#A1A1A6]/70 focus:border-[#000000] dark:focus:border-[#FFFFFF] focus:ring-2 focus:ring-black/15 dark:focus:ring-white/15 focus:outline-none"
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-1.5 text-[14px] text-[var(--danger-muted)]"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-[family-name:var(--font-display)] text-[15px] font-bold text-[#1D1D1F] dark:text-[#F5F5F7]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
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
                className="mt-2 w-full resize-y rounded-[12px] border border-black/15 dark:border-white/20 bg-[#FFFFFF] dark:bg-[#000000] px-4 py-3.5 text-[16px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#6E6E73]/75 dark:placeholder:text-[#A1A1A6]/70 focus:border-[#000000] dark:focus:border-[#FFFFFF] focus:ring-2 focus:ring-black/15 dark:focus:ring-white/15 focus:outline-none"
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="mt-1.5 text-[14px] text-[var(--danger-muted)]"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                className="w-full"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{isSubmitting ? 'Submitting...' : 'Submit Form'}</span>
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
