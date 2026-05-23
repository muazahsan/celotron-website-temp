import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-white border-t border-[var(--border-sterile)] mt-0">
      {/* Grid */}
      <div className="max-w-[1400px] mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Company */}
        <div>
          <h3 className="font-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--text-muted)] mb-4">
            Celutron Innovations
          </h3>
          <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
            Building the future of regenerative tissue engineering through
            advanced bioprinting systems and patient-specific biofabrication.
          </p>
          <p className="text-[12px] text-[var(--text-muted)] mt-4 font-mono">
            Incubated at CIIC, Chennai, India
          </p>
        </div>

        {/* Technology */}
        <div>
          <h3 className="font-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--text-muted)] mb-4">
            Technology
          </h3>
          <div className="flex flex-col gap-1">
            {["FRESH Bioprinting", "Reconfigurable Bioprinter", "Patient-Specific Bioinks", "Clinical Biomembranes", "Bone Scaffold Systems"].map(
              (item) => (
                <Link
                  key={item}
                  href="/technology"
                  className="text-[13px] text-[var(--text-secondary)] py-1 hover:text-[var(--lab-blue)] transition-colors"
                >
                  {item}
                </Link>
              )
            )}
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="font-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--text-muted)] mb-4">
            Company
          </h3>
          <div className="flex flex-col gap-1">
            {[
              { label: "About", href: "/about" },
              { label: "Founders", href: "/founders" },
              { label: "Research", href: "/research" },
              { label: "Careers", href: "/careers" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] text-[var(--text-secondary)] py-1 hover:text-[var(--lab-blue)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Regulatory */}
        <div>
          <h3 className="font-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--text-muted)] mb-4">
            Compliance
          </h3>
          <div className="flex flex-col gap-1">
            {[
              "CDSCO Regulatory Pathway",
              "ISO 13485 Quality Systems",
              "IEC 60601 Electrical Safety",
              "GLP Laboratory Standards",
              "GMP Manufacturing",
            ].map((item) => (
              <Link
                key={item}
                href="/clinical-validation"
                className="text-[13px] text-[var(--text-secondary)] py-1 hover:text-[var(--lab-blue)] transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--border-sterile)] max-w-[1400px] mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[10px] tracking-[0.06em] text-[var(--text-muted)]">
        <div>© 2026 CELUTRON INNOVATIONS PRIVATE LIMITED. ALL RIGHTS RESERVED.</div>
        <div className="flex gap-6">
          <span>CDSCO COMPLIANT</span>
          <span>ISO 13485 CERTIFIED</span>
          <span>IEC 60601 COMPLIANT</span>
        </div>
      </div>
    </footer>
  );
}
