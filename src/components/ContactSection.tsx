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
      <div className="flex flex-col gap-8 rounded-lg border border-[#3E4A3C] bg-[#171D16] p-6 md:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs font-medium text-[#67DF70]">~/contact</span>
            <h2 className="font-headline text-[28px] font-semibold leading-[34px] text-[#DDE5D8] md:text-[36px] md:leading-[44px]">
              Get in Touch
            </h2>
            <p className="max-w-prose text-[15px] leading-[24px] text-[#BDCAB8]">
              Open to software engineering internships, AI/ML collaborations, and technical discussions. Reach out directly through any channel below.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex w-fit items-center justify-center gap-2 rounded bg-[#67DF70] px-5 py-2.5 text-sm font-medium text-[#00390D] transition-opacity duration-150 hover:opacity-90"
          >
            <Download className="h-4 w-4" />
            <span>Download CV</span>
          </button>
        </div>

        {/* 4 Direct Channel Cards matching code.html */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`mailto:${PROFILE.email}`}
            className="flex flex-col gap-2 rounded-md border border-[#3E4A3C] bg-[#1B2119] p-6 transition-colors duration-150 hover:border-[#67DF70]"
          >
            <header className="flex items-center justify-between gap-2">
              <span className="text-[18px] font-semibold text-[#DDE5D8]">Email Me</span>
              <Mail className="h-5 w-5 text-[#67DF70]" aria-hidden="true" />
            </header>
            <p className="break-all font-mono text-xs text-[#BDCAB8]">{PROFILE.email}</p>
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-2 rounded-md border border-[#3E4A3C] bg-[#1B2119] p-6 transition-colors duration-150 hover:border-[#67DF70]"
          >
            <header className="flex items-center justify-between gap-2">
              <span className="text-[18px] font-semibold text-[#DDE5D8]">WhatsApp</span>
              <MessageSquare className="h-5 w-5 text-[#67DF70]" aria-hidden="true" />
            </header>
            <p className="font-mono text-xs text-[#BDCAB8]">{PROFILE.phone}</p>
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-2 rounded-md border border-[#3E4A3C] bg-[#1B2119] p-6 transition-colors duration-150 hover:border-[#7BD0FF]"
          >
            <header className="flex items-center justify-between gap-2">
              <span className="text-[18px] font-semibold text-[#DDE5D8]">LinkedIn</span>
              <ArrowUpRight className="h-5 w-5 text-[#7BD0FF]" aria-hidden="true" />
            </header>
            <p className="font-mono text-xs text-[#BDCAB8]">in/roshan-jagdesh</p>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col gap-2 rounded-md border border-[#3E4A3C] bg-[#1B2119] p-6 transition-colors duration-150 hover:border-[#CEBDFF]"
          >
            <header className="flex items-center justify-between gap-2">
              <span className="text-[18px] font-semibold text-[#DDE5D8]">GitHub</span>
              <Code2 className="h-5 w-5 text-[#CEBDFF]" aria-hidden="true" />
            </header>
            <p className="font-mono text-xs text-[#BDCAB8]">@{PROFILE.githubUsername}</p>
          </a>
        </div>

        {/* Validated Quick Message Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4 rounded-md border border-[#3E4A3C] bg-[#1B2119] p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium text-[#67DF70]">
              $ send-message --to {PROFILE.email}
            </span>
            <span className="font-mono text-[11px] text-[#879484]">Peshawar, Pakistan</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block font-mono text-xs text-[#BDCAB8]">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1 w-full rounded border border-[#3E4A3C] bg-[#091009] px-3 py-2 text-sm text-[#DDE5D8] placeholder:text-[#879484] focus:border-[#67DF70] focus:outline-none"
              />
              {errors.name && <p className="mt-1 font-mono text-xs text-[#FFB4AB]">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className="block font-mono text-xs text-[#BDCAB8]">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded border border-[#3E4A3C] bg-[#091009] px-3 py-2 text-sm text-[#DDE5D8] placeholder:text-[#879484] focus:border-[#67DF70] focus:outline-none"
              />
              {errors.email && <p className="mt-1 font-mono text-xs text-[#FFB4AB]">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block font-mono text-xs text-[#BDCAB8]">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              className="mt-1 w-full resize-y rounded border border-[#3E4A3C] bg-[#091009] px-3 py-2 text-sm text-[#DDE5D8] placeholder:text-[#879484] focus:border-[#67DF70] focus:outline-none"
            />
            {errors.message && <p className="mt-1 font-mono text-xs text-[#FFB4AB]">{errors.message}</p>}
          </div>

          {status.type !== 'idle' && status.text && (
            <p
              role="status"
              className={`rounded border px-3 py-2 font-mono text-xs ${
                status.type === 'error'
                  ? 'border-[#FFB4AB]/40 bg-[#93000A]/30 text-[#FFB4AB]'
                  : 'border-[#67DF70]/40 bg-[#252C24] text-[#67DF70]'
              }`}
            >
              {status.text}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="inline-flex items-center gap-2 rounded bg-[#67DF70] px-4 py-2 text-xs font-medium text-[#00390D] transition-opacity hover:opacity-90 disabled:opacity-60"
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
