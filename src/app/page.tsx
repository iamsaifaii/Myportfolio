import Hero from "@/components/sections/Hero";
import MarqueeLogos from "@/components/sections/MarqueeLogos";
import AboutStatement from "@/components/sections/AboutStatement";
import SelectedWork from "@/components/sections/SelectedWork";
import BestProjects from "@/components/sections/BestProjects";
import ServicesSection from "@/components/sections/ServicesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FaqSection from "@/components/sections/FaqSection";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <main className="w-full min-h-screen bg-white">
      <Hero />
      <MarqueeLogos />
      <AboutStatement />
      <SelectedWork />
      <BestProjects />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <Footer />
    </main>
  );
}
