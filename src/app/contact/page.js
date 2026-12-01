import { getProfile } from "@/lib/data";
import { Container } from "@/components/Container";
import { ContactSection } from "@/components/ContactSection";
import { CodingProfiles } from "@/components/CodingProfiles";

export const metadata = {
  title: "Contact",
  description:
    "Get in touch with Prashant Jatav via email, LinkedIn, Instagram or contact form, and explore coding profiles.",
};

export default function ContactPage() {
  const profile = getProfile();
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID || "";

  return (
    <main className="flex-1">
      <Container>
        <div className="py-16 flex flex-col gap-14 max-w-4xl mx-auto">
          <header className="flex flex-col gap-3">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Contact
            </h1>
            <p className="max-w-2xl text-muted-foreground leading-relaxed">
              Interested in collaborating on AI/ML projects, software engineering roles, or technical discussions? Send a message or connect directly.
            </p>
          </header>

          {/* Direct channels + Formspree contact form */}
          <ContactSection
            email={profile.email}
            socialLinks={profile.socialLinks}
            formspreeId={formspreeId}
          />

          {/* Coding & data-science digital presence */}
          <div className="border-t border-border pt-12">
            <CodingProfiles
              socialLinks={profile.socialLinks}
              codingProfiles={profile.codingProfiles}
            />
          </div>
        </div>
      </Container>
    </main>
  );
}
