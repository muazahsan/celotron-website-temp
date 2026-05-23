import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { FlaskConical, Dna, Microscope, Layers, Atom, TestTubeDiagonal } from "lucide-react";

export const metadata: Metadata = {
  title: "Research",
  description: "Celutron's research spans tissue engineering, stem cell systems, regenerative medicine, scaffold development, bioprinting methodologies, and material science.",
};

const RESEARCH_AREAS = [
  { icon: <FlaskConical className="w-5 h-5" />, title: "Tissue Engineering", desc: "Developing functional tissue constructs through controlled cell seeding, scaffold architecture, and bioreactor conditioning for clinical translation." },
  { icon: <Dna className="w-5 h-5" />, title: "Stem Cell Systems", desc: "Optimizing autologous stem cell isolation, expansion protocols, and encapsulation strategies for patient-specific bioink formulations." },
  { icon: <Microscope className="w-5 h-5" />, title: "Regenerative Medicine", desc: "Advancing therapeutic approaches to restore tissue function through bioprinting-based implant fabrication and in vivo integration studies." },
  { icon: <Layers className="w-5 h-5" />, title: "Scaffold Development", desc: "Engineering porous scaffold architectures with controlled porosity, mechanical strength, and degradation kinetics for load-bearing applications." },
  { icon: <Atom className="w-5 h-5" />, title: "Bioprinting Methodologies", desc: "Refining FRESH bioprinting parameters, printhead configurations, and rheological models to maximize print fidelity and cell viability." },
  { icon: <TestTubeDiagonal className="w-5 h-5" />, title: "Material Science", desc: "Characterizing hydrogel systems, composite biomaterials, and ECM-derived matrices for tunable mechanical and biological performance." },
];

const TIMELINE = [
  { year: "2023 Q1", title: "Company Founded", desc: "Celutron Innovations established in Chennai, incubated at CIIC.", done: true },
  { year: "2023 Q3", title: "DST Grant Awarded", desc: "Department of Science & Technology research grant through VIT-TBI.", done: true },
  { year: "2024 Q1", title: "Bioprinter RX-1 Prototype", desc: "First reconfigurable bioprinter prototype with modular printhead system.", done: true },
  { year: "2024 Q3", title: "Biomembrane B-10 Development", desc: "Multi-layered keratinocyte/fibroblast biomembrane fabrication protocol established.", done: true },
  { year: "2025 Q1", title: "Pre-clinical Validations", desc: "Initial biocompatibility and cell viability testing under GLP conditions.", done: true },
  { year: "2025 Q3", title: "Bone Scaffold BS-4", desc: "Hydroxyapatite scaffold development with controlled porosity (50-90%).", done: false },
  { year: "2026", title: "Clinical Pathway Entry", desc: "CDSCO regulatory submission and expanded pre-clinical trial program.", done: false },
];

export default function ResearchPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-white border-b border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <ScrollReveal>
            <div className="inline-flex font-mono text-[10px] font-bold text-[var(--lab-blue)] tracking-[0.15em] bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] px-2 py-0.5 mb-4">
              SCIENTIFIC CREDIBILITY
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-medium tracking-[-0.03em] text-[var(--text-primary)] mb-4">
              Research
            </h1>
            <p className="text-[clamp(14px,1.5vw,16px)] text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Celutron&apos;s research programs span the full tissue engineering pipeline, from fundamental
              biomaterial science to clinical-grade tissue fabrication systems.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Research Areas Grid */}
      <section className="bg-[var(--bg-cleanroom)] border-b border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-medium tracking-[-0.02em] mb-8">
              Active Research Areas
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {RESEARCH_AREAS.map((area, i) => (
              <ScrollReveal key={area.title} delay={i * 0.06}>
                <div className="bg-white border border-[var(--border-sterile)] p-6 flex flex-col gap-4 h-full hover:border-[var(--border-sterile-dark)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.04)] transition-all duration-300">
                  <div className="w-10 h-10 flex items-center justify-center bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] text-[var(--lab-blue)]">
                    {area.icon}
                  </div>
                  <h3 className="font-display text-[15px] font-semibold text-[var(--text-primary)]">
                    {area.title}
                  </h3>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                    {area.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Research Timeline */}
      <section className="bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-medium tracking-[-0.02em] mb-10">
              Research & Development Timeline
            </h2>
          </ScrollReveal>

          <div className="relative pl-8">
            {/* Timeline line */}
            <div className="absolute left-[7px] top-1 bottom-1 w-[2px] bg-[var(--border-sterile)]" />

            <div className="flex flex-col gap-8">
              {TIMELINE.map((item, i) => (
                <ScrollReveal key={item.year} delay={i * 0.06}>
                  <div className="relative">
                    {/* Dot */}
                    <div
                      className={`absolute -left-[25px] top-1 w-3 h-3 rounded-full border-2 ${
                        item.done
                          ? "bg-[var(--lab-blue)] border-[var(--lab-blue)]"
                          : "bg-white border-[var(--lab-blue)]"
                      }`}
                    />
                    <div className="font-mono text-[11px] font-bold text-[var(--lab-blue)] tracking-wider mb-1">
                      {item.year}
                    </div>
                    <h3 className="font-display text-[15px] font-semibold text-[var(--text-primary)] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
