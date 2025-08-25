import React from "react";

/**
 * Seção "É super fácil e rápido!" — Buzzmonitor
 * - Responsiva (mobile-first)
 * - Acessível (semântica, foco, aria-*)
 * - Marcação Schema.org (HowTo via JSON-LD)
 * - TailwindCSS
 * - Ícones lucide-react
 */

export type HowItWorksProps = { className?: string };

const HowItWorks: React.FC<HowItWorksProps> = ({ className = "" }) => {
  const steps = [
    {
      titulo: "1° Passo",
      texto:
        "Fale com a pessoa interessada na Buzzmonitor e cadastre os dados dela no nosso formulário de indicação.",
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
        "Se ela fechar o contrato com a Buzzmonitor, assim que o 1° pagamento for efetuado, você recebe a 2ª recompensa!",
    },
  ];

  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-heading"
      className={`relative w-full ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Coluna Esquerda */}
          <div className="flex flex-col gap-10 lg:pr-4">
            {/* Heading empilhado com outline */}
            <div>
              <h2
                id="como-funciona-heading"
                className="font-black uppercase leading-[1.05] text-4xl md:text-5xl xl:text-6xl tracking-tight space-y-2"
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
                            className="absolute inset-0 translate-x-[6px] translate-y-[6px] text-blue-deep font-black opacity-95 select-none"
                          >
                            {word}
                          </span>
                          {/* Texto principal branco com contorno fino */}
                          <span
                            className="relative z-10 font-black text-white"
                            style={{
                              WebkitTextStroke: "4px hsl(var(--blue-deep))",
                              paintOrder: "stroke fill",
                            }}
                          >
                            {word}
                          </span>
                        </>
                      ) : (
                        <span className="relative z-10 font-black text-blue-main">
                          {word}
                        </span>
                      )}
                    </span>
                  );
                })}
              </h2>
            </div>

            <p className="text-xl font-medium text-neutral-900">
              É super fácil e rápido!
            </p>

            {/* Estrelas */}
            <div className="inline-flex self-center items-center gap-2 bg-white px-6 py-3 rounded-full shadow-[0_6px_0_0_rgba(0,0,0,0.15)] border border-amber-400/40 relative">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-6 h-6 text-amber-400 drop-shadow-[0_0_4px_rgba(245,158,11,0.6)]"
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
          <div className="flex flex-col gap-6">
            {steps.map((s) => (
              <div
                key={s.titulo}
                className="bg-white rounded-[3rem] px-8 py-6 shadow-sm border border-blue-light/30 flex flex-col gap-2 hover:shadow-blue/10 transition-shadow"
              >
                <h3 className="text-blue-main font-semibold text-sm">
                  {s.titulo}
                </h3>
                <p className="text-neutral-700 text-sm leading-relaxed">
                  {s.texto}
                </p>
              </div>
            ))}

            <p className="text-xs text-neutral-800 font-semibold mt-4">
              Para mais informações, consulte nosso FAQ.
            </p>

            <div className="mt-2">
              <a
                href="#indicar"
                className="relative inline-flex items-center justify-center rounded-full border-2 border-blue-light px-10 py-4 font-bold text-white bg-[linear-gradient(135deg,hsl(var(--blue-deep)),hsl(var(--blue-main)),hsl(var(--blue-light)))] text-sm md:text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-main/40 shadow-lg shadow-blue/20 hover:shadow-blue/30 hover:scale-[1.02] after:content-[''] after:absolute after:inset-x-0 after:-bottom-1 after:h-2 after:rounded-full after:bg-blue-deep/70 hover:after:bg-blue-deep"
              >
                Partiu Ganhar, Quero Indicar Já!
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* Decorativo inferior */}
      <div className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2">
        <div className="w-8 h-8 bg-blue-main/50 rounded-full blur-xl" />
      </div>
    </section>
  );
};

export default HowItWorks;
