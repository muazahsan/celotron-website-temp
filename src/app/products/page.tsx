"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PRODUCTS } from "@/lib/constants";
import { Package, ArrowRight } from "lucide-react";

const CATEGORIES = ["All", "Bioprinters", "Bioinks", "Biomembranes", "Bone Scaffolds", "Research Services"];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-white border-b border-[var(--border-sterile)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <ScrollReveal>
            <div className="inline-flex font-mono text-[10px] font-bold text-[var(--lab-blue)] tracking-[0.15em] bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] px-2 py-0.5 mb-4">
              PRODUCT ECOSYSTEM
            </div>
            <h1 className="font-display text-[clamp(2rem,5vw,3.2rem)] font-medium tracking-[-0.03em] text-[var(--text-primary)] mb-4">
              Products
            </h1>
            <p className="text-[clamp(14px,1.5vw,16px)] text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              Celutron&apos;s product ecosystem spans reconfigurable bioprinters, patient-specific bioinks,
              clinical biomembranes, and load-bearing bone scaffolds.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filters + Products */}
      <section className="bg-[var(--bg-cleanroom)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Category Tabs */}
          <ScrollReveal>
            <div className="flex flex-wrap gap-2 mb-10">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 font-mono text-[11px] font-semibold tracking-wider border transition-all ${
                    activeCategory === cat
                      ? "bg-[var(--text-primary)] text-white border-[var(--text-primary)]"
                      : "bg-white text-[var(--text-secondary)] border-[var(--border-sterile)] hover:border-[var(--border-sterile-dark)]"
                  }`}
                >
                  {cat.toUpperCase()}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Product Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 0.08}>
                <div className="bg-white border border-[var(--border-sterile)] flex flex-col h-full">
                  {/* Card Header */}
                  <div className="px-6 py-5 border-b border-[var(--border-sterile)] flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 flex items-center justify-center bg-[var(--lab-blue-light)] border border-[var(--lab-blue-muted)] text-[var(--lab-blue)]">
                        <Package className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-[14px] font-semibold text-[var(--text-primary)] leading-tight">
                          {product.title}
                        </h3>
                        <span className="font-mono text-[10px] text-[var(--text-muted)] tracking-wider">
                          {product.category.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-[9px] font-semibold bg-emerald-50 text-emerald-700 px-2 py-0.5 border border-emerald-200 shrink-0">
                      {product.regulatory.toUpperCase()}
                    </span>
                  </div>

                  {/* Description */}
                  <div className="px-6 py-4">
                    <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed mb-3">
                      {product.description}
                    </p>
                    <p className="text-[12px] text-[var(--text-muted)]">
                      <span className="font-semibold">Application:</span> {product.application}
                    </p>
                  </div>

                  {/* Specs */}
                  <div className="border-t border-[var(--border-sterile)] bg-[var(--bg-cleanroom)] px-6 py-4 mt-auto">
                    <h4 className="font-mono text-[10px] font-bold tracking-[0.08em] text-[var(--text-muted)] uppercase mb-3">
                      Technical Specifications
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {product.specs.map((spec) => (
                        <div key={spec.label} className="flex flex-col">
                          <span className="font-mono text-[10px] text-[var(--text-muted)]">{spec.label}</span>
                          <span className="font-mono text-[12px] font-semibold text-[var(--text-primary)]">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {activeCategory === "Research Services" && (
            <ScrollReveal>
              <div className="mt-8 border border-dashed border-[var(--border-sterile-dark)] p-12 text-center bg-white">
                <p className="font-mono text-[12px] text-[var(--text-muted)]">
                  Research services catalog is available upon institutional request.
                </p>
                <a href="/contact" className="sterile-btn mt-4 inline-flex">
                  REQUEST CATALOG <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>
    </div>
  );
}
