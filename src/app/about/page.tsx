import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Celutron Innovations: founded in Chennai to solve organ shortage through advanced bioprinting and personalized tissue engineering.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-white border-b border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <ScrollReveal>
            <div className="inline-flex font-mono text-[10px] font-bold text-[var(--lab-blue)] tracking-[0.15em] bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] px-2 py-0.5 mb-4">
              COMPANY OVERVIEW
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-medium tracking-[-0.03em] text-[var(--text-primary)] mb-4">
              About Celutron
            </h1>
            <p className="text-[clamp(14px,1.5vw,16px)] text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              A regenerative medicine and tissue engineering startup solving critical
              healthcare problems at the intersection of biomedical science and precision engineering.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[var(--bg-cleanroom)] border-b border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
          <ScrollReveal>
            <div className="flex flex-col gap-4">
              <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-medium tracking-[-0.02em]">
                Our Mission
              </h2>
              <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed">
                To eliminate immune rejection in tissue transplantation by developing patient-specific,
                bioprinted tissue constructs — from customized biomembranes for wound healing to
                load-bearing bone scaffolds for orthopedic reconstruction.
              </p>
              <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed">
                Our mission was born in direct clinical response to the severe organ shortage and
                trafficking crisis in India, where over 500,000 patients die annually waiting for
                organ transplants.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="flex flex-col gap-4">
              <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-medium tracking-[-0.02em]">
                Our Vision
              </h2>
              <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed">
                Future human tissue manufacturing — where every patient has access to personalized,
                immunologically compatible tissue constructs fabricated on demand through advanced
                bioprinting technology.
              </p>
              <div className="bg-white border border-[var(--border-sterile)] p-5 mt-2">
                <blockquote className="font-display text-[18px] font-medium text-[var(--text-primary)] leading-snug italic">
                  &ldquo;Building the future of regenerative tissue engineering.&rdquo;
                </blockquote>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Founding Story */}
      <section className="bg-white border-b border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-medium tracking-[-0.02em] mb-6">
              The Celutron Story
            </h2>
            <div className="max-w-3xl flex flex-col gap-4 text-[14px] text-[var(--text-secondary)] leading-relaxed">
              <p>
                Celutron Innovations was founded in Chennai, India in 2023 by a team of biomedical
                researchers and precision engineers united by a common goal: making regenerative
                medicine accessible to every patient who needs it.
              </p>
              <p>
                Incubated at the Crescent Innovation and Incubation Council (CIIC), the company
                combines six disciplines — biomedical science, stem cell engineering, mechanical
                engineering, additive manufacturing, thermodynamic systems, and clinical validation
                — into a unified tissue engineering platform.
              </p>
              <p>
                With support from the Department of Science & Technology (DST) through VIT-TBI grants,
                Celutron has rapidly progressed from research concept to functional prototypes,
                demonstrating +56% growth in pre-clinical trial validations.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[var(--bg-cleanroom)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-medium tracking-[-0.02em] mb-8">
              Company Philosophy
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "Scientific Rigor", desc: "Every product decision is grounded in peer-reviewed methodology and quantitative validation." },
              { title: "Patient-First Engineering", desc: "We engineer backwards from clinical need — not forward from technological capability." },
              { title: "Regulatory Integrity", desc: "Compliance is not an afterthought. CDSCO, ISO, IEC, GLP, and GMP are embedded in our workflows." },
              { title: "Open Collaboration", desc: "We actively seek research partnerships with universities, hospitals, and government organizations." },
              { title: "Precision Manufacturing", desc: "Sub-micron tolerances, cleanroom protocols, and calibrated systems define our manufacturing culture." },
              { title: "Accessible Innovation", desc: "Our ultimate goal is to make regenerative medicine affordable and accessible across India and beyond." },
            ].map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.06}>
                <div className="bg-white border border-[var(--border-sterile)] p-6 flex flex-col gap-3 h-full">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--lab-blue)]" />
                    <h3 className="font-display text-[15px] font-semibold text-[var(--text-primary)]">
                      {value.title}
                    </h3>
                  </div>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
