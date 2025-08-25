import logoMultiluzSolar from "@/assets/logoMultiluzSolar.png";
import { Button } from "./button";
import { theme } from "@/theme/theme";

const Navigation = () => {
  // Itens de navegação alinhados com os IDs reais das seções
  const navItems = [
    { label: "Início", href: "#top" },
    { label: "Como Funciona", href: "#como-funciona" },
    { label: "Recompensas", href: "#rewards" },
    { label: "Indicar", href: "#indicar" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="w-full bg-background border-b border-border sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 mr-8">
              <img
                src={logoMultiluzSolar}
                alt="Multiluz Solar"
                className="h-8 w-auto block"
              />
            </div>
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors duration-200 text-sm font-medium ml-8"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a href="#indicar">
            <Button
              size="sm"
              className="rounded-full transition-colors duration-200"
              style={{
                backgroundColor: theme.colors.success,
                color: "#fff",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#007d73")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = theme.colors.success)
              }
            >
              Indique Agora
            </Button>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
