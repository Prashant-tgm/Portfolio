import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, GraduationCap, MapPin } from "lucide-react";
import {
  getAvailableProfileImage,
  getAvailableResumePath,
  getProfile,
} from "@/lib/data";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = {
  title: "About",
  description:
    "Background, engineering focus, education and approach of Prashant Jatav.",
};

const isPlaceholder = (val) => !val || String(val).startsWith("[");

function getInitials(name = "") {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

function cleanStory(text = "") {
  return text.replace(/\[PLACEHOLDER[^\]]*\]/gi, "").trim();
}

export default function AboutPage() {
  const profile = getProfile();
  const profileImage = getAvailableProfileImage();
  const resumePath = getAvailableResumePath();

  const story = cleanStory(profile.about);
  const { education = {} } = profile;
  const hasInstitution = !isPlaceholder(education.institution);
  const hasProgram = !isPlaceholder(education.program);
  const hasDates = !isPlaceholder(education.dates);
  const hasSummary = !isPlaceholder(education.summary);
  const hasEducation = hasInstitution || hasProgram || hasDates;

  const hasLocation = !isPlaceholder(profile.location);

  return (
    <main className="flex-1">
      <Container>
        <div className="py-16 flex flex-col gap-12 max-w-3xl mx-auto">
          {/* Header + profile image/placeholder */}
          <header className="flex flex-col gap-6 sm:flex-row sm:items-center">
            {profileImage ? (
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border border-border bg-muted">
                <Image
                  src={profileImage}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  className="object-cover"
                  sizes="96px"
                />
              </div>
            ) : (
              <div
                aria-label={`${profile.name} profile placeholder`}
                className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-border bg-brand text-brand-foreground text-2xl font-bold"
              >
                {getInitials(profile.name)}
              </div>
            )}

            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                About {profile.name}
              </h1>
              {!isPlaceholder(profile.headline) && (
                <p className="font-mono text-sm text-brand">
                  {profile.headline}
                </p>
              )}
              {hasLocation && (
                <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {profile.location}
                </p>
              )}
            </div>
          </header>

          {/* Story */}
          <section className="flex flex-col gap-4">
            <SectionHeading title="Background & Focus" />
            {!isPlaceholder(profile.positioningStatement) && (
              <p className="text-lg text-foreground/90 leading-relaxed">
                {profile.positioningStatement}
              </p>
            )}
            {story && (
              <p className="text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                {story}
              </p>
            )}
          </section>

          {/* Education subsection — only rendered when verified facts are supplied */}
          {hasEducation && (
            <section className="flex flex-col gap-4 border-t border-border pt-10">
              <SectionHeading title="Education" />
              <div className="rounded-xl border border-border bg-card p-6 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-brand">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1">
                  {hasProgram && (
                    <h3 className="font-semibold text-base text-foreground">
                      {education.program}
                    </h3>
                  )}
                  {hasInstitution && (
                    <p className="text-sm text-foreground/85">
                      {education.institution}
                    </p>
                  )}
                  {hasDates && (
                    <p className="font-mono text-xs text-muted-foreground">
                      {education.dates}
                    </p>
                  )}
                  {hasSummary && (
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {education.summary}
                    </p>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Actions row */}
          <section className="border-t border-border pt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-brand-foreground hover:bg-brand-hover transition-colors"
            >
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
            >
              Get in touch
            </Link>

            {resumePath && (
              <a
                href={resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Resume
              </a>
            )}
          </section>
        </div>
      </Container>
    </main>
  );
}
