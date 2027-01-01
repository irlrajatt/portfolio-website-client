'use client';

import { useRef, useState } from 'react';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { siteData } from '@/content/site';

const PROJECT_TYPES = [
  'Reels and Shorts Editing',
  'YouTube Video Editing',
  'Commercial Ads',
  'Freelance Collaboration',
  'Other',
];

const PLACEHOLDER_VALUES = new Set([
  'service_your_id_here',
  'template_your_id_here',
  'your_public_key_here',
]);

type FormValues = {
  fullName: string;
  email: string;
  subject: string;
  projectType: string;
  message: string;
  website: string; // honeypot
};

const EMPTY: FormValues = {
  fullName: '',
  email: '',
  subject: '',
  projectType: '',
  message: '',
  website: '',
};

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

function validateField(name: keyof FormValues, value: string): string {
  const v = value.trim();
  switch (name) {
    case 'fullName':
      return v.length < 2 || v.length > 80
        ? 'Full name must be between 2 and 80 characters.'
        : '';
    case 'email':
      return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
        ? 'Please enter a valid email address.'
        : '';
    case 'subject':
      return v.length < 3 || v.length > 120
        ? 'Subject must be between 3 and 120 characters.'
        : '';
    case 'message':
      return v.length < 15 || v.length > 2000
        ? 'Message must be between 15 and 2000 characters.'
        : '';
    default:
      return '';
  }
}

