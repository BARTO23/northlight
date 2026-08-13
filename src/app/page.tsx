import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import ProjectsShowcase from "@/components/sections/ProjectsShowcase";
import BentoFeatures from "@/components/sections/BentoFeatures";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProjectsShowcase />
        <BentoFeatures />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
    </>
  );
}
