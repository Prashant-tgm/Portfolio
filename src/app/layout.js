import {
  Geist,
  Geist_Mono,
  Instrument_Serif,
  JetBrains_Mono,
  Poppins,
} from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LenisProvider } from "@/components/LenisProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SkipLink } from "@/components/SkipLink";
import { SonnerToaster } from "@/components/SonnerToaster";
import { profile } from "@/data/profile";
import { getAvailableResumePath, getPublishedProjects } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata = {
  title: {
    template: `%s | ${profile.name}`,
    default: `${profile.name} — ${profile.headline}`,
  },
  description: profile.positioningStatement,
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: `${profile.name} — ${profile.headline}`,
    description: profile.positioningStatement,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.headline}`,
    description: profile.positioningStatement,
  },
};

export default function RootLayout({ children }) {
  const resumePath = getAvailableResumePath();
  const projectsSummary = getPublishedProjects().map(
    ({ slug, title, category }) => ({ slug, title, category })
  );

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${poppins.variable} ${jetbrainsMono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-background text-foreground antialiased">
        <ThemeProvider>
          <LenisProvider>
            <SkipLink />
            <SiteHeader resumePath={resumePath} projects={projectsSummary} />
            <div
              id="main-content"
              tabIndex={-1}
              className="outline-none flex flex-1 flex-col"
            >
              {children}
            </div>
            <SiteFooter />
            <SonnerToaster />
          </LenisProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
