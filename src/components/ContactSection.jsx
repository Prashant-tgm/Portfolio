"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Mail, Copy, Check, ExternalLink } from "lucide-react";
import { LinkedInIcon, InstagramIcon } from "@/components/icons/BrandIcons";
import { ContactFormBlock } from "@/components/ContactFormBlock";
import { isPlaceholder } from "@/lib/format";

/**
 * ContactSection — direct contact cards (Email, LinkedIn, Instagram) + shared Formspree form.
 */
export function ContactSection({ email, socialLinks = {}, formspreeId }) {
  const [copied, setCopied] = useState(false);

  const hasEmail = !isPlaceholder(email);
  const hasLinkedIn = !isPlaceholder(socialLinks.linkedin);
  const hasInstagram = !isPlaceholder(socialLinks.instagram);

  const handleCopyEmail = async () => {
    if (!hasEmail || typeof navigator === "undefined" || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      toast.success("Email copied to clipboard", { description: email });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Clipboard unavailable");
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
      {/* Direct channels column */}
      <div className="flex flex-col gap-4 lg:col-span-2">
        <h2 className="text-xl font-semibold tracking-tight">Direct Contact</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Reach out directly via email or connect on social channels.
        </p>

        {/* Email */}
        <div className="rounded-xl border border-border bg-card p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-foreground">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold">Email</p>
                <p className="text-xs text-muted-foreground">
                  {hasEmail ? email : "Email address pending"}
                </p>
              </div>
            </div>

            {!hasEmail && (
              <span className="rounded-full bg-muted px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                Pending
              </span>
            )}
          </div>

          {hasEmail && (
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 rounded-md bg-brand px-3 py-1.5 text-xs font-medium text-brand-foreground hover:bg-brand-hover transition-colors"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Open mail app
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium hover:bg-muted transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy email
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* LinkedIn */}
        {hasLinkedIn ? (
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-brand/50 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-foreground group-hover:text-brand transition-colors">
                <LinkedInIcon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold group-hover:text-brand transition-colors">
                  LinkedIn
                </p>
                <p className="text-xs text-muted-foreground">
                  Professional profile
                </p>
              </div>
            </div>
            <ExternalLink
              className="h-4 w-4 text-muted-foreground group-hover:text-brand transition-colors"
              aria-hidden="true"
            />
          </a>
        ) : (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-card/50 p-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <LinkedInIcon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold">LinkedIn</p>
                <p className="text-xs text-muted-foreground">
                  Professional profile
                </p>
              </div>
            </div>
            <span className="rounded-full bg-muted px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
              Link pending
            </span>
          </div>
        )}

        {/* Instagram */}
        {hasInstagram ? (
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-brand/50 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-foreground group-hover:text-brand transition-colors">
                <InstagramIcon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold group-hover:text-brand transition-colors">
                  Instagram
                </p>
                <p className="text-xs text-muted-foreground">
                  Connect on Instagram
                </p>
              </div>
            </div>
            <ExternalLink
              className="h-4 w-4 text-muted-foreground group-hover:text-brand transition-colors"
              aria-hidden="true"
            />
          </a>
        ) : (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-card/50 p-4">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <InstagramIcon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold">Instagram</p>
                <p className="text-xs text-muted-foreground">
                  Connect on Instagram
                </p>
              </div>
            </div>
            <span className="rounded-full bg-muted px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
              Link pending
            </span>
          </div>
        )}
      </div>

      {/* Message form column */}
      <div className="rounded-xl border border-border bg-card p-6 lg:col-span-3">
        <h2 className="text-xl font-semibold tracking-tight mb-1">
          Send a Message
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Have a project idea, collaboration inquiry or opportunity? Drop a note below.
        </p>

        <ContactFormBlock formspreeId={formspreeId} idPrefix="contact-page" />
      </div>
    </div>
  );
}
