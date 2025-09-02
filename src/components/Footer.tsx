import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const quickLinks = [
    { name: "Quem somos", href: "#quem-somos" },
    { name: "O que fazemos", href: "#o-que-fazemos" },
    { name: "Transparência", href: "#transparencia" },
    { name: "Como ajudar", href: "#como-ajudar" },
    { name: "Blog", href: "#blog" },
    { name: "Contato", href: "#contato" }
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" }
  ];

  const contactInfo = [
    {
      icon: MapPin,
      title: "Endereço",
      content: "Rua das Palmeiras, 123 - Centro\nManaus, AM - CEP 69000-000"
    },
    {
      icon: Phone,
      title: "Telefone",
      content: "(92) 3234-5678\n(92) 99876-5432"
    },
    {
      icon: Mail,
      title: "E-mail",
      content: "contato@ada-amazonia.org.br\nvoluntariado@ada-amazonia.org.br"
    }
  ];

  return (
    <footer className="bg-gradient-to-br from-primary to-forest-green text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <div>
                <span className="text-2xl font-bold">ADA</span>
                <div className="text-sm text-white/80">Agência de Desenvolvimento da Amazônia</div>
              </div>
            </div>
            <p className="text-white/90 leading-relaxed mb-6">
              Defendendo direitos sociais e fortalecendo comunidades amazônicas 
              para um futuro mais justo e sustentável.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/30 transition-smooth"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-white transition-smooth"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contato</h3>
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start">
                  <info.icon className="h-5 w-5 text-white/80 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-sm mb-1">{info.title}</div>
                    <div className="text-white/80 text-sm whitespace-pre-line">
                      {info.content}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Newsletter</h3>
            <p className="text-white/80 text-sm mb-4 leading-relaxed">
              Receba atualizações sobre nossos projetos e a causa amazônica.
            </p>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="Seu e-mail"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:bg-white/20 transition-smooth"
              />
              <Button className="w-full bg-white text-primary hover:bg-white/90">
                Inscrever-se
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold mb-4">
              Juntos pela Amazônia
            </h3>
            <p className="text-white/90 mb-8 leading-relaxed">
              Cada ação conta na proteção da nossa floresta e no fortalecimento 
              das comunidades que a habitam. Faça parte dessa transformação.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-primary hover:bg-white/90 font-semibold px-8 py-3">
                Associe-se Agora
              </Button>
              <Button 
                variant="outline" 
                className="border-white/30 text-white hover:bg-white/10"
              >
                Saiba Como Ajudar
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-white/70 text-sm mb-4 md:mb-0">
              © 2024 ADA - Agência de Desenvolvimento da Amazônia. Todos os direitos reservados.
            </div>
            <div className="flex items-center text-white/70 text-sm">
              <span>Feito com</span>
              <Heart className="h-4 w-4 mx-1 text-red-400" />
              <span>para a Amazônia</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;