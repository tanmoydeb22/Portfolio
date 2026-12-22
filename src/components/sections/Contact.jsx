import { useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Loader2, Send } from 'lucide-react';
import { CONTACT_DATA } from '../../data/data';
import { useLanguage } from '../../context/LanguageContext';
import MagneticButton from '../ui/MagneticButton';
import SplitText from '../ui/SplitText';

const INITIAL_FORM = {
  name: '',
  email: '',
  topic: '',
  message: '',
  botcheck: '',
};

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

function buildGmailComposeHref({ name, email, topic, message }) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: CONTACT_DATA.email,
  });

  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanTopic = topic.trim();
  const cleanMessage = message.trim();

  if (cleanTopic || cleanName) {
    params.set(
      'su',
      cleanTopic
        ? `[Portfolio] ${cleanTopic}${cleanName ? ` — ${cleanName}` : ''}`
        : `[Portfolio Inquiry] From ${cleanName}`
    );
  }

  if (cleanMessage || cleanName || cleanEmail) {
    const bodyLines = [
      ...(cleanMessage ? [cleanMessage, ''] : []),
      ...(cleanName || cleanEmail
        ? [
            '---',
            ...(cleanName ? [`From: ${cleanName}`] : []),
            ...(cleanEmail ? [`Reply-To: ${cleanEmail}`] : []),
          ]
        : []),
    ];
    params.set('body', bodyLines.join('\n'));
  }

  return `https://mail.google.com/mail/?${params.toString()}`;
}