function parseEmailJSError(err: unknown): {
  status?: number;
  detail: string;
} {
  if (err instanceof EmailJSResponseStatus) {
    return {
      status: err.status,
      detail: err.text || `HTTP ${err.status}`,
    };
  }
  if (typeof err === 'object' && err !== null) {
    const maybe = err as { status?: unknown; text?: unknown; message?: unknown };
    const status = typeof maybe.status === 'number' ? maybe.status : undefined;
    if (typeof maybe.text === 'string' && maybe.text.trim()) {
      return { status, detail: maybe.text.trim() };
    }
    if (typeof maybe.message === 'string' && maybe.message.trim()) {
      return { status, detail: maybe.message.trim() };
    }
  }
  if (typeof err === 'string' && err.trim()) {
    return { detail: err.trim() };
  }
  return { detail: 'Unknown request error' };
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<SubmitState>('idle');
  const [feedback, setFeedback] = useState('');

  const isSubmittingRef = useRef(false);
  const lastSubmittedRef = useRef<string>('');

  const handleBlur = (field: keyof FormValues) => {
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, values[field]),
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current || status === 'submitting') return;

    // Honeypot spam check
    if (values.website.trim().length > 0) {
      setStatus('error');
      setFeedback(
        `Your message could not be sent. Please email us directly at ${siteData.contact.email}.`,
      );
      return;
    }

    const nextErrors: Record<string, string> = {};
    (['fullName', 'email', 'subject', 'message'] as const).forEach((key) => {
      const err = validateField(key, values[key]);
      if (err) nextErrors[key] = err;
    });

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('error');
      setFeedback('Please fix the highlighted fields and try again.');
      return;
    }

    const trimmedName = values.fullName.trim();
    const trimmedEmail = values.email.trim();
    const trimmedSubject = values.subject.trim();
    const trimmedProjectType = values.projectType.trim();
    const trimmedMessage = values.message.trim();

    // Prevent duplicate identical submissions in the same session
    const submissionSignature = `${trimmedName}|${trimmedEmail}|${trimmedSubject}|${trimmedMessage}`;
    if (lastSubmittedRef.current === submissionSignature) {
      setStatus('error');
      setFeedback(
        'This message has already been sent. Please edit your message if you need to send a new enquiry.',
      );
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim() ?? '';
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim() ?? '';
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim() ?? '';

    const missingKeys: string[] = [];
    if (!serviceId || PLACEHOLDER_VALUES.has(serviceId)) {
      missingKeys.push('NEXT_PUBLIC_EMAILJS_SERVICE_ID');
    }
    if (!templateId || PLACEHOLDER_VALUES.has(templateId)) {
      missingKeys.push('NEXT_PUBLIC_EMAILJS_TEMPLATE_ID');
    }
    if (!publicKey || PLACEHOLDER_VALUES.has(publicKey)) {
      missingKeys.push('NEXT_PUBLIC_EMAILJS_PUBLIC_KEY');
    }

    if (missingKeys.length > 0) {
      if (process.env.NODE_ENV === 'development') {
        console.warn(
          '[ContactForm] EmailJS cannot send because these env variables are missing or still set to placeholder values:',
          missingKeys.join(', '),
        );
      }
      setStatus('error');
      setFeedback(
        process.env.NODE_ENV === 'development'
          ? `EmailJS is using missing or placeholder values (${missingKeys.join(', ')}). Update .env.local with your real EmailJS IDs and restart the dev server.`
          : `Message delivery is temporarily unavailable. Please email us directly at ${siteData.contact.email}.`,
      );
      return;
    }

    isSubmittingRef.current = true;
    setStatus('submitting');
    setFeedback('');

    try {
      // Recipient is configured inside the EmailJS dashboard template, not from form data
      const templateParams = {
        name: trimmedName,
        email: trimmedEmail,
        subject: trimmedSubject,
        project_type: trimmedProjectType || 'General enquiry',
        message: trimmedMessage,
        reply_to: trimmedEmail,
      };

      const response = await emailjs.send(serviceId, templateId, templateParams, {
        publicKey,
      });

      if (response.status !== 200) {
        if (process.env.NODE_ENV === 'development') {
          console.warn('[ContactForm] Unexpected EmailJS status:', {
            status: response.status,
            text: response.text,
          });
        }
        setStatus('error');
        setFeedback(
          process.env.NODE_ENV === 'development'
            ? `EmailJS rejected the request (status ${response.status}: ${response.text || 'no details'}).`
            : `We couldn't send your message right now. Please email us directly at ${siteData.contact.email}.`,
        );
        return;
      }

      lastSubmittedRef.current = submissionSignature;
      setStatus('success');
      setFeedback(
        'Thank you for reaching out. Your enquiry has been sent to NEFFEX EDITZ.',
      );
      setValues(EMPTY);
      setErrors({});
    } catch (err: unknown) {
      const parsed = parseEmailJSError(err);

      if (process.env.NODE_ENV === 'development') {
        console.warn('[ContactForm] EmailJS send failed:', {
          status: parsed.status ?? 'network_or_client',
          detail: parsed.detail,
        });
      }

      setStatus('error');
      if (parsed.status === 429) {
        setFeedback(
          `Too many requests right now. Please wait a moment or email us directly at ${siteData.contact.email}.`,
        );
      } else if (process.env.NODE_ENV === 'development') {
        setFeedback(
          `EmailJS failed${parsed.status ? ` (HTTP ${parsed.status})` : ''}: ${parsed.detail}. Check your Service ID, Template ID, Public Key, and template variables.`,
        );
      } else {
        setFeedback(
          `We couldn't send your message right now. Please email us directly at ${siteData.contact.email}.`,
        );
      }
    } finally {
      isSubmittingRef.current = false;
    }
  };

  if (status === 'success') {
    return (
      <div className="card-surface p-8 md:p-10 text-center space-y-5" role="status">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-brand-bright/50 bg-brand/15 text-brand-soft">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-heading-tight text-2xl font-semibold text-text">
            Message sent
          </h2>
          <p className="mt-2 text-sm text-muted max-w-md mx-auto">
            {feedback}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setFeedback('');
          }}
          className="btn-secondary"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="card-surface p-6 md:p-8 space-y-6">
      {status === 'error' && feedback && (
        <div
          className="rounded-[12px] border border-brand-bright/50 bg-brand/10 p-4 flex items-start gap-3"
          role="alert"
        >
          <AlertCircle className="h-5 w-5 text-brand-soft shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2 text-sm text-text">
            <p>{feedback}</p>
            <a
              href={`${siteData.contact.emailHref}?subject=${encodeURIComponent(values.subject || 'Collaboration Enquiry')}`}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-brand-soft hover:text-text"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Email {siteData.contact.email}
            </a>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Honeypot spam protection */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-text mb-2">
              Full name <span className="text-brand-soft">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={values.fullName}
              onChange={(e) => setValues((v) => ({ ...v, fullName: e.target.value }))}
              onBlur={() => handleBlur('fullName')}
              placeholder="Your full name"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              className="w-full min-h-[48px] rounded-[12px] border border-line bg-surface px-4 text-sm text-text placeholder:text-muted/60"
            />
            {errors.fullName && (
              <p id="fullName-error" className="mt-1.5 text-xs text-brand-soft">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
              Email address <span className="text-brand-soft">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={values.email}
              onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
              onBlur={() => handleBlur('email')}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className="w-full min-h-[48px] rounded-[12px] border border-line bg-surface px-4 text-sm text-text placeholder:text-muted/60"
            />
            {errors.email && (
              <p id="email-error" className="mt-1.5 text-xs text-brand-soft">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-text mb-2">
              Subject <span className="text-brand-soft">*</span>
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              value={values.subject}
              onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
              onBlur={() => handleBlur('subject')}
              placeholder="e.g. YouTube edit enquiry"
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'subject-error' : undefined}
              className="w-full min-h-[48px] rounded-[12px] border border-line bg-surface px-4 text-sm text-text placeholder:text-muted/60"
            />
            {errors.subject && (
              <p id="subject-error" className="mt-1.5 text-xs text-brand-soft">
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="projectType" className="block text-sm font-medium text-text mb-2">
              Project type <span className="text-muted font-normal">(optional)</span>
            </label>
            <select
              id="projectType"
              name="projectType"
              value={values.projectType}
              onChange={(e) => setValues((v) => ({ ...v, projectType: e.target.value }))}
              className="w-full min-h-[48px] rounded-[12px] border border-line bg-surface px-4 text-sm text-text"
            >
              <option value="" className="bg-card text-muted">
                Select a project type
              </option>
              {PROJECT_TYPES.map((type) => (
                <option key={type} value={type} className="bg-card text-text">
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <label htmlFor="message" className="block text-sm font-medium text-text">
              Message <span className="text-brand-soft">*</span>
            </label>
            <span className="font-mono text-[11px] text-muted tabular-nums">
              {values.message.length} / 2000
            </span>
          </div>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={values.message}
            onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
            onBlur={() => handleBlur('message')}
            placeholder="Share your editing needs, preferred style, and timeline."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className="w-full rounded-[12px] border border-line bg-surface px-4 py-3 text-sm text-text placeholder:text-muted/60 resize-y"
          />
          {errors.message && (
            <p id="message-error" className="mt-1.5 text-xs text-brand-soft">
              {errors.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
}
