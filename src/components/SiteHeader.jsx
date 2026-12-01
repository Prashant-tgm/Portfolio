"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, FileText } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { MobileNavigation } from "@/components/MobileNavigation";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { CommandPalette } from "@/components/CommandPalette";
import { PrashantLogo } from "@/components/PrashantLogo";
import { profile } from "@/data/profile";
import { isPlaceholder } from "@/lib/format";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader({ resumePath = null, projects = [] }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasResume = !isPlaceholder(resumePath);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        {/* Animated Brand Logo */}
        <PrashantLogo href="/" className="p-logo--nav" />

        {/* Desktop navigation */}
        <nav
          className="hidden items-center gap-0.5 md:flex lg:gap-1"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-2 py-1.5 text-[13px] font-medium transition-colors lg:px-3 lg:text-sm ${
                  isActive
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <CommandPalette
            profile={profile}
            projects={projects}
            resumePath={hasResume ? resumePath : null}
            showTrigger={false}
          />

          <ThemeToggle />

          {hasResume && (
            <a
              href={resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-md border border-border px-2.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-muted md:inline-flex lg:px-3"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Resume</span>
              <span className="sr-only lg:hidden">Resume</span>
            </a>
          )}

          {/* Mobile menu toggle */}
          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle reading progress hairline attached to bottom seam of sticky header */}
      <ScrollProgressBar />

      {/* Mobile navigation drawer */}
      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navLinks={NAV_LINKS}
        pathname={pathname}
        resumePath={hasResume ? resumePath : null}
      />
    </header>
  );
}