export default function Contact({ onNotify }) {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'sent' | 'error'
  const [submitError, setSubmitError] = useState('');
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const gmailHref = buildGmailComposeHref(form);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_DATA.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    onNotify?.(t(CONTACT_DATA.copiedToast));
    window.setTimeout(() => setCopied(false), 2600);
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = 'Please share a brief note (at least 12 characters).';
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const validationErrors = validate();
    setErrors(validationErrors);
    setSubmitError('');

    if (Object.keys(validationErrors).length > 0) {
      if (validationErrors.name) nameRef.current?.focus();
      else if (validationErrors.email) emailRef.current?.focus();
      else if (validationErrors.message) messageRef.current?.focus();
      return;
    }

    // Silently ignore honeypot bot submissions
    if (form.botcheck) {
      setStatus('sent');
      setForm(INITIAL_FORM);
      return;
    }

    const cleanName = form.name.trim();
    const cleanEmail = form.email.trim();
    const cleanTopic = form.topic.trim();
    const cleanMessage = form.message.trim();
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || CONTACT_DATA.web3formsKey;

    setStatus('sending');

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: cleanTopic
            ? `[Portfolio] ${cleanTopic} — ${cleanName}`
            : `[Portfolio Inquiry] From ${cleanName}`,
          from_name: cleanName,
          name: cleanName,
          email: cleanEmail,
          replyto: cleanEmail,
          topic: cleanTopic || 'General Inquiry',
          message: cleanMessage,
          botcheck: false,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Submission failed');
      }

      setStatus('sent');
      setForm(INITIAL_FORM);
      onNotify?.(t(CONTACT_DATA.formSuccessToast));
      window.setTimeout(() => setStatus('idle'), 4500);
    } catch {
      setStatus('error');
      setSubmitError(t(CONTACT_DATA.formErrorMessage));
    }
  };

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }));
    }
    if (submitError) {
      setSubmitError('');
      setStatus('idle');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-pad relative z-10 border-t border-[#EDEAE3]/14"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section header rail */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#EDEAE3]/14 pb-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-label text-xs tracking-[0.18em] text-[#FFB347]">
              {CONTACT_DATA.sectionIndex}
            </span>
            <span className="h-[1px] w-8 bg-[#EDEAE3]/26" aria-hidden="true" />
            <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#B8B4AA]">
              {t(CONTACT_DATA.sectionLabel)}
            </p>
          </div>
          <span className="hidden font-mono-label text-xs uppercase tracking-[0.14em] text-[#9E9A90] sm:inline">
            DIRECT DISPATCH · BANGLADESH
          </span>
        </div>

        <div className="max-w-4xl">
          <SplitText
            id="contact-heading"
            as="h2"
            text={t(CONTACT_DATA.heading)}
            className={
              lang === 'bn'
                ? 'font-bangla text-[clamp(1.9rem,4.2vw,3.4rem)] font-semibold leading-[1.18] text-[#EDEAE3]'
                : 'font-editorial text-[clamp(2.1rem,4.6vw,4.1rem)] leading-[1.06] tracking-[-0.015em] text-[#EDEAE3]'
            }
          />
        </div>

        {/* Giant magnetic email centerpiece */}
        <div className="my-10 border-y border-[#EDEAE3]/16 py-8 sm:my-14 sm:py-12">
          <div className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-2 font-mono-label text-xs uppercase tracking-[0.14em] text-[#B8B4AA]">
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#FFB347]" aria-hidden="true" />
                  <span className="text-[#FFB347]">COPIED TO CLIPBOARD</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#FFB347]" aria-hidden="true" />
                  <span>{t(CONTACT_DATA.copyHint)}</span>
                </>
              )}
            </div>

            <MagneticButton
              type="button"
              strength={0.14}
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${CONTACT_DATA.email} to clipboard`}
              data-cursor={copied ? 'Copied' : 'Copy'}
              className="group max-w-full break-words text-left font-display text-[clamp(1.22rem,5.4vw,4.4rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#EDEAE3] transition-colors duration-200 hover:text-[#FFB347]"
            >
              <span className="border-b border-transparent pb-1 transition-colors duration-200 group-hover:border-[#FFB347]">
                {CONTACT_DATA.email}
              </span>
            </MagneticButton>
          </div>
        </div>

        {/* Asymmetric 2-column split: Validated form + Social directory */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left 7 columns: Validated Editorial Form */}
          <div className="lg:col-span-7">
            <h3 className="mb-7 font-mono-label text-xs uppercase tracking-[0.16em] text-[#B8B4AA]">
              SEND A BRIEF
            </h3>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Hidden honeypot field for spam protection */}
              <input
                type="text"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form.botcheck}
                onChange={(e) => updateField('botcheck', e.target.value)}
                className="hidden"
              />
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-label text-xs uppercase tracking-[0.14em] text-[#B8B4AA]"
                  >
                    Name *
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    placeholder="Your name or organization"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    className="mt-2 w-full border-b border-[#EDEAE3]/24 bg-transparent pb-3 text-base text-[#EDEAE3] placeholder:text-[#8F8B82] transition-colors focus:border-[#FFB347]"
                  />
                  {errors.name && (
                    <p
                      id="err-name"
                      role="alert"
                      className="mt-2 font-mono-label text-xs text-[#FFB347]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-label text-xs uppercase tracking-[0.14em] text-[#B8B4AA]"
                  >
                    Email *
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    className="mt-2 w-full border-b border-[#EDEAE3]/24 bg-transparent pb-3 text-base text-[#EDEAE3] placeholder:text-[#8F8B82] transition-colors focus:border-[#FFB347]"
                  />
                  {errors.email && (
                    <p
                      id="err-email"
                      role="alert"
                      className="mt-2 font-mono-label text-xs text-[#FFB347]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block font-mono-label text-xs uppercase tracking-[0.14em] text-[#B8B4AA]"
                >
                  Topic (Optional)
                </label>
                <input
                  id="contact-topic"
                  name="topic"
                  type="text"
                  value={form.topic}
                  onChange={(e) => updateField('topic', e.target.value)}
                  placeholder="Data Science / ML internship, data analysis, or research project"
                  className="mt-2 w-full border-b border-[#EDEAE3]/24 bg-transparent pb-3 text-base text-[#EDEAE3] placeholder:text-[#8F8B82] transition-colors focus:border-[#FFB347]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-label text-xs uppercase tracking-[0.14em] text-[#B8B4AA]"
                >
                  Message *
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  placeholder="Share context about the role, project scope, or timeline..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                  className="mt-2 w-full resize-none border-b border-[#EDEAE3]/24 bg-transparent pb-3 text-base text-[#EDEAE3] placeholder:text-[#8F8B82] transition-colors focus:border-[#FFB347]"
                />
                {errors.message && (
                  <p
                    id="err-message"
                    role="alert"
                    className="mt-2 font-mono-label text-xs text-[#FFB347]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="border border-[#FFB347]/45 bg-[#FFB347]/10 px-4 py-3 font-mono-label text-xs leading-relaxed text-[#FFB347]"
                >
                  {submitError}
                </p>
              )}

              <div className="flex flex-col items-stretch gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <MagneticButton
                  type="submit"
                  disabled={status === 'sending'}
                  aria-busy={status === 'sending'}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#FFB347] px-7 py-3.5 font-mono-label text-xs font-medium uppercase tracking-[0.16em] text-[#0A0A0C] transition-colors duration-200 hover:bg-[#FFC46B] disabled:cursor-not-allowed disabled:opacity-75"
                >
                  <span>
                    {status === 'sending'
                      ? lang === 'bn'
                        ? 'পাঠানো হচ্ছে...'
                        : 'Sending...'
                      : status === 'sent'
                      ? lang === 'bn'
                        ? 'বার্তা পাঠানো হয়েছে'
                        : 'Message Sent'
                      : lang === 'bn'
                      ? 'বার্তা পাঠান'
                      : 'Send Message'}
                  </span>
                  {status === 'sending' ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : status === 'sent' ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                </MagneticButton>

                <a
                  href={gmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Compose an email to Tanmoy in Gmail (opens in new tab)"
                  className="inline-flex min-h-[44px] items-center justify-center font-mono-label text-xs uppercase tracking-[0.14em] text-[#B8B4AA] transition-colors hover:text-[#EDEAE3] sm:justify-start"
                >
                  {lang === 'bn' ? 'অথবা Gmail-এ লিখুন ↗' : 'Or compose in Gmail ↗'}
                </a>
              </div>
            </form>
          </div>

          {/* Right 5 columns: Social Directory */}
          <div className="lg:col-span-5">
            <h3 className="mb-7 font-mono-label text-xs uppercase tracking-[0.16em] text-[#B8B4AA]">
              CHANNELS &amp; PROFILES
            </h3>

            <ul className="border-t border-[#EDEAE3]/16">
              {CONTACT_DATA.socials.map((item) => (
                <li key={item.name} className="border-b border-[#EDEAE3]/14">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.name}: ${item.handle} (opens in new tab)`}
                    data-cursor="Open"
                    className="group flex items-center justify-between gap-4 py-4 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-lg font-semibold text-[#EDEAE3] transition-colors duration-200 group-hover:text-[#FFB347]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 truncate font-mono-label text-xs text-[#9E9A90]">
                        {item.handle}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#EDEAE3]/18 text-[#B8B4AA] transition-all duration-200 group-hover:border-[#FFB347] group-hover:bg-[#FFB347] group-hover:text-[#0A0A0C]"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
