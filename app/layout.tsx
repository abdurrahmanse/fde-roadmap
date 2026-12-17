import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@xyflow/react/dist/style.css";
import "./globals.css";
import { AppProviders } from "@/shared/providers/app-providers";
import { ScrollProgress } from "@/shared/layout/scroll-progress";
import { SiteHeader } from "@/shared/layout/site-header";
import { SiteFooter } from "@/shared/layout/site-footer";
import { siteConfig } from "@/shared/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Junior to Forward Deployed Engineer`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["/images/hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#060612" },
    { media: "(prefers-color-scheme: light)", color: "#f4f6ff" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} dark antialiased`}
    >
      <body>
        <AppProviders>
          <div className="ambient-backdrop" aria-hidden>
            <div className="ambient-orb-1" />
            <div className="ambient-orb-2" />
            <div className="ambient-orb-3" />
            <div className="ambient-grid" />
            <div className="ambient-noise" />
          </div>
          <a
            href="#main"
            className="sr-only z-[70] rounded-full bg-ink px-4 py-2 text-sm font-medium text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <ScrollProgress />
          <SiteHeader />
          <main id="main" className="min-h-[75dvh]">
            {children}
          </main>
          <SiteFooter />
        </AppProviders>
      </body>
    </html>
  );
}
