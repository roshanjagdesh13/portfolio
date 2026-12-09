import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Code2, Download, Mail, MessageSquare, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface ContactSectionProps {
  onOpenCv: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ onOpenCv }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{ type: 'idle' | 'submitting' | 'sent' | 'mailto' | 'error'; text?: string }>({
    type: 'idle',
  });

  const whatsappHref = `https://wa.me/${PROFILE.phone.replace(/[^\d]/g, '')}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email.';
    if (message.trim().length < 10) next.message = 'Please enter at least 10 characters.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
    if (endpoint) {
      setStatus({ type: 'submitting' });
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setStatus({ type: 'sent', text: 'Message sent successfully.' });
        setName('');
        setEmail('');
        setMessage('');
        return;
      } catch {
        setStatus({ type: 'error', text: `Failed to submit. Please email ${PROFILE.email} directly.` });
        return;
      }
    }

    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `[Portfolio] Message from ${name.trim()}`,
    )}&body=${encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`)}`;
    setStatus({ type: 'mailto', text: `Opened your email client addressed to ${PROFILE.email}.` });
  };

  return (
    <section id="contact" className="py-12 md:py-20">
      <div className="flex flex-col gap-8 rounded-lg border border-[#2E2E36] bg-[#141417] p-6 md:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs font-medium text-[#D6C4A1]">~/contact</span>
            <h2 className="font-headline text-[28px] font-semibold leading-[34px] text-[#F2EFE9] md:text-[36px] md:leading-[44px]">
              Get in Touch
            </h2>
            <p className="max-w-prose text-[15px] leading-[24px] text-[#ACA9A2]">
              Open to software engineering internships, AI/ML collaborations, and technical discussions. Reach out directly through any channel below.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex w-fit items-center justify-center gap-2 rounded bg-[#D6C4A1] px-5 py-2.5 text-sm font-medium text-[#12100C] transition-colors duration-150 hover:bg-[#E5D6B8]"
          >
            <Download className="h-4 w-4" />
            <span>Download CV</span>
          </button>
        </div>

        {/* 4 Direct Channel Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex flex-col gap-2 rounded-md border border-[#2E2E36] bg-[#18181C] p-6 transition-colors duration-150 hover:border-[#D6C4A1]"
          >
            <header className="flex items-center justify-between gap-2">
              <span className="text-[18px] font-semibold text-[#F2EFE9]">Email Me</span>
              <Mail className="h-5 w-5 text-[#D6C4A1]" aria-hidden="true" />
            </header>
            <p className="break-all font-mono text-xs text-[#ACA9A2]">{PROFILE.email}</p>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-2 rounded-md border border-[#2E2E36] bg-[#18181C] p-6 transition-colors duration-150 hover:border-[#D6C4A1]"
          >
            <header className="flex items-center justify-between gap-2">
              <span className="text-[18px] font-semibold text-[#F2EFE9]">WhatsApp</span>
              <MessageSquare className="h-5 w-5 text-[#D6C4A1]" aria-hidden="true" />
            </header>
            <p className="font-mono text-xs text-[#ACA9A2]">{PROFILE.phone}</p>
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-2 rounded-md border border-[#2E2E36] bg-[#18181C] p-6 transition-colors duration-150 hover:border-[#D6C4A1]"
          >
            <header className="flex items-center justify-between gap-2">
              <span className="text-[18px] font-semibold text-[#F2EFE9]">LinkedIn</span>
              <ArrowUpRight className="h-5 w-5 text-[#D6C4A1]" aria-hidden="true" />
            </header>
            <p className="font-mono text-xs text-[#ACA9A2]">in/roshan-jagdesh</p>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-2 rounded-md border border-[#2E2E36] bg-[#18181C] p-6 transition-colors duration-150 hover:border-[#D6C4A1]"
          >
            <header className="flex items-center justify-between gap-2">
              <span className="text-[18px] font-semibold text-[#F2EFE9]">GitHub</span>
              <Code2 className="h-5 w-5 text-[#D6C4A1]" aria-hidden="true" />
            </header>
            <p className="font-mono text-xs text-[#ACA9A2]">@{PROFILE.githubUsername}</p>
          </a>
        </div>

        {/* Validated Quick Message Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4 rounded-md border border-[#2E2E36] bg-[#18181C] p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium text-[#D6C4A1]">
              $ send-message --to {PROFILE.email}
            </span>
            <span className="font-mono text-[11px] text-[#7A7770]">Peshawar, Pakistan</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block font-mono text-xs text-[#ACA9A2]">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1 w-full rounded border border-[#2E2E36] bg-[#09090B] px-3 py-2 text-sm text-[#F2EFE9] placeholder:text-[#7A7770] focus:border-[#D6C4A1] focus:outline-none"
              />
              {errors.name && <p className="mt-1 font-mono text-xs text-[#D6C4A1]">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className="block font-mono text-xs text-[#ACA9A2]">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded border border-[#2E2E36] bg-[#09090B] px-3 py-2 text-sm text-[#F2EFE9] placeholder:text-[#7A7770] focus:border-[#D6C4A1] focus:outline-none"
              />
              {errors.email && <p className="mt-1 font-mono text-xs text-[#D6C4A1]">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block font-mono text-xs text-[#ACA9A2]">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              className="mt-1 w-full resize-y rounded border border-[#2E2E36] bg-[#09090B] px-3 py-2 text-sm text-[#F2EFE9] placeholder:text-[#7A7770] focus:border-[#D6C4A1] focus:outline-none"
            />
            {errors.message && <p className="mt-1 font-mono text-xs text-[#D6C4A1]">{errors.message}</p>}
          </div>

          {status.type !== 'idle' && status.text && (
            <p
              role="status"
              className="rounded border border-[#D6C4A1]/40 bg-[#202026] px-3 py-2 font-mono text-xs text-[#D6C4A1]"
            >
              {status.text}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="inline-flex items-center gap-2 rounded bg-[#D6C4A1] px-4 py-2 text-xs font-medium text-[#12100C] transition-colors hover:bg-[#E5D6B8] disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{status.type === 'submitting' ? 'Sending…' : 'Send Message'}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
