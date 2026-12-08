import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { personalInfo } from "../../data/mock";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Linkedin,
  Github,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { useToast } from "../../hooks/use-toast";
import { useInView } from "../../hooks/useInView";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { fadeUp } from "../../lib/motion";
import { copyText } from "../../lib/clipboard";
import { ContactSkeleton } from "./SectionSkeletons";

// ─── EmailJS Config ────────────────────────────────────────────────────────────
// Values come from .env.local (see .env.example). Missing keys are surfaced as a
// visible error in the UI rather than a silent no-op submit.
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const EMAILJS_CONFIGURED = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
);
// ──────────────────────────────────────────────────────────────────────────────

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

const FIELD_STYLES =
  "bg-brand-surface/30 border-brand-border/50 text-brand-fg placeholder:text-brand-muted/50 focus:border-brand-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 focus-visible:ring-offset-0 rounded-none h-11";

const LABEL_STYLES =
  "font-mono text-brand-muted text-[10px] font-medium uppercase tracking-[0.16em] block mb-2";

const Contact = () => {
  const { toast } = useToast();
  const formRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [sectionRef, inView] = useInView({ forceVisible: reducedMotion });
  const motion = (delay) => fadeUp(inView, delay, reducedMotion);

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  if (!inView) return <ContactSkeleton ref={sectionRef} />;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!EMAILJS_CONFIGURED) {
      toast({
        title: "Contact form is not configured",
        description: `EmailJS keys are missing from .env.local. Please email ${personalInfo.email} directly.`,
        variant: "destructive",
      });
      return;
    }

    setSending(true);

    emailjs
      .sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        toast({
          title: "Message sent",
          description: "Thanks for reaching out. I'll get back to you soon.",
        });
        setFormData(EMPTY_FORM);
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        toast({
          title: "Failed to send message",
          description: "Something went wrong. Please try emailing me directly.",
          variant: "destructive",
        });
      })
      .finally(() => {
        setSending(false);
      });
  };

  const copyValue = (value, label) => {
    copyText(value)
      .then(() => {
        setCopiedField(label);
        window.setTimeout(() => setCopiedField(null), 1600);
      })
      .catch((error) => {
        // Surface the failure instead of silently doing nothing — a button that
        // appears to work but copies nothing is worse than a visible error.
        console.error("Clipboard write failed:", error);
        toast({
          title: `Could not copy ${label.toLowerCase()}`,
          description: `Copy manually: ${value}`,
          variant: "destructive",
        });
      });
  };

  const contactDetails = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      copyable: true,
    },
    {
      icon: Phone,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      copyable: true,
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
      href: null,
      copyable: false,
    },
  ];

  const socials = [
    { icon: Linkedin, label: "LinkedIn", href: personalInfo.linkedin },
    { icon: Github, label: "GitHub", href: personalInfo.github },
  ];

  return (
    <section id="contact" className="bg-brand-bg py-20 md:py-28">
      <div ref={sectionRef} className="max-w-[87.5rem] mx-auto px-6 sm:px-10">
        {/* Section label */}
        <div style={motion(0)} className="flex items-center gap-4 mb-10 md:mb-12">
          <span className="font-mono text-brand-muted text-[11px] font-medium uppercase tracking-[0.2em]">
            06 / Contact
          </span>
          <div className="h-px flex-1 bg-brand-border/50" />
        </div>

        <h2
          className="text-brand-fg font-black text-3xl sm:text-4xl md:text-5xl leading-tight mb-10 md:mb-14 uppercase"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            ...motion(80),
          }}
        >
          Get In <span className="text-brand-accent">Touch</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact info */}
          <div style={motion(160)}>
            <p
              className="text-brand-muted text-base md:text-lg leading-relaxed mb-8"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Have a project in mind or want to collaborate? Feel free to reach
              out. I'm always open to discussing new opportunities.
            </p>

            <div className="flex flex-col gap-3 mb-8">
              {contactDetails.map((item) => (
                <div key={item.label} className="group flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-none bg-brand-border/40 flex items-center justify-center shrink-0">
                    <item.icon size={17} className="text-brand-accent" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className={LABEL_STYLES + " mb-0.5"}>{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="inline-flex min-h-[24px] items-center text-brand-fg text-sm font-medium hover:text-brand-accent transition-colors duration-instant ease-token focus-ring max-w-full truncate"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span
                        className="text-brand-fg text-sm font-medium block truncate"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {item.value}
                      </span>
                    )}
                  </div>

                  {/* Copy button — a small, quiet affordance that saves the "select
                      the text, drag, ctrl-C" dance on a phone. */}
                  {item.copyable && (
                    <button
                      type="button"
                      onClick={() => copyValue(item.value, item.label)}
                      className="shrink-0 p-2 text-brand-muted/60 hover:text-brand-accent transition-colors duration-instant ease-token focus-ring"
                      aria-label={`Copy ${item.label.toLowerCase()}`}
                    >
                      {copiedField === item.label ? (
                        <Check size={14} className="text-brand-accent" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex flex-wrap gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-4 py-2.5 rounded-none border border-brand-border bg-brand-surface/20 hover:border-brand-primary/40 hover:bg-brand-border/30 transition-colors duration-enter ease-token focus-ring"
                >
                  <s.icon size={16} className="text-brand-accent" />
                  <span
                    className="text-brand-muted text-xs font-medium group-hover:text-brand-fg transition-colors duration-instant ease-token"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {s.label}
                  </span>
                  <ArrowUpRight
                    size={12}
                    className="text-brand-muted opacity-0 group-hover:opacity-100 transition-opacity duration-enter"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            style={motion(280)}
            className="flex flex-col gap-4"
            noValidate={false}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                {/* Every input has an explicit id and the label points at it, so
                    screen readers announce "Name, edit text" instead of silence. */}
                <label htmlFor="contact-name" className={LABEL_STYLES}>
                  Name
                </label>
                <Input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className={FIELD_STYLES}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className={LABEL_STYLES}>
                  Email
                </label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className={FIELD_STYLES}
                  style={{ fontFamily: "'Inter', sans-serif" }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className={LABEL_STYLES}>
                Subject
              </label>
              <Input
                id="contact-subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="Project inquiry"
                className={FIELD_STYLES}
                style={{ fontFamily: "'Inter', sans-serif" }}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className={LABEL_STYLES}>
                Message
              </label>
              <Textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell me about your project..."
                rows={5}
                className={FIELD_STYLES + " h-auto resize-none py-3"}
                style={{ fontFamily: "'Inter', sans-serif" }}
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center justify-center gap-2 bg-brand-primary text-brand-bg font-semibold text-sm px-7 py-3.5 rounded-none hover:bg-brand-hover active:scale-[0.98] transition-colors duration-enter ease-token uppercase tracking-tight disabled:opacity-50 disabled:cursor-not-allowed self-start focus-ring"
              style={{
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "-0.04em",
              }}
            >
              {sending ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4 text-brand-bg"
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
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send size={16} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
