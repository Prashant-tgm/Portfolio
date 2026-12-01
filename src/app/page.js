import { ChapterRail } from "@/components/ChapterRail";
import { HeroSection } from "@/components/HeroSection";
import { MarqueeRibbon } from "@/components/MarqueeRibbon";
import { HomeStorySection } from "@/components/HomeStorySection";
import { HomeWorkSection } from "@/components/HomeWorkSection";
import { HomeCraftSection } from "@/components/HomeCraftSection";
import { HomeJourneySection } from "@/components/HomeJourneySection";
import { HomeConnectSection } from "@/components/HomeConnectSection";
import {
  getAvailableProfileImage,
  getAvailableResumePath,
  getFeaturedProjects,
  getProfile,
} from "@/lib/data";

export const metadata = {
  title: "Prashant",
  description:
    "Prashant Jatav — AI/ML Engineer & Software Developer at IIT Roorkee. Explore practical AI systems, engineering software, and research case studies.",
};

export default function HomePage() {
  const profile = getProfile();
  const profileImage = getAvailableProfileImage();
  const resumePath = getAvailableResumePath();
  const featuredProjects = getFeaturedProjects();
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID || "";

  return (
    <main className="relative flex-1 w-full">
      <ChapterRail />

      <HeroSection
        profile={profile}
        profileImage={profileImage}
        resumePath={resumePath}
      />

      <MarqueeRibbon />

      <HomeStorySection profile={profile} />

      <HomeWorkSection featuredProjects={featuredProjects} />

      <HomeCraftSection />

      <HomeJourneySection profile={profile} />

      <HomeConnectSection profile={profile} formspreeId={formspreeId} />
    </main>
  );
}
