import { FloatingNav } from "@/components/FloatingNav";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ResearchSection } from "@/components/ResearchSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <FloatingNav />
      <main>
        <Hero />
        <ProjectsSection />
        <ResearchSection />
      </main>
      <Footer />
    </>
  );
}
