import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TECH_SECTIONS } from "@/lib/constants";
import { Activity, Cpu, Layers, Beaker, Bone } from "lucide-react";

export const metadata: Metadata = {
  title: "Technology",
  description: "Explore Celutron's five core technology platforms: FRESH bioprinting, reconfigurable bioprinter, patient-specific bioinks, clinical biomembranes, and bone scaffold systems.",
};

const TECH_ICONS: Record<string, React.ReactNode> = {
  "fresh-bioprinting": <Beaker className="w-6 h-6" />,
  "reconfigurable-bioprinter": <Cpu className="w-6 h-6" />,
  bioinks: <Activity className="w-6 h-6" />,
  biomembranes: <Layers className="w-6 h-6" />,
  "bone-scaffolds": <Bone className="w-6 h-6" />,
};

export default function TechnologyPage() {
  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-white border-b border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <ScrollReveal>
            <div className="inline-flex font-mono text-[10px] font-bold text-[var(--lab-blue)] tracking-[0.15em] bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] px-2 py-0.5 mb-4">
              SCIENTIFIC SYSTEMS
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-medium tracking-[-0.03em] text-[var(--text-primary)] mb-4">
              Technology Platforms
            </h1>
            <p className="text-[clamp(14px,1.5vw,16px)] text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Celutron combines biomedical science, stem cell engineering, mechanical engineering,
              additive manufacturing, and thermodynamic systems to build the next generation of
              regenerative medicine technologies.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Technology Sections */}
      {TECH_SECTIONS.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          className={`border-b border-[var(--border-sterile)] ${index % 2 === 0 ? "bg-white" : "bg-[var(--bg-cleanroom)]"}`}
        >
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Content */}
              <ScrollReveal>
                <div className="flex flex-col gap-5">
                  <div className="w-12 h-12 flex items-center justify-center bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] text-[var(--lab-blue)]">
                    {TECH_ICONS[section.id]}
                  </div>
                  <div>
                    <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                      {section.title}
                    </h2>
                    <p className="font-mono text-[11px] text-[var(--text-muted)] tracking-[0.06em] uppercase mt-1">
                      {section.subtitle}
                    </p>
                  </div>
                  <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed">
                    {section.description}
                  </p>
                  <ul className="flex flex-col gap-2 mt-2">
                    {section.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-[13px] text-[var(--text-secondary)]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--lab-blue)] mt-2 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>

              {/* Specs Table */}
              <ScrollReveal delay={0.15}>
                <div className="border border-[var(--border-sterile)] bg-white">
                  <div className="px-5 py-3 border-b border-[var(--border-sterile)] bg-[var(--bg-cleanroom)]">
                    <h3 className="font-mono text-[10px] font-bold tracking-[0.1em] text-[var(--text-secondary)] uppercase">
                      Technical Specifications
                    </h3>
                  </div>
                  <div className="divide-y divide-[var(--border-faint)]">
                    {section.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="px-5 py-3 flex justify-between items-center"
                      >
                        <span className="text-[13px] text-[var(--text-secondary)]">
                          {spec.label}
                        </span>
                        <span className="font-mono text-[12px] font-semibold text-[var(--text-primary)]">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
