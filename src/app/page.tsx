import { DemoHero } from "@/components/home/demo-hero";
import { WeaknessDashboard } from "@/components/dashboard/weakness-dashboard";
import { ImageDoubtSolver } from "@/components/doubt/image-doubt-solver";
import { SiteHeader } from "@/components/layout/site-header";
import { RoadmapGenerator } from "@/components/roadmap/roadmap-generator";
import { TutorChat } from "@/components/tutor/tutor-chat";

export default function HomePage() {
  return (
    <main className="pb-20 pt-5 sm:pb-28 sm:pt-6">
      <SiteHeader />
      <DemoHero />
      <TutorChat />
      <ImageDoubtSolver />
      <RoadmapGenerator />
      <WeaknessDashboard />
    </main>
  );
}
