"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ArrowRight, Check, Copy, ExternalLink, Mail } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { FadeIn } from "@/components/FadeIn";
import { ContactFormBlock } from "@/components/ContactFormBlock";
import { InstagramIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { isPlaceholder } from "@/lib/format";

/**
 * HomeConnectSection — Chapter 06 ("Let's Connect").
 * Embeds the shared Formspree + RHF + Zod contact form directly on / alongside direct links.
 */
export function HomeConnectSection({ profile, formspreeId }) {
  const [copied, setCopied] = useState(false);

  const hasEmail = !isPlaceholder(profile?.email);
  const hasLinkedIn = !isPlaceholder(profile?.socialLinks?.linkedin);
  const hasInstagram = !isPlaceholder(profile?.socialLinks?.instagram);

  const handleCopyEmail = async () => {
    if (!hasEmail || typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: profile.email,
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  return (
    <section
      id="connect"
      className="border-t border-border bg-surface-band py-20 md:py-24"
    >
      <Container>
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="06 // LET'S CONNECT"
              title={
                <>
                  Let&apos;s build something{" "}
                  <span className="font-serif font-normal italic text-brand">
                    thoughtful
                  </span>
                </>
              }
              subtitle="Hiring for AI/ML or software internships, exploring a research idea, or just want to say hi? Send a quick note right here."
            />

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-brand/50 hover:text-brand"
            >
              Open Contact Page
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Direct human channels */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              {hasEmail && (
                <div className="rounded-2xl border border-border bg-card p-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Direct Email
                  </span>
                  <p className="mt-2 break-all text-base font-semibold text-foreground">
                    {profile.email}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={`mailto:${profile.email}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-xs font-medium text-brand-foreground transition-colors hover:bg-brand-hover"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Open mail app
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy address
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {hasLinkedIn && (
                  <a
                    href={profile.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 transition-colors hover:border-brand/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-foreground transition-colors group-hover:text-brand">
                        <LinkedInIcon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground group-hover:text-brand transition-colors">
                          LinkedIn
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Connect professionally
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-brand" aria-hidden="true" />
                  </a>
                )}

                {hasInstagram && (
                  <a
                    href={profile.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 transition-colors hover:border-brand/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-foreground transition-colors group-hover:text-brand">
                        <InstagramIcon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground group-hover:text-brand transition-colors">
                          Instagram
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Say hello casually
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-brand" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            {/* Embedded inline Formspree form */}
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-7 lg:col-span-7">
              <div className="mb-5">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  Quick Note
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Validated directly in-browser and sent securely via Formspree.
                </p>
              </div>
              <ContactFormBlock formspreeId={formspreeId} idPrefix="home-connect" />
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
