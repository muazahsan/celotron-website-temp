"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { TECH_SECTIONS } from "@/lib/constants";
import {
  Activity,
  Cpu,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Microscope,
  Beaker,
  Bone,
  ArrowRight,
} from "lucide-react";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[380px] bg-[var(--bg-specimen)] flex items-center justify-center">
      <div className="font-mono text-[11px] text-[var(--text-muted)] tracking-widest animate-pulse">
        LOADING 3D VIEWPORT...
      </div>
    </div>
  ),
});

const TECH_ICONS: Record<string, React.ReactNode> = {
  "fresh-bioprinting": <Beaker className="w-5 h-5" />,
  "reconfigurable-bioprinter": <Cpu className="w-5 h-5" />,
  bioinks: <Activity className="w-5 h-5" />,
  biomembranes: <Layers className="w-5 h-5" />,
  "bone-scaffolds": <Bone className="w-5 h-5" />,
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ============================================================
          1. HERO SECTION
          ============================================================ */}
      <section className="relative min-h-[90vh] flex items-center bg-white overflow-hidden">
        {/* Background patterns */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Grid */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(var(--border-sterile) 1px, transparent 1px), linear-gradient(90deg, var(--border-sterile) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          {/* Floating organic shapes */}
          <div
            className="absolute border border-[var(--lab-blue)] opacity-[0.06]"
            style={{
              width: 200, height: 200, top: "10%", right: "15%",
              borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
              animation: "float-hex 20s ease-in-out infinite",
            }}
          />
          <div
            className="absolute border border-[var(--lab-blue)] opacity-[0.06]"
            style={{
              width: 300, height: 300, bottom: "10%", left: "5%",
              borderRadius: "70% 30% 30% 70% / 70% 70% 30% 30%",
              animation: "float-hex 20s ease-in-out infinite",
              animationDelay: "-5s",
            }}
          />
          {/* Radial gradient */}
          <div
            className="absolute pointer-events-none"
            style={{
              top: "-20%", right: "-10%", width: "60%", height: "80%",
              background: "radial-gradient(ellipse at center, rgba(9,105,218,0.04) 0%, transparent 70%)",
            }}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.15em] uppercase text-[var(--lab-blue)] bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] px-3 py-1 self-start">
              <Microscope className="w-3.5 h-3.5" />
              BIOMEDICAL TRANSLATION
            </div>

            <h1 className="font-display text-[clamp(2.2rem,5.5vw,4rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]">
              Engineering the Future<br />
              of Human Tissue<br />
              Regeneration
            </h1>

            <p className="text-[clamp(14px,1.8vw,17px)] text-[var(--text-secondary)] leading-relaxed max-w-xl">
              Advanced bioprinting systems for personalized regenerative medicine
              and tissue engineering research. Patient-specific biofabrication
              powered by FRESH bioprinting technology.
            </p>

            <div className="flex flex-wrap gap-3 mt-2">
              <Link href="/technology" className="sterile-btn">
                Explore Technology
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="sterile-btn-outline">
                Partner With Us
              </Link>
            </div>
          </div>

          {/* 3D Viewport */}
          <div className="hidden lg:block h-[480px] border border-[var(--border-sterile)] bg-[var(--bg-cleanroom)] relative overflow-hidden">
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
            <div className="absolute top-3 left-3 bg-white/95 px-3 py-1.5 border border-[var(--border-sterile)] font-mono text-[10px] text-[var(--text-secondary)] pointer-events-none flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              INTERACTIVE WEBGL VIEWPORT
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. MISSION STATEMENT
          ============================================================ */}
      <section className="bg-white border-y border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <ScrollReveal>
            <div className="flex flex-col gap-4">
              <div className="inline-flex font-mono text-[10px] font-bold text-[var(--lab-blue)] tracking-[0.15em] bg-[var(--lab-blue-light)] px-2 py-0.5 border border-[var(--lab-blue-muted)] self-start">
                CORE MISSION
              </div>
              <h2 className="font-display text-[clamp(1.5rem,3vw,2.2rem)] font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                Engineering Autologous Organs.<br />
                Automating Tissue Repair.
              </h2>
              <p className="text-[14px] text-[var(--text-secondary)] max-w-4xl leading-relaxed">
                Celutron Innovations, founded in Chennai, India, in 2023 and incubated at the
                Crescent Innovation and Incubation Council (CIIC), balances mechanical precision
                and stem-cell dynamics. Our mission was born in direct clinical response to the
                severe organ shortage and trafficking crisis in India. By developing customized
                biomembranes and load-bearing bone scaffolds through suspensive FRESH bioprinting,
                we seek to eliminate immune rejection and expand therapeutic access.
              </p>
              <div className="flex flex-wrap gap-4 mt-4">
                {[
                  "Incubated at CIIC cleanroom pipelines",
                  "Department of Science & Technology (DST) Grants",
                  "Pre-clinical Trial Validations (+56% growth)",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="font-mono text-[10px] text-[var(--text-secondary)] bg-[var(--bg-cleanroom)] border border-[var(--border-sterile)] px-3 py-1.5 flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================
          3. KEY METRICS
          ============================================================ */}
      <section className="bg-[var(--bg-cleanroom)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { value: ">95%", label: "Cell Viability Post-Extrusion" },
                { value: "10 μm", label: "XYZ Motion Resolution" },
                { value: "5", label: "Core Technology Platforms" },
                { value: "<120ms", label: "IEC 60601 Emergency Stop" },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className="bg-white border border-[var(--border-sterile)] p-6 text-center"
                >
                  <div className="font-mono text-[28px] font-bold text-[var(--text-primary)] leading-none mb-2">
                    {metric.value}
                  </div>
                  <div className="font-mono text-[10px] font-semibold tracking-[0.08em] uppercase text-[var(--text-muted)]">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================
          4. TECHNOLOGY PREVIEW CARDS
          ============================================================ */}
      <section className="bg-white border-t border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <ScrollReveal>
            <div className="flex flex-col gap-2 mb-10">
              <div className="inline-flex font-mono text-[10px] font-bold text-[var(--lab-blue)] tracking-[0.12em] bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] px-2 py-0.5 self-start">
                TECHNOLOGY PLATFORMS
              </div>
              <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-medium tracking-[-0.02em]">
                Five Core Scientific Systems
              </h2>
              <p className="text-[14px] text-[var(--text-secondary)] max-w-2xl">
                From FRESH bioprinting to mineralized bone scaffolds, Celutron&apos;s
                technology stack spans the full tissue engineering pipeline.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {TECH_SECTIONS.map((section, i) => (
              <ScrollReveal key={section.id} delay={i * 0.08}>
                <Link
                  href={`/technology#${section.id}`}
                  className="group border border-[var(--border-sterile)] bg-white p-7 flex flex-col gap-4 transition-all duration-300 hover:border-[var(--border-sterile-dark)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.04)] relative overflow-hidden h-full"
                >
                  {/* Blue top border on hover */}
                  <span className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--lab-blue)] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                  <div className="w-10 h-10 flex items-center justify-center bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] text-[var(--lab-blue)]">
                    {TECH_ICONS[section.id]}
                  </div>
                  <div>
                    <h3 className="font-display text-[15px] font-semibold text-[var(--text-primary)] mb-1">
                      {section.title}
                    </h3>
                    <p className="font-mono text-[10px] text-[var(--text-muted)] tracking-wide uppercase">
                      {section.subtitle}
                    </p>
                  </div>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                    {section.description}
                  </p>
                  <div className="mt-auto pt-3 border-t border-[var(--border-faint)] font-mono text-[10px] text-[var(--lab-blue)] font-semibold tracking-wide flex items-center gap-1 group-hover:gap-2 transition-all">
                    VIEW SPECIFICATIONS <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          5. COMPETITIVE DIFFERENTIATION TABLE
          ============================================================ */}
      <section className="bg-[var(--bg-cleanroom)] border-t border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <ScrollReveal>
            <div className="flex flex-col gap-2 mb-8">
              <div className="inline-flex font-mono text-[10px] font-bold text-[var(--lab-blue)] tracking-[0.12em] bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] px-2 py-0.5 self-start">
                MARKET POSITIONING
              </div>
              <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-medium tracking-[-0.02em]">
                Competitive Differentiation
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="bg-white border border-[var(--border-sterile)] overflow-x-auto">
              <table className="sterile-table">
                <thead>
                  <tr>
                    <th>Competitor</th>
                    <th>Core Tech</th>
                    <th>Key Models</th>
                    <th>Clinical Target</th>
                    <th>Celutron Advantage</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "Cellink / BICO", tech: "Multi-head, DLP", models: "BIO X6™, BIONOVA X™", target: "Cosmetic research", advantage: "Reconfigurable axis config" },
                    { name: "Organovo", tech: "Cell extrusion", models: "ExVive™ Liver, Kidney", target: "Preclinical modeling", advantage: "Autologous suspensive printing" },
                    { name: "Pandorum", tech: "Biopolymer hydrogel", models: "Corneal Lenticules", target: "Corneal blindness", advantage: "Viability-mapping extrusion" },
                    { name: "Biodimension", tech: "Cell-delivery systems", models: "BioDEpi (Skin)", target: "Cosmetic testing", advantage: "Implantable bone scaffolds" },
                  ].map((row) => (
                    <tr key={row.name}>
                      <td className="font-semibold text-[var(--text-primary)]">{row.name}</td>
                      <td>{row.tech}</td>
                      <td className="font-mono text-[11px]">{row.models}</td>
                      <td>{row.target}</td>
                      <td className="bg-emerald-50/50 text-[var(--text-secondary)] font-medium">{row.advantage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ============================================================
          6. REGULATORY STATUS
          ============================================================ */}
      <section className="bg-white border-t border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <ScrollReveal>
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h2 className="font-display text-[clamp(1.4rem,3vw,2rem)] font-medium tracking-[-0.02em]">
                  Regulatory Milestones
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: "Donor consent records", status: "Compliant" },
                  { label: "GLP run registries", status: "Auditable" },
                  { label: "GMP Batch certificates", status: "Active" },
                  { label: "ISO 13485 QMS", status: "Certified" },
                  { label: "IEC 60601 safety compliance", status: "Verified" },
                  { label: "CDSCO device classification", status: "Filed" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between border border-[var(--border-sterile)] p-4 font-mono text-[12px]"
                  >
                    <span className="text-[var(--text-secondary)]">{item.label}</span>
                    <span className="text-emerald-600 font-semibold">{item.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
