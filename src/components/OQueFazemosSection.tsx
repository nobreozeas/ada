import { Users, Megaphone, FileText, Leaf, Gavel, Target } from "lucide-react";

const OQueFazemosSection = () => {
  const pillars = [
    {
      icon: Users,
      title: "Fortalecimento de Comunidades e Direitos",
      description: "Capacitação, apoio jurídico e projetos sociais para empoderar as comunidades amazônicas.",
      items: [
        "Workshops de capacitação e liderança",
        "Assessoria jurídica especializada",
        "Projetos de geração de renda sustentável",
        "Programas de educação ambiental"
      ]
    },
    {
      icon: Megaphone,
      title: "Advocacy e Mobilização Social",
      description: "Campanhas, eventos e articulação política para amplificar as vozes amazônicas.",
      items: [
        "Campanhas de conscientização",
        "Eventos e seminários",
        "Articulação com movimentos sociais",
        "Incidência em políticas públicas"
      ]
    },
    {
      icon: FileText,
      title: "Transparência & Governança",
      description: "Relatórios, compliance e prestação de contas para uma gestão responsável.",
      items: [
        "Relatórios anuais detalhados",
        "Código de ética rigoroso",
        "Auditoria externa independente",
        "Participação social na governança"
      ]
    }
  ];

  const areas = [
    {
      icon: Leaf,
      title: "Conservação Ambiental",
      description: "Proteção da biodiversidade e dos ecossistemas amazônicos"
    },
    {
      icon: Gavel,
      title: "Direitos Humanos",
      description: "Defesa dos direitos das populações tradicionais e vulneráveis"
    },
    {
      icon: Target,
      title: "Desenvolvimento Sustentável",
      description: "Promoção de alternativas econômicas sustentáveis"
    }
  ];

  return (
    <section id="o-que-fazemos" className="py-20 section-forest">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            O Que Fazemos
          </h2>
          <div className="w-24 h-1 bg-gradient-forest mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Nossa atuação se baseia em três pilares fundamentais que se complementam 
            para gerar impacto real na vida das comunidades amazônicas.
          </p>
        </div>

        {/* Três Pilares */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {pillars.map((pillar, index) => (
            <div key={index} className="card-forest">
              <div className="w-16 h-16 bg-gradient-forest rounded-full flex items-center justify-center mb-6">
                <pillar.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-4">
                {pillar.title}
              </h3>
              <p className="text-muted-foreground mb-6">
                {pillar.description}
              </p>
              <ul className="space-y-2">
                {pillar.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Áreas de Atuação */}
        <div id="areas-atuacao" className="mb-16">
          <h3 className="text-3xl font-bold text-primary text-center mb-12">
            Áreas de Atuação
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {areas.map((area, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-soft text-center hover:shadow-forest transition-smooth">
                <div className="w-12 h-12 bg-gradient-river rounded-full flex items-center justify-center mx-auto mb-4">
                  <area.icon className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-primary mb-3">
                  {area.title}
                </h4>
                <p className="text-muted-foreground text-sm">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Projetos em Destaque */}
        <div id="projetos" className="bg-white rounded-2xl p-8 md:p-12 shadow-soft">
          <h3 className="text-3xl font-bold text-primary text-center mb-12">
            Projetos em Destaque
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="border-l-4 border-primary pl-6">
                <h4 className="text-xl font-semibold text-primary mb-2">
                  Guardiões da Floresta
                </h4>
                <p className="text-muted-foreground">
                  Programa de formação de lideranças jovens para conservação ambiental 
                  e desenvolvimento sustentável em comunidades ribeirinhas.
                </p>
              </div>
              <div className="border-l-4 border-accent pl-6">
                <h4 className="text-xl font-semibold text-primary mb-2">
                  Mulheres da Amazônia
                </h4>
                <p className="text-muted-foreground">
                  Capacitação e empoderamento econômico de mulheres através 
                  de cooperativas de produtos da sociobiodiversidade.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="border-l-4 border-forest-light pl-6">
                <h4 className="text-xl font-semibold text-primary mb-2">
                  Justiça Climática
                </h4>
                <p className="text-muted-foreground">
                  Advocacy e mobilização para políticas públicas que garantam 
                  os direitos das comunidades afetadas pelas mudanças climáticas.
                </p>
              </div>
              <div className="border-l-4 border-river-blue pl-6">
                <h4 className="text-xl font-semibold text-primary mb-2">
                  Territórios Protegidos
                </h4>
                <p className="text-muted-foreground">
                  Apoio técnico e jurídico para regularização fundiária 
                  e demarcação de territórios tradicionais.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OQueFazemosSection;