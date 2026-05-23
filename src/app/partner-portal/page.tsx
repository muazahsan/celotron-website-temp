import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Lock, FileText, Database, Shield, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Partner Portal",
  description: "Celutron Partner Portal — secure research data access, documentation sharing, and institutional collaboration tools. Coming soon.",
};

const FEATURES = [
  { icon: <Lock className="w-5 h-5" />, title: "Secure Uploads", desc: "Encrypted document exchange for research data and clinical validation records." },
  { icon: <Database className="w-5 h-5" />, title: "Research Data", desc: "Centralized access to experimental datasets, calibration logs, and batch records." },
  { icon: <FileText className="w-5 h-5" />, title: "Documentation", desc: "SOPs, regulatory filings, compliance certificates, and quality management documents." },
  { icon: <Shield className="w-5 h-5" />, title: "Validation Records", desc: "GLP/GMP validation data, audit trails, and equipment calibration histories." },
  { icon: <Users className="w-5 h-5" />, title: "Institutional Access", desc: "Role-based portal access for partner universities, hospitals, and research organizations." },
];

export default function PartnerPortalPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-white border-b border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <ScrollReveal>
            <div className="inline-flex font-mono text-[10px] font-bold text-[var(--lab-blue)] tracking-[0.15em] bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] px-2 py-0.5 mb-4">
              COMING SOON
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-medium tracking-[-0.03em] text-[var(--text-primary)] mb-4">
              Partner Portal
            </h1>
            <p className="text-[clamp(14px,1.5vw,16px)] text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              A secure institutional platform for research collaboration, data sharing,
              and regulatory documentation management. Currently under development.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Future Features */}
      <section className="bg-[var(--bg-cleanroom)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-medium tracking-[-0.02em] mb-8">
              Planned Capabilities
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((feature, i) => (
              <ScrollReveal key={feature.title} delay={i * 0.06}>
                <div className="border border-dashed border-[var(--border-sterile-dark)] p-6 bg-white opacity-80 flex flex-col gap-4 h-full">
                  <div className="w-10 h-10 flex items-center justify-center bg-[var(--bg-cleanroom)] border border-[var(--border-sterile)] text-[var(--text-muted)]">
                    {feature.icon}
                  </div>
                  <h3 className="font-display text-[15px] font-semibold text-[var(--text-primary)]">
                    {feature.title}
                  </h3>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Interest Form */}
          <ScrollReveal delay={0.3}>
            <div className="mt-12 bg-white border border-[var(--border-sterile)] p-8 max-w-xl mx-auto text-center">
              <h3 className="font-display text-[18px] font-semibold text-[var(--text-primary)] mb-2">
                Register Interest
              </h3>
              <p className="text-[13px] text-[var(--text-secondary)] mb-6">
                Be notified when the Partner Portal launches.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@institution.edu"
                  className="sterile-input flex-1"
                />
                <button className="sterile-btn shrink-0">NOTIFY ME</button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
