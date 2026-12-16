import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { site } from "@/lib/site";
import "./globals.css";
import StructuredData from "@/components/StructuredData";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: `${site.role} with ${site.years} years of experience. ${site.headline}`,
  openGraph: {
    type: "website",
    title: `${site.name} · ${site.role}`,
    description: site.headline,
    url: site.url,
    images: ["/work/lanternly.png"],
  },
  twitter: { card: "summary_large_image" },
};

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/#experience", label: "Experience" },
  { href: "/#stack", label: "Stack" },
  { href: "/#contact", label: "Contact" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col font-sans">
        <StructuredData />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
            <Link href="/" className="font-semibold tracking-tight">
              {site.name}
            </Link>
            <nav aria-label="Main" className="flex items-center gap-1 text-sm text-muted">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hidden rounded-md px-3 py-2 transition-colors hover:text-fg sm:block"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                className="ml-2 rounded-full bg-fg px-4 py-2 font-medium text-bg transition-opacity hover:opacity-85"
              >
                Hire me
              </Link>
            </nav>
          </div>
        </header>
        <main id="main" className="flex-1">
          {children}
        </main>
        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name}
            </p>
            <ul className="flex flex-wrap gap-5">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} className="transition-colors hover:text-fg" rel="me noopener" target="_blank">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
