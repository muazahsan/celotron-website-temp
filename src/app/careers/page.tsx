"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CAREER_POSITIONS } from "@/lib/constants";
import { Briefcase, UploadCloud, CheckCircle2 } from "lucide-react";

export default function CareersPage() {
  const [form, setForm] = useState({ name: "", email: "", role: CAREER_POSITIONS[0].title as string, message: "", resumeUploaded: false });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", role: CAREER_POSITIONS[0].title, message: "", resumeUploaded: false });
    }, 3000);
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-white border-b border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <ScrollReveal>
            <div className="inline-flex font-mono text-[10px] font-bold text-[var(--lab-blue)] tracking-[0.15em] bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] px-2 py-0.5 mb-4">
              JOIN OUR TEAM
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-medium tracking-[-0.03em] text-[var(--text-primary)] mb-4">
              Careers
            </h1>
            <p className="text-[clamp(14px,1.5vw,16px)] text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              We are actively recruiting clinical validation specialists in Chennai to coordinate
              CDSCO ethics documentation and advance regenerative medicine research.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Listings + Form */}
      <section className="bg-[var(--bg-cleanroom)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Job Listings */}
          <div className="lg:col-span-7">
            <ScrollReveal>
              <div className="bg-white border border-[var(--border-sterile)] p-6 flex flex-col gap-6">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-[var(--lab-blue)]" />
                  <h2 className="font-display text-[clamp(1.2rem,2vw,1.6rem)] font-medium text-[var(--text-primary)]">
                    Chennai R&D Careers
                  </h2>
                </div>
                <div className="flex flex-col gap-5">
                  {CAREER_POSITIONS.map((pos, i) => (
                    <div key={pos.title} className={`border-l-2 pl-4 ${i === 0 ? "border-[var(--lab-blue)]" : "border-[var(--border-sterile-dark)]"}`}>
                      <h3 className="font-display text-[14px] font-semibold text-[var(--text-primary)]">
                        {pos.title}
                      </h3>
                      <div className="font-mono text-[10px] text-[var(--text-muted)] tracking-wider mt-0.5">
                        {pos.location} / {pos.department} / {pos.type}
                      </div>
                      <p className="text-[13px] text-[var(--text-secondary)] mt-2 leading-relaxed">
                        {pos.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Application Form */}
          <div className="lg:col-span-5">
            <ScrollReveal delay={0.1}>
              <div className="bg-white border border-[var(--border-sterile)] p-6 flex flex-col">
                <h3 className="font-display text-[16px] font-semibold text-[var(--text-primary)] mb-1">
                  Apply for Operations
                </h3>
                <p className="text-[12px] text-[var(--text-muted)] mb-5">
                  Submit credentials to participate in Celutron&apos;s pre-clinical research networks.
                </p>

                {submitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 p-8 flex flex-col items-center justify-center text-center gap-3">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                    <h4 className="font-bold text-emerald-800">APPLICATION COMPLETED</h4>
                    <p className="font-mono text-[10px] text-emerald-600">
                      ID: CLT-REC-{Math.floor(10000 + Math.random() * 90000)}
                    </p>
                    <p className="text-[12px] text-[var(--text-secondary)]">
                      Our R&D team will review and connect within 48 business hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 font-mono text-[11px]">
                    <div>
                      <label className="text-[var(--text-muted)] block mb-1">APPLICANT NAME</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Dr. Anand Iyer"
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        className="sterile-input font-mono text-[11px]"
                      />
                    </div>
                    <div>
                      <label className="text-[var(--text-muted)] block mb-1">EMAIL ADDRESS</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. anand@celutron.life"
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        className="sterile-input font-mono text-[11px]"
                      />
                    </div>
                    <div>
                      <label className="text-[var(--text-muted)] block mb-1">TARGET ROLE</label>
                      <select
                        value={form.role}
                        onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                        className="sterile-select font-mono text-[11px]"
                      >
                        {CAREER_POSITIONS.map((p) => (
                          <option key={p.title}>{p.title}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-[var(--text-muted)] block mb-1">MESSAGE (OPTIONAL)</label>
                      <textarea
                        rows={2}
                        placeholder="CDSCO compliance experience..."
                        value={form.message}
                        onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                        className="sterile-input font-mono text-[11px] resize-none"
                      />
                    </div>
                    <div
                      className="border border-dashed border-[var(--border-sterile-dark)] p-3 text-center flex flex-col items-center gap-1.5 cursor-pointer hover:bg-[var(--bg-cleanroom)] transition-colors"
                      onClick={() => setForm((p) => ({ ...p, resumeUploaded: true }))}
                    >
                      <UploadCloud className="w-5 h-5 text-[var(--text-muted)]" />
                      <span className="text-[10px] text-[var(--text-muted)]">
                        {form.resumeUploaded ? "Resume_uploaded.pdf (UPLOADED)" : "UPLOAD RESUME (PDF/DOCX)"}
                      </span>
                    </div>
                    <button type="submit" className="sterile-btn w-full mt-1 font-bold">
                      SUBMIT APPLICATION
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
