import React, { useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, Check, Copy, ArrowUpRight } from 'lucide-react';
import emailjs from '@emailjs/browser';
import toast, { Toaster } from 'react-hot-toast';

const EMAIL = 'uzomannanyere@gmail.com';

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(EMAIL).then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const loadingToast = toast.loading('Sending message...');

    emailjs
      .sendForm(
        'service_uptmr64',
        'template_gth5x7r',
        form.current!,
        'AJy3UPVEVe5k43JCf'
      )
      .then(
        () => {
          toast.dismiss(loadingToast);
          toast.success('Message sent successfully!', {
            duration: 4000,
            position: 'top-center',
            style: {
              background: '#4CAF50',
              color: '#fff',
              padding: '16px',
              borderRadius: '10px',
            },
            icon: '✉️',
          });
          form.current?.reset();
        },
        () => {
          toast.dismiss(loadingToast);
          toast.error('Failed to send message. Please try again.', {
            duration: 4000,
            position: 'top-center',
            style: {
              background: '#f44336',
              color: '#fff',
              padding: '16px',
              borderRadius: '10px',
            },
          });
        }
      );
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-canvas">
      <Toaster />
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12">
          {/* Left Editorial Contact Rail */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                04 / Contact
              </span>
              <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.06] text-ink">
                Have a product in mind? Let&apos;s build something{' '}
                <span className="font-serif italic font-normal text-accent">solid.</span>
              </h2>
              <p className="mt-5 text-sm sm:text-base text-ink-secondary leading-relaxed">
                Available for full-stack roles, freelance builds, and technical
                collaborations. Drop a message and I&apos;ll reply promptly.
              </p>

              <div className="mt-10 space-y-4 border-t border-hairline pt-8">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="inline-flex items-center gap-3 text-sm font-medium text-ink hover:text-accent transition-colors"
                  >
                    <Mail className="h-4 w-4 text-accent shrink-0" />
                    <span>{EMAIL}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded-full border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-secondary hover:border-ink/40 hover:text-ink transition-colors"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 text-sm text-ink-secondary">
                  <Phone className="h-4 w-4 text-accent shrink-0" />
                  <span>+2347019805051</span>
                </div>

                <div className="flex items-center gap-3 text-sm text-ink-secondary">
                  <MapPin className="h-4 w-4 text-accent shrink-0" />
                  <span>Imo, Nigeria</span>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-hairline flex items-center gap-6">
              <a
                href="https://github.com/erm111"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-accent transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/nnanyere-uzoma-004136203/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-accent transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Form Surface */}
          <div className="lg:col-span-7">
            <form
              ref={form}
              onSubmit={handleSubmit}
              className="rounded-2xl border border-hairline bg-surface p-6 sm:p-9 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="user_name"
                    placeholder="Ada Lovelace"
                    className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="user_email"
                    placeholder="ada@company.com"
                    className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project, timeline, or role..."
                  className="w-full rounded-xl border border-hairline bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 transition-colors resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="group w-full rounded-full bg-ink text-canvas px-6 py-3.5 text-sm font-medium tracking-wide hover:bg-accent hover:text-white active:scale-[0.99] transition-all flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
