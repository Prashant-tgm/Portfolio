import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { getProfile } from "@/lib/data";

export function ContactCTA() {
  const profile = getProfile();
  const isPlaceholder = (val) => !val || String(val).startsWith("[");

  return (
    <section className="py-16 border-t border-border">
      <div className="rounded-2xl bg-muted px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold tracking-tight">Let&apos;s connect</h2>
          <p className="text-muted-foreground text-base leading-relaxed max-w-md">
            Have a project in mind, a question, or just want to say hi? I&apos;d love
            to hear from you.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground hover:bg-brand-hover transition-colors"
          >
            Get in touch <ArrowRight size={16} />
          </Link>

          {!isPlaceholder(profile.email) && (
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium hover:bg-background transition-colors"
            >
              <Mail size={16} />
              Email me
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
