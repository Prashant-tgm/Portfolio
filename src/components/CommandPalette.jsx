"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Command } from "cmdk";
import { toast } from "sonner";
import {
  ArrowRight,
  Check,
  Compass,
  Copy,
  FileText,
  FolderGit2,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
  Wrench,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useSmoothScroll } from "@/components/LenisProvider";
import { isPlaceholder } from "@/lib/format";
import {
  CodeChefIcon,
  CodeForcesIcon,
  GitHubIcon,
  KaggleIcon,
  LeetCodeIcon,
  LinkedInIcon,
} from "@/components/icons/BrandIcons";

const HOME_CHAPTERS = [
  { id: "hero", label: "01 · Overview", keywords: "hero top home intro" },
  { id: "story", label: "02 · The Person", keywords: "about bio education iit roorkee" },
  { id: "work", label: "03 · Selected Work", keywords: "projects portfolio case studies" },
  { id: "craft", label: "04 · How I Build", keywords: "skills stack capabilities" },
  { id: "journey", label: "05 · Journey & Arena", keywords: "experience leetcode codeforces kaggle" },
  { id: "connect", label: "06 · Let's Connect", keywords: "contact email message form" },
];

const SITE_PAGES = [
  { href: "/projects", label: "All Projects & Filters", icon: FolderGit2, keywords: "work portfolio grid" },
  { href: "/about", label: "About & Education", icon: User, keywords: "story bio background" },
  { href: "/skills", label: "Skills Matrix", icon: Wrench, keywords: "tools capabilities tech" },
  { href: "/experience", label: "Experience & Achievements", icon: Sparkles, keywords: "milestones internships" },
  { href: "/contact", label: "Full Contact Page", icon: Mail, keywords: "message inquiry form" },
];

