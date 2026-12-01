import { ExternalLink } from "lucide-react";
import {
  GitHubIcon,
  CodeForcesIcon,
  CodeChefIcon,
  LeetCodeIcon,
  KaggleIcon,
} from "@/components/icons/BrandIcons";

const isPlaceholder = (val) => !val || String(val).startsWith("[");

/**
 * CodingProfiles — dedicated digital presence section for code & competitive programming profiles:
 * GitHub, Codeforces, CodeChef, LeetCode, Kaggle.
 * When a URL is still a placeholder, displays a non-clickable card noting "Link pending".
 */
export function CodingProfiles({ socialLinks = {}, codingProfiles = {} }) {
  const platforms = [
    {
      key: "github",
      label: "GitHub",
      subtitle: "Open source & repositories",
      url: socialLinks.github,
      Icon: GitHubIcon,
    },
    {
      key: "codeforces",
      label: "Codeforces",
      subtitle: "Competitive programming",
      url: codingProfiles.codeforces,
      Icon: CodeForcesIcon,
    },
    {
      key: "codechef",
      label: "CodeChef",
      subtitle: "Competitive programming",
      url: codingProfiles.codechef,
      Icon: CodeChefIcon,
    },
    {
      key: "leetcode",
      label: "LeetCode",
      subtitle: "DSA & problem solving",
      url: codingProfiles.leetcode,
      Icon: LeetCodeIcon,
    },
    {
      key: "kaggle",
      label: "Kaggle",
      subtitle: "Datasets, notebooks & ML",
      url: codingProfiles.kaggle,
      Icon: KaggleIcon,
    },
  ];

  return (
    <section aria-labelledby="coding-profiles-heading" className="flex flex-col gap-4">
      <div>
        <h2 id="coding-profiles-heading" className="text-xl font-semibold tracking-tight">
          Coding &amp; Data Science Profiles
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Find my repositories, competitive programming profiles and data-science work across platforms.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {platforms.map(({ key, label, subtitle, url, Icon }) => {
          const isReal = !isPlaceholder(url);

          if (isReal) {
            return (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-brand/50 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground group-hover:text-brand transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground group-hover:text-brand transition-colors">
                      {label}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {subtitle}
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-brand transition-colors"
                  aria-hidden="true"
                />
              </a>
            );
          }

          return (
            <div
              key={key}
              className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-border bg-card/50 p-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {subtitle}
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-full bg-muted px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                Link pending
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
