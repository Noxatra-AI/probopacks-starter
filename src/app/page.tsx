import HeroSection from "@/components/sections/HeroSection";
import BentoSection from "@/components/sections/BentoSection";
// import ContactSection from "@/components/sections/ContactSection"; // Add your sections here

export default function Home() {
  return (
    <>
      <HeroSection />
      <BentoSection />
      {/*
        Add more sections here:
        <ServicesSection />
        <TestimonialsSection />
        <PricingSection />
        <ContactSection />
      */}
    </>
  );
}
