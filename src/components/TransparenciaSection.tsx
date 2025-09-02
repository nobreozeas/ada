import { FileText, Shield, Eye, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const TransparenciaSection = () => {
  const documents = [
    {
      icon: FileText,
      title: "Relatórios Anuais",
      description: "Prestação de contas detalhada de nossas atividades e impactos",
      color: "bg-primary"
    },
    {
      icon: Shield,
      title: "Estatuto Social",
      description: "Documento oficial que rege nossa organização e funcionamento",
      color: "bg-accent"
    },
    {
      icon: Eye,
      title: "Código de Ética",
      description: "Princípios e valores que orientam nossa conduta institucional",
      color: "bg-forest-light"
    },
    {
      icon: CheckCircle,
      title: "Prestação de Contas",
      description: "Demonstrações financeiras e auditorias independentes",
      color: "bg-river-blue"
    }
  ];

  const certifications = [
    "Certificação OSCIP - Organização da Sociedade Civil de Interesse Público",
    "Selo de Transparência do Instituto Doe",
    "Certificação ISO 26000 - Responsabilidade Social",
    "Membro da Rede de ONGs da Mata Atlântica"
  ];

  return (
    <section id="transparencia" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Transparência & Compliance
          </h2>
          <div className="w-24 h-1 bg-gradient-forest mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A transparência é um dos nossos valores fundamentais. Acreditamos que a prestação 
            de contas clara e acessível fortalece a confiança da sociedade em nosso trabalho.
          </p>
        </div>

        {/* Documentos de Transparência */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {documents.map((doc, index) => (
            <div key={index} className="card-forest text-center hover:scale-105 transition-smooth group cursor-pointer">
              <div className={`w-16 h-16 ${doc.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-smooth`}>
                <doc.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-primary mb-3">
                {doc.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {doc.description}
              </p>
            </div>
          ))}
        </div>

        {/* Seção de Governança */}
        <div className="bg-gradient-to-r from-secondary/30 to-sky-blue/20 rounded-2xl p-8 md:p-12 mb-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-primary mb-6">
                Governança Participativa
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Nossa estrutura de governança é desenhada para garantir a participação 
                democrática de diferentes stakeholders nas decisões estratégicas da organização.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Conselho Fiscal independente</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Assembleia Geral Anual</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Ouvidoria externa</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary mr-3" />
                  <span className="text-muted-foreground">Comitês consultivos temáticos</span>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 shadow-soft">
                <h4 className="text-xl font-semibold text-primary mb-4">
                  Certificações e Reconhecimentos
                </h4>
                <ul className="space-y-3">
                  {certifications.map((cert, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* CTA para Documentos */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-primary mb-6">
            Acesse Nossos Documentos
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Todos os nossos relatórios, demonstrações financeiras e documentos 
            institucionais estão disponíveis para consulta pública.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-hero">
              Central de Transparência
            </Button>
            <Button variant="outline" className="btn-secondary">
              Relatório Anual 2023
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransparenciaSection;