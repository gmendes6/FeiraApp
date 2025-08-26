import { cn } from "@/lib/utils";
import { theme } from "@/theme/theme";
import { AnimatedContent } from "@/components/reactbits/AnimatedContent";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";

export type IndicacaoProps = {
  valorReuniao?: string;
  valorFechamento?: string;
  tituloReuniao?: string;
  tituloFechamento?: string;
  tituloDesconto?: string;
  subtituloDesconto?: string;
  ctaLabel?: string;
  ctaHref?: string;
  seloEsquerdaUrl?: string;
  seloDireitaUrl?: string;
  imagemDireitaUrl?: string;
  faixaTopoUrl?: string;
  className?: string;
};

const defaults: Required<
  Pick<
    IndicacaoProps,
    | "valorReuniao"
    | "valorFechamento"
    | "tituloReuniao"
    | "tituloFechamento"
    | "tituloDesconto"
    | "subtituloDesconto"
    | "ctaLabel"
    | "ctaHref"
    | "seloEsquerdaUrl"
    | "seloDireitaUrl"
    | "imagemDireitaUrl"
    | "faixaTopoUrl"
  >
> = {
  valorReuniao: "R$ 500",
  valorFechamento: "R$ 500",
  tituloReuniao: "Se a sua indicação virar uma reunião, você ganha",
  tituloFechamento: "Se a sua indicação fechar conosco, você ganha mais",
  tituloDesconto: "Primeira conta de luz gratuita",
  subtituloDesconto: "no fechamento de um kit com a Multiluz!",
  ctaLabel: "Tô na Jogada, Quero Minhas Recompensas!",
  ctaHref: "#indicar",
  seloEsquerdaUrl:
    "https://pages.greatpages.com.br/indiqueeganhe.buzzmonitor.com.br/1752182029/imagens/desktop/285290_1_43302.svg",
  seloDireitaUrl:
    "https://pages.greatpages.com.br/indiqueeganhe.buzzmonitor.com.br/1752182029/imagens/desktop/285290_1_43302.svg",
  imagemDireitaUrl:
    "https://pages.greatpages.com.br/indiqueeganhe.buzzmonitor.com.br/1752182029/imagens/desktop/285290_1_169172364098772863.svg",
  faixaTopoUrl:
    "https://pages.greatpages.com.br/indiqueeganhe.buzzmonitor.com.br/1752182029/imagens/desktop/285290_1_169203036420664435.svg",
};

