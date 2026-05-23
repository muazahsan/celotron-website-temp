"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Mail, MapPin, CheckCircle2 } from "lucide-react";

const INQUIRY_TYPES = ["Partnership", "Research Collaboration", "Investor", "Institutional Outreach", "General Inquiry"];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", organization: "", type: INQUIRY_TYPES[0], message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", organization: "", type: INQUIRY_TYPES[0], message: "" });
    }, 4000);
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-white border-b border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <ScrollReveal>
            <div className="inline-flex font-mono text-[10px] font-bold text-[var(--lab-blue)] tracking-[0.15em] bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] px-2 py-0.5 mb-4">
              GET IN TOUCH
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-medium tracking-[-0.03em] text-[var(--text-primary)] mb-4">
              Contact
            </h1>
            <p className="text-[clamp(14px,1.5vw,16px)] text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Reach out for partnerships, research collaborations, investor inquiries,
              or institutional outreach.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Form + Info */}
      <section className="bg-[var(--bg-cleanroom)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Form */}
          <div className="lg:col-span-8">
            <ScrollReveal>
              <div className="bg-white border border-[var(--border-sterile)] p-6 sm:p-8">
                {submitted ? (
                  <div className="py-16 flex flex-col items-center justify-center text-center gap-4">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                    <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                      Inquiry Received
                    </h2>
                    <p className="text-[14px] text-[var(--text-secondary)] max-w-md">
                      Thank you for your interest. Our team will review your inquiry and
                      respond within 2 business days.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="font-mono text-[11px] text-[var(--text-muted)] block mb-1.5">
                          FULL NAME *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                          className="sterile-input"
                          placeholder="Dr. Jane Doe"
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[11px] text-[var(--text-muted)] block mb-1.5">
                          EMAIL *
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                          className="sterile-input"
                          placeholder="jane@university.edu"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="font-mono text-[11px] text-[var(--text-muted)] block mb-1.5">
                          ORGANIZATION
                        </label>
                        <input
                          type="text"
                          value={form.organization}
                          onChange={(e) => setForm((p) => ({ ...p, organization: e.target.value }))}
                          className="sterile-input"
                          placeholder="University / Hospital / Company"
                        />
                      </div>
                      <div>
                        <label className="font-mono text-[11px] text-[var(--text-muted)] block mb-1.5">
                          INQUIRY TYPE
                        </label>
                        <select
                          value={form.type}
                          onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
                          className="sterile-select"
                        >
                          {INQUIRY_TYPES.map((t) => (
                            <option key={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="font-mono text-[11px] text-[var(--text-muted)] block mb-1.5">
                        MESSAGE *
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                        className="sterile-input resize-none"
                        placeholder="Describe your inquiry, collaboration interest, or research requirements..."
                      />
                    </div>
                    <button type="submit" className="sterile-btn self-start">
                      SUBMIT INQUIRY
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <ScrollReveal delay={0.1}>
              <div className="bg-white border border-[var(--border-sterile)] p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[var(--lab-blue)]" />
                  <h3 className="font-mono text-[12px] font-bold text-[var(--text-primary)] tracking-wider">
                    HEADQUARTERS
                  </h3>
                </div>
                <div className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                  Celutron Innovations Pvt. Ltd.<br />
                  Crescent Innovation & Incubation Council (CIIC)<br />
                  Chennai, Tamil Nadu, India
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <div className="bg-white border border-[var(--border-sterile)] p-6 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[var(--lab-blue)]" />
                  <h3 className="font-mono text-[12px] font-bold text-[var(--text-primary)] tracking-wider">
                    INQUIRIES
                  </h3>
                </div>
                <div className="text-[13px] text-[var(--text-secondary)] flex flex-col gap-1">
                  <span>Partnerships: partners@celutron.life</span>
                  <span>Research: research@celutron.life</span>
                  <span>Investors: invest@celutron.life</span>
                  <span>General: info@celutron.life</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
