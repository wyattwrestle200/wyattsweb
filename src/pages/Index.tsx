import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import PricingSection from "@/components/PricingSection";
import SampleWorkSection from "@/components/SampleWorkSection";
import TeamSection from "@/components/TeamSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import SplashScreen from "@/components/SplashScreen";
import PageTransition from "@/components/PageTransition";
import SectionReveal from "@/components/SectionReveal";
import { Toaster } from "@/components/ui/toaster";

const Index = () => {
  // Show the intro once per visit, not every time someone returns to the homepage
  const [showSplash, setShowSplash] = useState(
    () => typeof window === "undefined" || !sessionStorage.getItem("splashSeen")
  );
  const handleSplashComplete = useCallback(() => {
    sessionStorage.setItem("splashSeen", "1");
    setShowSplash(false);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      </AnimatePresence>

      {!showSplash && (
        <PageTransition>
          <div className="min-h-screen bg-background">
            <Navigation />
            <main>
              <HeroSection />
              <SectionReveal>
                <ServicesSection />
              </SectionReveal>
              <SectionReveal>
                <SampleWorkSection />
              </SectionReveal>
              <SectionReveal>
                <PricingSection />
              </SectionReveal>
              <SectionReveal direction="left">
                <TeamSection />
              </SectionReveal>
              <SectionReveal direction="right">
                <AboutSection />
              </SectionReveal>
              <SectionReveal>
                <ContactSection />
              </SectionReveal>
            </main>
            <Footer />
            <Toaster />
          </div>
        </PageTransition>
      )}
    </>
  );
};

export default Index;
