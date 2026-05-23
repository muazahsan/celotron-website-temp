import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { FOUNDERS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Founders",
  description: "Meet Celutron's founding team: Dr. Gowthami Jawahar (CEO), Dr. Pradeepkumar Sundarraj (Engineering Director), and Pragadeesh Shanmuganathan (Director & Strategist).",
};

export default function FoundersPage() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-white border-b border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <ScrollReveal>
            <div className="inline-flex font-mono text-[10px] font-bold text-[var(--lab-blue)] tracking-[0.15em] bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] px-2 py-0.5 mb-4">
              LEADERSHIP
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-medium tracking-[-0.03em] text-[var(--text-primary)] mb-4">
              Founders
            </h1>
            <p className="text-[clamp(14px,1.5vw,16px)] text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Synergizing clinical biologics, high-precision thermal dynamics, and corporate
              governance to build India&apos;s leading tissue engineering platform.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Founder Cards */}
      <section className="bg-[var(--bg-cleanroom)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FOUNDERS.map((founder, i) => (
              <ScrollReveal key={founder.name} delay={i * 0.1}>
                <div className="bg-white border border-[var(--border-sterile)] flex flex-col h-full hover:border-[var(--lab-blue-muted)] hover:shadow-[0_4px_16px_rgba(9,105,218,0.06)] transition-all duration-300">
                  <div className="p-6 flex flex-col gap-4 flex-1">
                    {/* Avatar */}
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[var(--lab-blue-light)] to-[var(--lab-blue-muted)] flex items-center justify-center font-display text-xl font-semibold text-[var(--lab-blue)]">
                      {founder.initials}
                    </div>

                    {/* Name & Role */}
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-[16px] font-semibold text-[var(--text-primary)]">
                        {founder.name}
                      </h3>
                      <span className="font-mono text-[9px] font-semibold bg-[var(--lab-blue-light)] text-[var(--lab-blue)] px-2 py-0.5 border border-[var(--lab-blue-muted)] shrink-0">
                        {founder.role}
                      </span>
                    </div>

                    <div className="font-mono text-[10px] text-[var(--text-muted)] tracking-wider">
                      {founder.degree}
                    </div>

                    <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                      {founder.bio}
                    </p>

                    {/* Focus Areas */}
                    <div className="mt-auto pt-4 border-t border-[var(--border-faint)]">
                      <div className="font-mono text-[10px] text-[var(--text-muted)] mb-2">
                        {founder.focus}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {founder.areas.map((area) => (
                          <span
                            key={area}
                            className="font-mono text-[9px] text-[var(--text-secondary)] bg-[var(--bg-cleanroom)] border border-[var(--border-sterile)] px-2 py-0.5"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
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
