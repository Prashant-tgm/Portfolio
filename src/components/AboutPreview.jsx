import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProfile } from "@/lib/data";

function getInitials(name = "") {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function stripPlaceholders(text = "") {
  return text.replace(/\[PLACEHOLDER[^\]]*\]/gi, "").trim();
}

export function AboutPreview() {
  const profile = getProfile();

  const rawAbout = profile.about || "";
  const cleaned = stripPlaceholders(rawAbout);
  const excerpt =
    cleaned.length > 200
      ? cleaned.slice(0, 200).replace(/\s+\S*$/, "") + "…"
      : cleaned;

  return (
    <section className="py-16 border-t border-border">
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        {/* Monogram avatar */}
        <div
          aria-hidden="true"
          className="shrink-0 flex items-center justify-center rounded-full bg-brand text-brand-foreground font-bold text-xl w-16 h-16"
        >
          {getInitials(profile.name)}
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-2xl font-bold tracking-tight">About me</h2>
          {excerpt && (
            <p className="text-muted-foreground leading-relaxed text-base">
              {excerpt}
            </p>
          )}
          <Link
            href="/about"
            className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:text-brand-hover transition-colors"
          >
            Read more <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
