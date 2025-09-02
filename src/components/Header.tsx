import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Quem somos", href: "#quem-somos" },
    { 
      name: "O que fazemos", 
      href: "#o-que-fazemos",
      subitems: [
        { name: "Áreas de atuação", href: "#areas-atuacao" },
        { name: "Projetos", href: "#projetos" },
        { name: "Transparência", href: "#transparencia" }
      ]
    },
    { 
      name: "Como ajudar", 
      href: "#como-ajudar",
      subitems: [
        { name: "Associe-se", href: "#associe-se" },
        { name: "Voluntariado", href: "#voluntariado" },
        { name: "Parcerias institucionais", href: "#parcerias" }
      ]
    },
    { 
      name: "Informe-se", 
      href: "#informe-se",
      subitems: [
        { name: "Blog", href: "#blog" },
        { name: "Materiais", href: "#materiais" },
        { name: "Ferramentas interativas", href: "#ferramentas" }
      ]
    },
    { name: "Contato", href: "#contato" }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gradient-forest rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <span className="text-xl font-bold text-primary">ADA</span>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <div key={item.name} className="relative group">
                <a
                  href={item.href}
                  className="text-foreground hover:text-primary transition-smooth font-medium"
                >
                  {item.name}
                </a>
                {item.subitems && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-forest border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-smooth">
                    <div className="py-2">
                      {item.subitems.map((subitem) => (
                        <a
                          key={subitem.name}
                          href={subitem.href}
                          className="block px-4 py-2 text-sm text-foreground hover:text-primary hover:bg-secondary/50 transition-smooth"
                        >
                          {subitem.name}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <Button className="hidden md:inline-flex btn-hero">
            Associe-se
          </Button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            {menuItems.map((item) => (
              <div key={item.name} className="mb-4">
                <a
                  href={item.href}
                  className="block py-2 text-foreground hover:text-primary transition-smooth font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
                {item.subitems && (
                  <div className="ml-4 mt-2 space-y-2">
                    {item.subitems.map((subitem) => (
                      <a
                        key={subitem.name}
                        href={subitem.href}
                        className="block py-1 text-sm text-muted-foreground hover:text-primary transition-smooth"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {subitem.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Button className="w-full btn-hero mt-4">
              Associe-se
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;