export function CommandPalette({
  profile,
  projects = [],
  resumePath = null,
  showTrigger = false,
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navigateChapter = (chapterId) => {
    setOpen(false);
    if (pathname === "/") {
      window.setTimeout(() => scrollTo(chapterId), 80);
      return;
    }
    router.push(`/#${chapterId}`);
  };

  const navigateRoute = (href) => {
    setOpen(false);
    router.push(href);
  };

  const openExternal = (url) => {
    setOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyEmail = async () => {
    if (isPlaceholder(profile?.email) || !navigator?.clipboard) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard", {
        description: profile.email,
      });
      window.setTimeout(() => setCopied(false), 1800);
      setOpen(false);
    } catch {
      toast.error("Could not copy email — click email link instead");
    }
  };

  const toggleTheme = () => {
    const next = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(next);
    toast.success(`Switched to ${next} mode`);
    setOpen(false);
  };

  const socialItems = [
    { label: "GitHub Profile", url: profile?.socialLinks?.github, Icon: GitHubIcon },
    { label: "LinkedIn Profile", url: profile?.socialLinks?.linkedin, Icon: LinkedInIcon },
    { label: "LeetCode Profile", url: profile?.codingProfiles?.leetcode, Icon: LeetCodeIcon },
    { label: "Codeforces Profile", url: profile?.codingProfiles?.codeforces, Icon: CodeForcesIcon },
    { label: "CodeChef Profile", url: profile?.codingProfiles?.codechef, Icon: CodeChefIcon },
    { label: "Kaggle Profile", url: profile?.codingProfiles?.kaggle, Icon: KaggleIcon },
  ].filter((item) => !isPlaceholder(item.url));

  return (
    <>
      {showTrigger && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open quick navigation menu (Ctrl+K or Command+K)"
          className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-border bg-muted/60 px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:border-foreground/25 hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden lg:inline">Jump</span>
          <kbd className="rounded border border-border bg-background px-1.5 py-0.5 text-[10px] leading-none text-muted-foreground">
            ⌘K
          </kbd>
        </button>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          className="max-w-lg overflow-hidden p-0 gap-0 border border-border bg-popover shadow-xl"
        >
          <DialogTitle className="sr-only">Quick navigation palette</DialogTitle>
          <DialogDescription className="sr-only">
            Search chapters, case studies, pages, and quick portfolio actions.
          </DialogDescription>

          <Command className="flex flex-col bg-transparent text-popover-foreground">
            <div className="flex items-center gap-2.5 border-b border-border px-3.5">
              <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <Command.Input
                autoFocus
                placeholder="Jump to chapter, case study, or action..."
                className="h-11 w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
              />
              <kbd className="hidden sm:inline-block rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                ESC
              </kbd>
            </div>

            <Command.List className="max-h-[340px] overflow-y-auto p-2">
              <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
                No matching sections or projects found.
              </Command.Empty>

              <Command.Group
                heading="Scroll Chapters (Home)"
                className="px-1 py-1 text-[11px] font-mono uppercase tracking-wider text-muted-foreground"
              >
                {HOME_CHAPTERS.map((chapter) => (
                  <Command.Item
                    key={chapter.id}
                    value={`${chapter.label} ${chapter.keywords}`}
                    onSelect={() => navigateChapter(chapter.id)}
                    className="mt-0.5 flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-sm font-sans normal-case tracking-normal text-foreground transition-colors aria-selected:bg-muted aria-selected:text-brand"
                  >
                    <span className="flex items-center gap-2.5">
                      <Compass className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                      <span>{chapter.label}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </Command.Item>
                ))}
              </Command.Group>

              {projects.length > 0 && (
                <Command.Group
                  heading="Case Studies"
                  className="mt-2 px-1 py-1 text-[11px] font-mono uppercase tracking-wider text-muted-foreground"
                >
                  {projects.map((project) => (
                    <Command.Item
                      key={project.slug}
                      value={`${project.title} ${project.category}`}
                      onSelect={() => navigateRoute(`/projects/${project.slug}`)}
                      className="mt-0.5 flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm font-sans normal-case tracking-normal text-foreground transition-colors aria-selected:bg-muted aria-selected:text-brand"
                    >
                      <span className="truncate">{project.title}</span>
                      <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                        {project.category}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>
              )}

              <Command.Group
                heading="Pages"
                className="mt-2 px-1 py-1 text-[11px] font-mono uppercase tracking-wider text-muted-foreground"
              >
                {SITE_PAGES.map(({ href, label, icon: Icon, keywords }) => (
                  <Command.Item
                    key={href}
                    value={`${label} ${keywords}`}
                    onSelect={() => navigateRoute(href)}
                    className="mt-0.5 flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-sans normal-case tracking-normal text-foreground transition-colors aria-selected:bg-muted aria-selected:text-brand"
                  >
                    <Icon className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                    <span>{label}</span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group
                heading="Quick Actions"
                className="mt-2 px-1 py-1 text-[11px] font-mono uppercase tracking-wider text-muted-foreground"
              >
                {!isPlaceholder(profile?.email) && (
                  <Command.Item
                    value={`copy email ${profile.email}`}
                    onSelect={copyEmail}
                    className="mt-0.5 flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-sm font-sans normal-case tracking-normal text-foreground transition-colors aria-selected:bg-muted aria-selected:text-brand"
                  >
                    <span className="flex items-center gap-2.5">
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                      )}
                      <span>Copy Email ({profile.email})</span>
                    </span>
                  </Command.Item>
                )}

                <Command.Item
                  value="toggle theme light dark mode"
                  onSelect={toggleTheme}
                  className="mt-0.5 flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-sans normal-case tracking-normal text-foreground transition-colors aria-selected:bg-muted aria-selected:text-brand"
                >
                  {resolvedTheme === "dark" ? (
                    <Sun className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  ) : (
                    <Moon className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                  )}
                  <span>Switch to {resolvedTheme === "dark" ? "Light" : "Dark"} Theme</span>
                </Command.Item>

                {!isPlaceholder(resumePath) && (
                  <Command.Item
                    value="open resume pdf cv"
                    onSelect={() => openExternal(resumePath)}
                    className="mt-0.5 flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-sans normal-case tracking-normal text-foreground transition-colors aria-selected:bg-muted aria-selected:text-brand"
                  >
                    <FileText className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                    <span>Open Resume (PDF)</span>
                  </Command.Item>
                )}

                {socialItems.map(({ label, url, Icon }) => (
                  <Command.Item
                    key={label}
                    value={label}
                    onSelect={() => openExternal(url)}
                    className="mt-0.5 flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-sans normal-case tracking-normal text-foreground transition-colors aria-selected:bg-muted aria-selected:text-brand"
                  >
                    <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                    <span>{label}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
