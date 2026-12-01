import Link from "next/link";
import { ArrowRight, Award, ExternalLink, GraduationCap } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { FadeIn } from "@/components/FadeIn";
import {
  CodeChefIcon,
  CodeForcesIcon,
  GitHubIcon,
  KaggleIcon,
  LeetCodeIcon,
} from "@/components/icons/BrandIcons";
import {
  getPublishedAchievements,
  getPublishedExperience,
} from "@/lib/data";
import { isPlaceholder } from "@/lib/format";

function extractHandle(url = "") {
  try {
    const cleaned = String(url).trim().replace(/\/+$/, "");
    return cleaned.split("/").pop() || "";
  } catch {
    return "";
  }
}

export function HomeJourneySection({ profile }) {
  const experiences = getPublishedExperience();
  const achievements = getPublishedAchievements();
  const { education = {}, socialLinks = {}, codingProfiles = {} } = profile;

  const platforms = [
    {
      key: "github",
      label: "GitHub",
      role: "Repositories & code",
      url: socialLinks.github,
      Icon: GitHubIcon,
    },
    {
      key: "leetcode",
      label: "LeetCode",
      role: "Algorithms & DSA",
      url: codingProfiles.leetcode,
      Icon: LeetCodeIcon,
    },
    {
      key: "codeforces",
      label: "Codeforces",
      role: "Competitive contests",
      url: codingProfiles.codeforces,
      Icon: CodeForcesIcon,
    },
    {
      key: "codechef",
      label: "CodeChef",
      role: "Problem solving",
      url: codingProfiles.codechef,
      Icon: CodeChefIcon,
    },
    {
      key: "kaggle",
      label: "Kaggle",
      role: "Data & notebooks",
      url: codingProfiles.kaggle,
      Icon: KaggleIcon,
    },
  ];

  const hasEducation =
    !isPlaceholder(education.institution) || !isPlaceholder(education.program);

  return (
    <section
      id="journey"
      className="border-t border-border bg-background py-20 md:py-24"
    >
      <Container>
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="05 // JOURNEY & PROFILES"
              title={
                <>
                  Milestones &amp;{" "}
                  <span className="font-serif font-normal italic text-brand">
                    coding footprints
                  </span>
                </>
              }
              subtitle="Ongoing undergraduate training alongside verified competitive programming and engineering communities."
            />

            <Link
              href="/experience"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-brand/50 hover:text-brand"
            >
              Go inside Experience
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left column: Verified Timeline */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="rounded-2xl border border-border bg-card p-6">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Academic &amp; Experience Log
                </span>

                <ol className="relative mt-5 flex flex-col gap-6 border-l border-border pl-6">
                  {hasEducation && (
                    <li className="relative flex flex-col gap-1">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[31px] top-1 flex size-4 items-center justify-center rounded-full border border-brand bg-background"
                      >
                        <span className="size-1.5 rounded-full bg-brand" />
                      </span>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-brand">
                          <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                          {education.dates || "Present"}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-foreground">
                        {education.institution}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        B.Tech in {education.program}
                      </p>
                    </li>
                  )}

                  {experiences.slice(0, 2).map((item) => (
                    <li
                      key={item.id ?? item.title}
                      className="relative flex flex-col gap-1"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-1.5 size-2.5 rounded-full border border-border bg-muted"
                      />
                      {!isPlaceholder(item.startDate) && (
                        <span className="font-mono text-xs text-muted-foreground">
                          {item.startDate}
                          {!isPlaceholder(item.endDate) ? ` – ${item.endDate}` : " – Present"}
                        </span>
                      )}
                      <h3 className="text-sm font-semibold text-foreground">
                        {item.title}
                      </h3>
                      {!isPlaceholder(item.organization) && (
                        <p className="text-xs text-muted-foreground">
                          {item.organization}
                        </p>
                      )}
                    </li>
                  ))}

                  {achievements.slice(0, 1).map((ach) => (
                    <li
                      key={ach.id ?? ach.title}
                      className="relative flex flex-col gap-1"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-1.5 size-2.5 rounded-full border border-brand/60 bg-brand/30"
                      />
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-brand">
                        <Award className="h-3 w-3" aria-hidden="true" />
                        Recognition
                      </span>
                      <h3 className="text-sm font-semibold text-foreground">
                        {ach.title}
                      </h3>
                    </li>
                  ))}
                </ol>

                {experiences.length === 0 && achievements.length === 0 && (
                  <p className="mt-5 rounded-xl border border-dashed border-border bg-muted/40 p-3.5 text-xs leading-relaxed text-muted-foreground">
                    Verified internships, labs, and competition records will populate here chronologically as finalized.
                  </p>
                )}
              </div>
            </div>

            {/* Right column: Interactive Coding & Research Arena */}
            <div className="flex flex-col gap-4 lg:col-span-7">
              <div className="rounded-2xl border border-border bg-card p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Active Coding &amp; Data Platforms
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {platforms.filter((p) => !isPlaceholder(p.url)).length} verified
                  </span>
                </div>

                <div className="flex flex-col divide-y divide-border/70">
                  {platforms.map(({ key, label, role, url, Icon }) => {
                    const active = !isPlaceholder(url);
                    const handle = active ? extractHandle(url) : null;

                    if (!active) {
                      return (
                        <div
                          key={key}
                          className="flex items-center justify-between py-3.5 text-muted-foreground"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex size-9 items-center justify-center rounded-lg bg-muted">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground">{label}</p>
                              <p className="text-xs">{role}</p>
                            </div>
                          </div>
                          <span className="font-mono text-[11px]">Pending</span>
                        </div>
                      );
                    }

                    return (
                      <a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group -mx-2 flex items-center justify-between rounded-xl px-2 py-3.5 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-foreground transition-colors group-hover:text-brand">
                              {label}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                              {role}
                            </p>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          {handle && (
                            <span className="hidden rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground sm:inline">
                              @{handle}
                            </span>
                          )}
                          <ExternalLink
                            className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                            aria-hidden="true"
                          />
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
