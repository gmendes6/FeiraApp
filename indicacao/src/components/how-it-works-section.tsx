import React from "react";
import { theme } from "@/theme/theme";
import { AnimatedContent } from "@/components/reactbits/AnimatedContent";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";

export type HowItWorksProps = { className?: string };

const HowItWorks: React.FC<HowItWorksProps> = ({ className = "" }) => {
  const steps = [
    {
      titulo: "1° Passo",
      texto:
        "Fale com a pessoa interessada na Multiluz e cadastre os dados dela no nosso formulário de indicação.",
    },
    {
      titulo: "2° Passo",
      texto:
        "Nossa equipe entra em cena, agendando uma conversa com a pessoa indicada para apresentar a plataforma.",
    },
    {
      titulo: "3° Passo",
      texto:
        "Caso a indicação seja um lead potencial* e a reunião ocorrer, você recebe a primeira recompensa.",
    },
    {
      titulo: "4° Passo",
      texto:
        "Se ela fechar o contrato com a Multiluz, assim que o 1° pagamento for efetuado, você recebe a 2ª recompensa!",
    },
  ];

  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-heading"
      className={`relative w-full scroll-mt-28 ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">
          {/* Coluna Esquerda */}
          <div className="flex flex-col gap-10 lg:pr-4">
            {/* Heading empilhado com outline */}
            <div>
              <h2
                id="como-funciona-heading"
                className="font-black uppercase leading-[1.07] text-3xl sm:text-4xl md:text-5xl xl:text-6xl tracking-tight space-y-1 sm:space-y-2"
              >
                {["Entenda", "Como", "Funciona", "O Programa"].map((word) => {
                  const outlined = ["Entenda", "Funciona"];
                  const isOutlined = outlined.includes(word);
                  return (
                    <span key={word} className="block relative">
                      {isOutlined ? (
                        <>
                          {/* Camada de sombra deslocada */}
                          <span
                            aria-hidden
                            className="absolute inset-0 translate-x-[6px] translate-y-[6px] font-black opacity-95 select-none"
                            style={{ color: theme.colors.primary }}
                          >
                            {word}
                          </span>
                          {/* Texto principal branco com contorno fino */}
                          <span
                            className="relative z-10 font-black text-white"
                            style={{
                              WebkitTextStroke: `4px ${theme.colors.primary}`,
                              paintOrder: "stroke fill",
                            }}
                          >
                            {word}
                          </span>
                        </>
                      ) : (
                        <span
                          className="relative z-10 font-black"
                          style={{ color: theme.colors.primary }}
                        >
                          {word}
                        </span>
                      )}
                    </span>
                  );
                })}
              </h2>
            </div>

            <p
              className="text-lg sm:text-xl font-medium"
              style={{ color: theme.colors.primary }}
            >
              É super fácil e rápido!
            </p>

            {/* Estrelas */}
            <div className="inline-flex self-center items-center gap-1.5 sm:gap-2 bg-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full shadow-[0_5px_0_0_rgba(0,0,0,0.15)] border border-amber-400/40 relative">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 drop-shadow-[0_0_4px_rgba(245,158,11,0.6)]"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>

          {/* Coluna Direita: Passos */}
          <div className="flex flex-col gap-5 sm:gap-6">
            {steps.map((s, idx) => (
              <AnimatedContent key={s.titulo} distance={60} delay={idx * 0.05}>
                <SpotlightCard
                  className="rounded-3xl px-6 sm:px-8 py-6 shadow-md border flex flex-col gap-2 transition-all hover:shadow-xl bg-white/60 backdrop-blur"
                  style={{ borderColor: theme.colors.blue500 }}
                >
                  <h3
                    className="font-semibold text-sm tracking-wide uppercase"
                    style={{ color: theme.colors.primary }}
                  >
                    {s.titulo}
                  </h3>
                  <p className="text-neutral-700 text-sm leading-relaxed text-balance">
                    {s.texto}
                  </p>
                </SpotlightCard>
              </AnimatedContent>
            ))}

            <AnimatedContent distance={40} delay={0.3}>
              <p className="text-xs text-neutral-800 font-semibold mt-2">
                Para mais informações, consulte nosso FAQ.
              </p>
            </AnimatedContent>

            <AnimatedContent distance={40} delay={0.35}>
              <div className="mt-2 w-full sm:w-auto">
                <a
                  href="#indicar"
                  className="relative inline-flex items-center justify-center w-full sm:w-auto rounded-full border-2 px-8 sm:px-10 py-3.5 sm:py-4 font-bold text-white text-sm md:text-base transition-all duration-300 focus-visible:outline-none shadow-lg hover:scale-[1.04]"
                  style={{
                    borderColor: theme.colors.blue500,
                    background: `linear-gradient(135deg, ${theme.colors.primaryDark}, ${theme.colors.primary}, ${theme.colors.primaryLight})`,
                  }}
                >
                  Partiu Ganhar, Quero Indicar Já!
                </a>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </div>
      {/* Decorativo inferior */}
      <div className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2">
        <div
          className="w-8 h-8 rounded-full blur-xl"
          style={{ backgroundColor: theme.colors.blue600, opacity: 0.5 }}
        />
      </div>
    </section>
  );
};

export default HowItWorks;
