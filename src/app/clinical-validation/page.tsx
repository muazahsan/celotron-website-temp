import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { COMPLIANCE_FRAMEWORKS } from "@/lib/constants";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Clinical Validation",
  description: "Celutron's regulatory compliance: CDSCO, ISO 13485, IEC 60601, GLP, and GMP frameworks ensuring institutional trust and clinical safety.",
};

export default function ClinicalValidationPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-white border-b border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <ScrollReveal>
            <div className="inline-flex font-mono text-[10px] font-bold text-[var(--lab-blue)] tracking-[0.15em] bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] px-2 py-0.5 mb-4">
              INSTITUTIONAL TRUST
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-medium tracking-[-0.03em] text-[var(--text-primary)] mb-4">
              Clinical Validation
            </h1>
            <p className="text-[clamp(14px,1.5vw,16px)] text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Celutron operates under rigorous regulatory frameworks to ensure every bioprinting
              system, bioink formulation, and biomembrane product meets clinical-grade safety
              and quality standards.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Compliance Frameworks */}
      <section className="bg-[var(--bg-cleanroom)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMPLIANCE_FRAMEWORKS.map((fw, i) => (
              <ScrollReveal key={fw.code} delay={i * 0.08}>
                <div className="bg-white border border-[var(--border-sterile)] flex flex-col h-full relative overflow-hidden">
                  {/* Green bottom accent */}
                  <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[var(--emerald-pass)]" />

                  <div className="p-6 flex flex-col gap-4 flex-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-emerald-600" />
                        <span className="font-mono text-[14px] font-bold text-[var(--text-primary)]">
                          {fw.code}
                        </span>
                      </div>
                      <span className="font-mono text-[9px] font-semibold bg-emerald-50 text-emerald-700 px-2 py-0.5 border border-emerald-200">
                        {fw.status.toUpperCase()}
                      </span>
                    </div>

                    <h3 className="font-display text-[15px] font-semibold text-[var(--text-primary)]">
                      {fw.name}
                    </h3>

                    <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                      {fw.description}
                    </p>

                    <div className="mt-auto pt-4 border-t border-[var(--border-faint)]">
                      <h4 className="font-mono text-[10px] font-bold tracking-[0.08em] text-[var(--text-muted)] uppercase mb-2">
                        Key Requirements
                      </h4>
                      <ul className="flex flex-col gap-1.5">
                        {fw.requirements.map((req) => (
                          <li
                            key={req}
                            className="flex items-start gap-2 text-[12px] text-[var(--text-secondary)]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
