import { BookOpen, Download, BarChart3, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const InformeSeSection = () => {
  const blogPosts = [
    {
      title: "Povos Indígenas e Mudanças Climáticas na Amazônia",
      excerpt: "Como as comunidades tradicionais são as principais guardiãs da floresta e sofrem os maiores impactos das mudanças climáticas.",
      date: "15 de Dezembro, 2024",
      category: "Direitos Indígenas"
    },
    {
      title: "Desmatamento Zero: É Possível?",
      excerpt: "Análise das políticas públicas necessárias para alcançar o desmatamento zero na Amazônia até 2030.",
      date: "08 de Dezembro, 2024",
      category: "Meio Ambiente"
    },
    {
      title: "Economia da Sociobiodiversidade",
      excerpt: "Como valorizar economicamente os produtos da floresta respeitando os saberes tradicionais.",
      date: "02 de Dezembro, 2024",
      category: "Desenvolvimento Sustentável"
    }
  ];

  const materials = [
    {
      icon: BookOpen,
      title: "Cartilha de Direitos",
      description: "Guia completo sobre direitos das comunidades tradicionais",
      type: "PDF - 2.3 MB"
    },
    {
      icon: BarChart3,
      title: "Relatório de Impacto",
      description: "Dados e análises sobre nossos projetos em 2024",
      type: "PDF - 4.1 MB"
    },
    {
      icon: Calendar,
      title: "Agenda Ambiental",
      description: "Calendário de eventos e datas importantes para a Amazônia",
      type: "PDF - 1.8 MB"
    }
  ];

  return (
    <section id="informe-se" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Informe-se
          </h2>
          <div className="w-24 h-1 bg-gradient-forest mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Mantenha-se atualizado sobre as questões amazônicas através de nossos 
            conteúdos educativos, pesquisas e ferramentas interativas.
          </p>
        </div>

        {/* Blog Section */}
        <div id="blog" className="mb-20">
          <h3 className="text-3xl font-bold text-primary text-center mb-12">
            Blog & Notícias
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article key={index} className="card-forest hover:scale-105 transition-smooth cursor-pointer">
                <div className="mb-4">
                  <span className="inline-block bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
                <h4 className="text-xl font-semibold text-primary mb-3 leading-tight">
                  {post.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{post.date}</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button className="btn-hero">
              Ver Todos os Artigos
            </Button>
          </div>
        </div>

        {/* Materiais para Download */}
        <div id="materiais" className="mb-20">
          <h3 className="text-3xl font-bold text-primary text-center mb-12">
            Materiais Informativos
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {materials.map((material, index) => (
              <div key={index} className="bg-gradient-to-br from-secondary/30 to-sky-blue/20 rounded-xl p-6 hover:shadow-forest transition-smooth cursor-pointer group">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth">
                  <material.icon className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-primary mb-2">
                  {material.title}
                </h4>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {material.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{material.type}</span>
                  <Download className="h-4 w-4 text-primary group-hover:text-accent transition-smooth" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ferramenta Interativa */}
        <div id="ferramentas" className="bg-gradient-forest rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">
              Descubra Seu Impacto Social
            </h3>
            <p className="text-white/90 max-w-2xl mx-auto leading-relaxed">
              Use nossa ferramenta interativa para descobrir como suas ações cotidianas 
              podem contribuir para a proteção da Amazônia e o fortalecimento das comunidades locais.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="bg-white/10 rounded-lg p-6 text-center backdrop-blur-sm">
              <div className="text-3xl font-bold mb-2">1</div>
              <div className="text-sm">Responda sobre seus hábitos</div>
            </div>
            <div className="bg-white/10 rounded-lg p-6 text-center backdrop-blur-sm">
              <div className="text-3xl font-bold mb-2">2</div>
              <div className="text-sm">Veja seu impacto atual</div>
            </div>
            <div className="bg-white/10 rounded-lg p-6 text-center backdrop-blur-sm">
              <div className="text-3xl font-bold mb-2">3</div>
              <div className="text-sm">Receba dicas personalizadas</div>
            </div>
          </div>

          <div className="text-center">
            <Button className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-3">
              Começar Avaliação
            </Button>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-20 bg-gradient-to-r from-secondary/30 to-sky-blue/20 rounded-2xl p-8 md:p-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-primary mb-4">
              Fique por Dentro
            </h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Receba nossa newsletter mensal com atualizações sobre nossos projetos, 
              notícias da Amazônia e dicas de como você pode fazer a diferença.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Seu melhor e-mail"
                className="flex-1 px-4 py-3 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="btn-hero">
                Inscrever-se
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              Não enviamos spam. Você pode cancelar a qualquer momento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InformeSeSection;