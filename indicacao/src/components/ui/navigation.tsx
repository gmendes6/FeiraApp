import { Button } from "./button";

const Navigation = () => {
  const navItems = [
    { label: "Como funciona", href: "#how-it-works" },
    { label: "Quem Indicar", href: "#who-to-refer" },
    { label: "Prêmios", href: "#rewards" },
    { label: "Regulamento", href: "#rules" },
    { label: "Dúvidas Frequentes", href: "#faq" },
  ];

  return (
    <nav className="w-full bg-background border-b border-border sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors duration-200 text-sm font-medium"
              >
                {item.label}
              </a>
            ))}
          </div>
          <Button variant="teal" size="sm">
            Indique Agora
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;