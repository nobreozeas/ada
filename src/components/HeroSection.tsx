import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-amazon.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-forest-green/80 via-forest-green/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-up">
            Nascemos para defender e{" "}
            <span className="text-gradient-river bg-gradient-to-r from-sky-blue to-river-blue bg-clip-text text-transparent">
              transformar
            </span>{" "}
            a Amazônia
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto animate-fade-up" style={{animationDelay: '0.2s'}}>
            <strong>ADA – Agência de Desenvolvimento da Amazônia</strong>
            <br />
            Defesa de direitos sociais e fortalecimento das comunidades amazônicas
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up" style={{animationDelay: '0.4s'}}>
            <Button size="lg" className="btn-hero text-lg px-8 py-4">
              Associe-se
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-white/10 text-white border-white/30 hover:bg-white hover:text-primary backdrop-blur-sm"
            >
              Conheça nosso trabalho
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;