import { useRef } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import SMESection from "@/components/SMESection";
import EarlyAccessSection from "@/components/EarlyAccessSection";
import Footer from "@/components/Footer";
const Index = () => {
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onGetStarted={scrollToForm} />
      <HeroSection onGetStarted={scrollToForm} />
      <ProblemSection />
      <SolutionSection />
      <TestimonialsSection />
      <SMESection />
      <EarlyAccessSection formRef={formRef} />
      <Footer />
    </div>
  );
};

export default Index;