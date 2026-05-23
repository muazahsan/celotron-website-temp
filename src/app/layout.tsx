import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { MonitorBar } from "@/components/layout/MonitorBar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Celutron Innovations | Tissue Engineering & Reconfigurable Bioprinting",
    template: "%s | Celutron Innovations",
  },
  description:
    "Celutron Innovations is building the future of regenerative tissue engineering through advanced bioprinting systems, patient-specific bioinks, and clinical-grade biomembranes. Incubated at CIIC, Chennai, India.",
  keywords: [
    "bioprinting",
    "tissue engineering",
    "regenerative medicine",
    "biofabrication",
    "biomembranes",
    "stem cell engineering",
    "scaffold engineering",
    "3D bioprinting",
    "FRESH bioprinting",
  ],
  authors: [{ name: "Celutron Innovations Private Limited" }],
  openGraph: {
    title: "Celutron Innovations | Future of Regenerative Tissue Engineering",
    description:
      "Advanced bioprinting systems for personalized regenerative medicine and tissue engineering research.",
    type: "website",
    locale: "en_IN",
    siteName: "Celutron Innovations",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased" style={{ fontFamily: 'var(--font-body)', backgroundColor: 'var(--bg-cleanroom)', color: 'var(--text-primary)' }}>
        <Navbar />
        <MonitorBar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
