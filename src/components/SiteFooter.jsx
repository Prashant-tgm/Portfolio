import Link from "next/link";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, InstagramIcon } from "@/components/icons/BrandIcons";
import { profile } from "@/data/profile";

const SOCIAL_CONFIG = [
  { key: "github",    Icon: GitHubIcon,    label: "GitHub" },
  { key: "linkedin",  Icon: LinkedInIcon,  label: "LinkedIn" },
  { key: "instagram", Icon: InstagramIcon, label: "Instagram" },
];

const QUICK_NAV = [
  { label: "Home",        href: "/" },
  { label: "Projects",    href: "/projects" },
  { label: "About",       href: "/about" },
  { label: "Skills",      href: "/skills" },
  { label: "Experience",  href: "/experience" },
  { label: "Contact",     href: "/contact" },
];

export async function SiteFooter() {
  "use cache";
  const year = new Date().getFullYear();
  const { name, socialLinks, email, education } = profile;

  // Build social links — skip placeholders (values starting with "[")
  const socials = [
    ...SOCIAL_CONFIG
      .filter(({ key }) => socialLinks?.[key] && !socialLinks[key].startsWith("["))
      .map(({ key, Icon, label }) => ({
        key,
        href: socialLinks[key],
        Icon,
        label,
        external: true,
      })),
    ...(email && !email.startsWith("[")
      ? [{ key: "email", href: `mailto:${email}`, Icon: Mail, label: "Email", external: false }]
      : []),
  ];

  return (
    <footer className="border-t border-border bg-background">
      {/* Main footer grid */}
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* Col 1: Brand / identity */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="inline-flex w-fit items-baseline gap-1.5 font-semibold tracking-tight text-foreground transition-colors hover:text-brand"
            >
              {name}
              <span className="font-mono text-[11px] font-normal text-muted-foreground">
                / IITR&apos;28
              </span>
            </Link>
            <p className="max-w-[28ch] text-sm leading-relaxed text-muted-foreground">
              {education?.program && `${education.program} · `}
              {education?.institution || "IIT Roorkee"} — building practical AI systems &amp; software tools.
            </p>

            {/* Social icons */}
            {socials.length > 0 && (
              <div className="flex items-center gap-3" aria-label="Social links">
                {socials.map(({ key, href, Icon, label, external }) => (
                  <a
                    key={key}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="text-muted-foreground transition-colors hover:text-brand"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Col 2: Quick navigation */}
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Navigate
            </p>
            <nav aria-label="Footer navigation" className="flex flex-col gap-2">
              {QUICK_NAV.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-brand"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 3: Availability / contact CTA */}
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Availability
            </p>
            <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-2">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/50" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                <span className="text-sm font-medium text-foreground">
                  Open to opportunities
                </span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                AI/ML &amp; Software Engineering internships · Research collaborations
              </p>
              {email && !email.startsWith("[") && (
                <a
                  href={`mailto:${email}`}
                  className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-brand transition-colors hover:text-brand-hover"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {email}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {year}{" "}
            <Link href="/" className="font-medium text-foreground transition-colors hover:text-brand">
              {name}
            </Link>
            {" "}· All rights reserved.
          </p>
          <p className="font-mono">
            Built with Next.js · Tailwind CSS · shadcn/ui
          </p>
        </div>
      </div>
    </footer>
  );
}
