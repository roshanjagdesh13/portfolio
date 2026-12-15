import { useState, type FormEvent } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { PROFILE } from "../data/profile";

interface ContactSectionProps {
  onOpenCv: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ onOpenCv }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<{
    type: "idle" | "submitting" | "sent" | "mailto" | "error";
    text?: string;
  }>({
    type: "idle",
  });

  const whatsappHref = `https://wa.me/${PROFILE.phone.replace(/[^\d]/g, "")}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = "Please enter a valid email.";
    if (message.trim().length < 10)
      next.message = "Please enter at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
    if (endpoint) {
      setStatus({ type: "submitting" });
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setStatus({ type: "sent", text: "Message sent successfully." });
        setName("");
        setEmail("");
        setMessage("");
        return;
      } catch {
        setStatus({
          type: "error",
          text: `Failed to submit. Please email ${PROFILE.email} directly.`,
        });
        return;
      }
    }

    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `[Portfolio] Message from ${name.trim()}`,
    )}&body=${encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`)}`;
    setStatus({
      type: "mailto",
      text: `Finish sending in your email app or write directly to ${PROFILE.email}.`,
    });
  };

  return (
    <section id="contact" className="split">
      <div data-reveal>
        <small>Contact</small>
        <h2>Let's talk.</h2>
        <p>
          Hiring for an internship or remote software role? I’d love to hear
          from you. I’m also available to collaborate on meaningful software
          projects, including full-stack and machine learning work.
        </p>
        <a href={"mailto:" + PROFILE.email}>
          {PROFILE.email} <ArrowUpRight />
        </a>
        <br />
        <a href={whatsappHref}>
          WhatsApp · {PROFILE.phone} <ArrowUpRight />
        </a>
        <br />
        <button className="outline" onClick={onOpenCv}>
          Preview CV
        </button>
      </div>
      <form data-reveal onSubmit={handleSubmit} noValidate>
        <label>
          Name
          <input
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          {errors.name}
        </label>
        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {errors.email}
        </label>
        <label>
          Message
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          {errors.message}
        </label>
        <button className="primary" disabled={status.type === "submitting"}>
          {import.meta.env.VITE_CONTACT_ENDPOINT?.trim()
            ? "Send message"
            : "Open email draft"}{" "}
          <Send />
        </button>
        <div role="status">
          {Object.values(errors).length
            ? "Check the highlighted fields."
            : status.text}
        </div>
      </form>
    </section>
  );
}
