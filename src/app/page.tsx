import Hero from "@/components/Hero";
import KeyBenefits from "@/components/KeyBenefits";
import CompatibleApplications from "@/components/CompatibleApplications";
import TrustStrip from "@/components/TrustStrip";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import AboutUs from "@/components/AboutUs";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-brand-white text-brand-blueDark">
      <main>
        <Hero />
        <AboutUs />
        <KeyBenefits />
        <CompatibleApplications />
        <TrustStrip />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
