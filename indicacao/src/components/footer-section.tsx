import { Instagram, Twitter, Facebook, Youtube, Linkedin } from "lucide-react";

const linksCol1 = [
  { label: "Início", href: "#top" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Recompensas", href: "#rewards" },
];
const linksCol2 = [
  { label: "FAQ", href: "#faq" },
  { label: "Indicar", href: "#indicar" },
  { label: "Termos", href: "#" },
];

const socialLinks = [
  {
    icon: Instagram,
    href: "https://www.instagram.com/multiluz/",
    label: "Instagram",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/company/multiluz",
    label: "LinkedIn",
  },
  {
    icon: Facebook,
    href: "https://www.facebook.com/multiluz",
    label: "Facebook",
  },
  { icon: Twitter, href: "https://twitter.com/multiluz", label: "Twitter" },
  {
    icon: Youtube,
    href: "https://www.youtube.com/@multiluz",
    label: "YouTube",
  },
];

export default function FooterSection() {
  return (
    <footer
      id="footer"
      className="relative text-white"
      style={{
        background:
          "radial-gradient(circle at 30% 30%, hsl(var(--blue-light) / .25), transparent 60%), linear-gradient(135deg, hsl(var(--blue-deep)), hsl(var(--blue-main)), hsl(var(--blue-deep)))",
      }}
    >
      {/* Top accent border */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-12 md:grid-cols-4 lg:grid-cols-6">
          {/* Brand / About */}
          <div className="md:col-span-2 lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center ring-1 ring-white/15 text-sm font-bold tracking-tight">
                ML
              </div>
              <p className="text-lg font-semibold leading-tight">
                Programa Indique & Ganhe
              </p>
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Indique profissionais e ganhe recompensas. Simples, rápido e
              transparente. Incentivamos conexões de valor.
            </p>
          </div>

          {/* Navegação */}
          <nav aria-label="Navegação" className="lg:col-span-1">
            <h3 className="text-sm font-semibold tracking-wide uppercase text-white/60 mb-4">
              Navegar
            </h3>
            <ul className="space-y-2 text-sm">
              {linksCol1.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="hover:text-white transition-colors text-white/80"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Recursos */}
          <nav aria-label="Recursos" className="lg:col-span-1">
            <h3 className="text-sm font-semibold tracking-wide uppercase text-white/60 mb-4">
              Recursos
            </h3>
            <ul className="space-y-2 text-sm">
              {linksCol2.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="hover:text-white transition-colors text-white/80"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="md:col-span-1 lg:col-span-2">
            <h3 className="text-sm font-semibold tracking-wide uppercase text-white/60 mb-4">
              Conecte-se
            </h3>
            <ul className="flex flex-wrap gap-3">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="group flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 hover:ring-white/40 hover:bg-white/20 transition-all backdrop-blur-sm"
                  >
                    <s.icon className="h-5 w-5 text-white/80 group-hover:text-white transition-colors" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <div className="mt-8 flex flex-col md:flex-row items-center gap-4 justify-between text-xs text-white/60">
          <div className="flex items-center gap-2">
            <span>
              © {new Date().getFullYear()} Multiluz. Todos os direitos
              reservados.
            </span>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://multiluz.com.br/privacidade"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Privacidade & Cookies
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Política do Programa
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Contato
            </a>
          </div>
        </div>
      </div>

      {/* Glow decorativo */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-10 h-24 bg-gradient-to-t from-blue-500/20 to-transparent blur-2xl" />
    </footer>
  );
}