export default function Indicacao(props: IndicacaoProps) {
  const p = {
    ...defaults,
    ...props,
    // Garantir fallback quando vier string vazia
    ctaLabel: props.ctaLabel?.trim() ? props.ctaLabel : defaults.ctaLabel,
  };
  return (
    <section
      id="rewards"
      className={cn(
        "relative w-full bg-gradient-to-br from-background via-primary/5 tto-background text-foreground overflow-hidden scroll-mt-28",
        props.className
      )}
      aria-labelledby="rewards-inline-heading"
    >
      {/* Background decorativo */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-teal/10 rounded-full blur-3xl" />
      </div>
      <div>
        <h2
          id="rewards-heading"
          className="font-black leading-[1.07] text-2xl sm:text-3xl md:text-4xl xl:text-5xl tracking-tight space-y-1 sm:space-y-2 text-center w-full flex justify-center"
        >
          <span className="inline-block relative text-center">
            <span
              aria-hidden
              className="absolute inset-0 translate-x-[6px] translate-y-[6px] font-black opacity-95 select-none"
              style={{ color: theme.colors.primary }}
            >
              Descubra os prêmios incríveis <br /> esperando por você!
            </span>
            <span
              className="relative z-10 font-black text-white"
              style={{
                WebkitTextStroke: `4px ${theme.colors.primary}`,
                paintOrder: "stroke fill",
              }}
            >
              Descubra os prêmios incríveis <br /> esperando por você!
            </span>
          </span>
        </h2>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            Suas Recompensas
          </div>
          <h2
            id="rewards-inline-heading"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-balance"
          >
            Ganhe por cada <span className="text-gradient-blue">indicação</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Quanto mais você indica, mais você ganha. É simples assim!
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 items-stretch">
          {/* Card 1 atualizado */}
          <AnimatedContent distance={80}>
            <div className="relative group h-full">
              {p.seloEsquerdaUrl && (
                <img
                  src={p.seloEsquerdaUrl}
                  alt="Elemento decorativo"
                  className="absolute -top-6 -left-6 h-14 w-14 sm:h-16 sm:w-16 object-contain opacity-90 group-hover:scale-110 transition-transform duration-300 z-20"
                  loading="lazy"
                />
              )}
              <SpotlightCard className="relative h-full rounded-3xl border-teal/30 bg-gradient-to-br from-white to-teal-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                <div className="flex flex-col gap-4">
                  <h3 className="text-lg sm:text-xl font-bold text-teal-900 leading-tight">
                    {p.tituloReuniao}
                  </h3>
                  <p className="text-4xl sm:text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-teal-400">
                    {p.valorReuniao}
                  </p>
                  <p className="text-sm text-teal-700/80">
                    Pelo agendamento e realização da primeira reunião
                    qualificada.
                  </p>
                </div>
              </SpotlightCard>
            </div>
          </AnimatedContent>
          {/* Card 2 atualizado */}
          <AnimatedContent distance={80} delay={0.1}>
            <div className="relative group h-full">
              {p.seloDireitaUrl && (
                <img
                  src={p.seloDireitaUrl}
                  alt="Elemento decorativo"
                  className="absolute -top-6 -right-6 h-14 w-14 sm:h-16 sm:w-16 object-contain opacity-90 group-hover:scale-110 transition-transform duration-300 z-20"
                  loading="lazy"
                />
              )}
              <SpotlightCard
                className="relative h-full rounded-3xl border-blue-300/40 bg-gradient-to-br from-white to-blue-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
                spotlightColor="rgba(59,130,246,0.25)"
              >
                <div className="flex flex-col gap-4">
                  <h3 className="text-lg sm:text-xl font-bold text-sky-900 leading-tight">
                    {p.tituloFechamento}
                  </h3>
                  <p className="text-4xl sm:text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-sky-400">
                    {p.valorFechamento}
                  </p>
                  <p className="text-sm text-sky-700/80">
                    Assim que o primeiro pagamento do novo contrato é
                    confirmado.
                  </p>
                </div>
              </SpotlightCard>
            </div>
          </AnimatedContent>
        </div>

        {/* Desconto indicado atualizado */}
        <AnimatedContent distance={70}>
          <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 shadow-xl shadow-amber-100 px-6 sm:px-8 py-8 mb-12 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-orange-500/5" />
            <div className="relative flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-gradient-to-br from-amber-400 to-orange-400 text-white flex items-center justify-center font-black text-xl shadow-lg">
                  %
                </div>
                <div>
                  <p className="text-sm font-semibold text-amber-700 uppercase tracking-wide">
                    Benefício Exclusivo
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-amber-900 leading-tight">
                    {p.tituloDesconto}
                  </h3>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-base sm:text-lg text-amber-800/80 font-medium">
                  {p.subtituloDesconto}
                </p>
                <p className="text-xs mt-2 text-amber-700/70">
                  Válido nas duas primeiras mensalidades do plano contratado.
                </p>
              </div>
            </div>
          </div>
        </AnimatedContent>

        {/* CTA atualizado */}
        <AnimatedContent distance={60}>
          <div className="text-center px-2">
            <a
              href={p.ctaHref}
              aria-label={p.ctaLabel}
              title={p.ctaLabel}
              className="group inline-flex items-center justify-center gap-3 rounded-full px-10 sm:px-12 py-4 font-bold text-base sm:text-lg text-white transition-all duration-300 hover:scale-105 hover:shadow-xl focus:outline-none focus-visible:ring-4 w-full sm:w-auto border-2 hover:opacity-95"
              style={{
                borderColor: theme.colors.primary,
                background: `linear-gradient(90deg, ${theme.colors.primary}, ${theme.colors.primaryLight})`,
              }}
            >
              {p.ctaLabel}
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </a>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
