import { Heart, Users, Shield } from "lucide-react";

const QuemSomosSection = () => {
  const values = [
    {
      icon: Heart,
      title: "Paixão pela Amazônia",
      description: "Dedicamos nossa energia e conhecimento para proteger e valorizar o patrimônio natural e cultural amazônico."
    },
    {
      icon: Users,
      title: "Empoderamento Comunitário",
      description: "Fortalecemos as comunidades locais através de capacitação, organização social e desenvolvimento sustentável."
    },
    {
      icon: Shield,
      title: "Defesa de Direitos",
      description: "Lutamos pela garantia dos direitos fundamentais das populações amazônicas e pela justiça socioambiental."
    }
  ];

  return (
    <section id="quem-somos" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Quem Somos
          </h2>
          <div className="w-24 h-1 bg-gradient-forest mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A <strong>ADA – Agência de Desenvolvimento da Amazônia</strong> é uma associação civil sem fins lucrativos, 
            fundada com o propósito de defender os direitos sociais e promover o desenvolvimento sustentável 
            da região amazônica. Nossa missão é fortalecer as comunidades locais, proteger o meio ambiente 
            e garantir que as vozes dos povos amazônicos sejam ouvidas e respeitadas.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="card-forest text-center hover:scale-105 transition-smooth"
            >
              <div className="w-16 h-16 bg-gradient-forest rounded-full flex items-center justify-center mx-auto mb-6">
                <value.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-4">
                {value.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-secondary/30 to-sky-blue/20 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-6">
                Nossa Visão de Futuro
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Sonhamos com uma Amazônia onde as comunidades locais sejam protagonistas 
                de seu próprio desenvolvimento, onde a biodiversidade seja preservada para 
                as futuras gerações, e onde os direitos humanos sejam plenamente respeitados 
                e garantidos.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Trabalhamos todos os dias para transformar essa visão em realidade, 
                construindo pontes entre conhecimento tradicional e inovação, 
                entre conservação e desenvolvimento, entre o local e o global.
              </p>
            </div>
            <div className="text-center">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-soft">
                  <div className="text-3xl font-bold text-primary mb-2">25+</div>
                  <div className="text-sm text-muted-foreground">Projetos Ativos</div>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-soft">
                  <div className="text-3xl font-bold text-accent mb-2">50+</div>
                  <div className="text-sm text-muted-foreground">Comunidades Atendidas</div>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-soft">
                  <div className="text-3xl font-bold text-forest-light mb-2">1000+</div>
                  <div className="text-sm text-muted-foreground">Pessoas Impactadas</div>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-soft">
                  <div className="text-3xl font-bold text-river-blue mb-2">8</div>
                  <div className="text-sm text-muted-foreground">Anos de Atuação</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuemSomosSection;