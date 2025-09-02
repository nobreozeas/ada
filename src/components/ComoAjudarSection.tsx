import { Heart, HandHeart, Handshake, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ComoAjudarSection = () => {
  const waysTHelp = [
    {
      icon: Heart,
      title: "Associe-se",
      subtitle: "Torne-se parte da mudança",
      description: "Como associado, você participa diretamente de nossas decisões e ajuda a construir um futuro mais justo para a Amazônia.",
      benefits: [
        "Participação nas assembleias gerais",
        "Voto nas decisões estratégicas",
        "Acesso a relatórios exclusivos",
        "Desconto em eventos e cursos"
      ],
      cta: "Quero me associar",
      color: "primary"
    },
    {
      icon: HandHeart,
      title: "Voluntariado",
      subtitle: "Doe seu tempo e talento",
      description: "Contribua com suas habilidades e conhecimentos para fortalecer nossas ações em prol das comunidades amazônicas.",
      benefits: [
        "Trabalho em projetos impactantes",
        "Capacitação e desenvolvimento",
        "Networking com outros voluntários",
        "Certificado de participação"
      ],
      cta: "Quero ser voluntário",
      color: "accent"
    },
    {
      icon: Handshake,
      title: "Parcerias Institucionais",
      subtitle: "Juntos somos mais fortes",
      description: "Estabeleça uma parceria estratégica conosco e multiplique o impacto de nossas ações através de colaboração institucional.",
      benefits: [
        "Projetos colaborativos",
        "Compartilhamento de expertise",
        "Visibilidade conjunta",
        "Relatórios de impacto"
      ],
      cta: "Seja parceiro",
      color: "forest-light"
    }
  ];

  const donations = [
    { amount: "R$ 30", description: "Capacita 1 jovem liderança" },
    { amount: "R$ 75", description: "Apoia 1 família ribeirinha por 1 mês" },
    { amount: "R$ 150", description: "Financia 1 workshop comunitário" },
    { amount: "R$ 300", description: "Mantém 1 projeto por 1 semana" }
  ];

  return (
    <section id="como-ajudar" className="py-20 section-forest">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Como Ajudar
          </h2>
          <div className="w-24 h-1 bg-gradient-forest mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Existem várias formas de contribuir com nossa missão. Escolha a que melhor 
            se alinha com seus valores e possibilidades para fazer parte dessa transformação.
          </p>
        </div>

        {/* Principais Formas de Ajudar */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {waysTHelp.map((way, index) => (
            <div key={index} className="card-forest">
              <div className={`w-16 h-16 bg-${way.color} rounded-full flex items-center justify-center mb-6`}>
                <way.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-primary mb-2">
                {way.title}
              </h3>
              <p className="text-accent font-medium mb-4">
                {way.subtitle}
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {way.description}
              </p>
              <ul className="space-y-2 mb-8">
                {way.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center">
                    <ArrowRight className="h-4 w-4 text-primary mr-2" />
                    <span className="text-sm text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full btn-hero">
                {way.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Seção de Doações */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-soft mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-primary mb-4">
              Faça uma Doação
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Sua contribuição financeira nos permite expandir nossos projetos e 
              alcançar mais comunidades que precisam de apoio.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4 mb-8">
            {donations.map((donation, index) => (
              <div key={index} className="border border-border rounded-lg p-6 text-center hover:border-primary transition-smooth cursor-pointer group">
                <div className="text-2xl font-bold text-primary mb-2 group-hover:text-accent transition-smooth">
                  {donation.amount}
                </div>
                <div className="text-sm text-muted-foreground">
                  {donation.description}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button className="btn-hero mr-4">
              Doar Agora
            </Button>
            <Button variant="outline" className="btn-secondary">
              Doação Recorrente
            </Button>
          </div>
        </div>

        {/* Outras Formas de Ajudar */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-primary text-center mb-8">
            Outras Formas de Contribuir
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">📢</span>
              </div>
              <h4 className="text-lg font-semibold text-primary mb-2">
                Compartilhe nossa causa
              </h4>
              <p className="text-sm text-muted-foreground">
                Divulgue nosso trabalho em suas redes sociais e amplifique nossa voz
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">🛒</span>
              </div>
              <h4 className="text-lg font-semibold text-primary mb-2">
                Produtos da Amazônia
              </h4>
              <p className="text-sm text-muted-foreground">
                Compre produtos da sociobiodiversidade amazônica em nossa loja solidária
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-forest-light rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold">📚</span>
              </div>
              <h4 className="text-lg font-semibold text-primary mb-2">
                Educação e Conscientização
              </h4>
              <p className="text-sm text-muted-foreground">
                Participe de nossos cursos e eventos educativos sobre a Amazônia
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComoAjudarSection;