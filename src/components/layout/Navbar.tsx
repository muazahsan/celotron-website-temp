"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/97 border-b border-[var(--border-sterile)] backdrop-blur-md">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/celutron-logo.avif"
            alt="Celutron Logo"
            width={28}
            height={28}
            className="object-contain"
          />
          <span className="font-mono text-[10px] tracking-[0.15em] text-[var(--text-muted)] font-semibold border-l border-[var(--border-sterile)] pl-3">
            INNOVATIONS
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative font-mono text-[10px] font-semibold tracking-[0.08em] uppercase px-3 py-1.5 transition-colors duration-150 ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[var(--lab-blue)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Status Badge + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 bg-[var(--bg-cleanroom)] border border-[var(--border-sterile)] px-3 py-1">
            <span className="pulse-green" />
            <span className="font-mono text-[10px] font-semibold text-[var(--text-secondary)] tracking-[0.05em]">
              CLEANROOM ISO 5 ACTIVE
            </span>
          </div>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-[var(--text-primary)]"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/30 z-40 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
          <nav className="fixed top-0 right-0 bottom-0 w-[min(320px,85vw)] bg-white z-50 border-l border-[var(--border-sterile)] flex flex-col p-6 overflow-y-auto lg:hidden">
            <button
              onClick={() => setMobileOpen(false)}
              className="self-end mb-6 p-1 text-[var(--text-primary)]"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`font-mono text-[11px] font-semibold tracking-[0.08em] uppercase py-3.5 border-b border-[var(--border-faint)] transition-colors ${
                    isActive
                      ? "text-[var(--lab-blue)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--lab-blue)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </>
      )}
    </header>
  );
}
