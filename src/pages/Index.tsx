import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import QuemSomosSection from "@/components/QuemSomosSection";
import OQueFazemosSection from "@/components/OQueFazemosSection";
import TransparenciaSection from "@/components/TransparenciaSection";
import ComoAjudarSection from "@/components/ComoAjudarSection";
import InformeSeSection from "@/components/InformeSeSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <QuemSomosSection />
      <OQueFazemosSection />
      <TransparenciaSection />
      <ComoAjudarSection />
      <InformeSeSection />
      <Footer />
    </div>
  );
};

export default Index;
