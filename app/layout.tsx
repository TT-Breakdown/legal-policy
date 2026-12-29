import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { email } from "@/components/resources";
import localFont from "next/font/local";
import "./globals.css";

const chivo = localFont({
  src: "../node_modules/@fontsource-variable/chivo/files/chivo-latin-wght-normal.woff2",
  variable: "--chivo",
  weight: "100 900",
});
const chivoMono = localFont({
  src: "../node_modules/@fontsource-variable/chivo-mono/files/chivo-mono-latin-wght-normal.woff2",
  variable: "--chivo-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: { default: "TT Vision Legal & Support", template: "%s · TT Vision" },
  description: "Privacy policy, terms of use, and support resources for the TT Vision table tennis coaching app.",
  other: { "page-type": "software", "site-kind": "software" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-type="software" className={`${chivo.variable} ${chivoMono.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a className="skip" href="#main">Skip to content</a>
        <header className="masthead">
          <div className="wrap navrow flex items-center justify-between">
            <Link href="/" className="brand flex items-center" aria-label="TT Vision home">
              <Image src="/legal-policy/logo.png" alt="" width={38} height={38} className="brand-mark" loading="eager" />
              <span>TT Vision</span>
            </Link>
            <Navigation />
          </div>
        </header>
        <main className="wrap grow" id="main" tabIndex={-1}>{children}</main>
        <footer>
          <div className="wrap footer-inner">
            <span>© 2026 TT Vision · Effective Date: December 2026</span>
            <span>Contact: <a href={`mailto:${email}`}>{email}</a></span>
          </div>
        </footer>
      </body>
    </html>
  );
}
