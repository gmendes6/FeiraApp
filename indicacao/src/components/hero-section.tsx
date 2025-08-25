import { Button } from "@/components/ui/button";
import {
  DecorativeStarIcon,
  DecorativeCoinIcon,
  DecorativeSparkle,
} from "@/components/ui/decorative-elements";
import { theme } from "@/theme/theme";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[420px] sm:min-h-[500px] overflow-hidden flex items-center pt-12 sm:pt-0 scroll-mt-28"
      style={{
        background:
          "linear-gradient(180deg,#1E3465 0%,#1d3b9e 55%,#4a70d2 100%)",
      }}
    >
      {/* Textura / ruído suave opcional */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay bg-[radial-gradient(circle_at_40%_30%,#fff,transparent_70%)]" />
      {/* Decorative Elements (escondidos em telas muito pequenas) */}
      <div className="pointer-events-none absolute inset-0 hidden sm:block">
        <DecorativeStarIcon className="top-24 left-6" size="sm" />
        <DecorativeStarIcon className="top-28 right-10" size="lg" />
        <DecorativeCoinIcon className="top-70 right-16" size="md" />
        <DecorativeCoinIcon className="top-44 left-16" size="md" />
        <DecorativeCoinIcon className="bottom-10 right-24" size="lg" />
        <DecorativeSparkle className="top-12 left-[30%]" />
        <DecorativeSparkle className="top-48 right-[26%]" />
        <DecorativeSparkle className="bottom-16 left-[35%]" />
        <DecorativeSparkle className="bottom-24 right-[28%]" />

        {/* Extra estrelas para preencher a cena */}
        <DecorativeStarIcon
          className="top-10 left-[22%] opacity-80"
          size="sm"
        />
        <DecorativeStarIcon
          className="top-1/4 right-[18%] opacity-80"
          size="sm"
        />
        <DecorativeStarIcon
          className="top-1/2 left-[8%] opacity-80"
          size="md"
        />
        <DecorativeStarIcon
          className="bottom-32 right-[12%] opacity-80"
          size="sm"
        />
        <DecorativeStarIcon
          className="bottom-20 left-[28%] opacity-80"
          size="sm"
        />

        {/* Extra moedas para ficar mais próximo do layout de referência */}
        <DecorativeCoinIcon className="top-6 left-[6%] opacity-90" size="md" />
        <DecorativeCoinIcon
          className="top-14 right-[6%] opacity-90"
          size="sm"
        />

        <DecorativeCoinIcon
          className="bottom-8 left-[10%] opacity-90"
          size="lg"
        />
        <DecorativeCoinIcon
          className="bottom-12 right-[22%] opacity-90"
          size="md"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1000px] px-5 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        <div className="grid lg:grid-cols-2 gap-8 xl:gap-10 items-center">
          {/* LEFT */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start justify-center h-full space-y-3 sm:space-y-4">
            {/* Badge NOVO indique & ganhe */}
            <div className="flex flex-col items-center lg:items-start">
              <div className="flex items-end gap-3">
                {/* NOVO à esquerda */}
                <span
                  className="relative inline-block font-black uppercase tracking-tight leading-none"
                  style={{
                    fontSize: "clamp(22px, 5vw, 56px)",
                    color: theme.colors.primary,
                    WebkitTextStroke: `6px #fff`,
                    paintOrder: "stroke fill",
                    letterSpacing: "0.5px",
                  }}
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 select-none"
                    style={{
                      transform: "translate(4px,4px)",
                      WebkitTextStroke: `6px rgba(255,255,255,0.85)`,
                      color: theme.colors.primary,
                      opacity: 0.9,
                      zIndex: -1,
                    }}
                  >
                    NOVO
                  </span>
                  NOVO
                </span>

                {/* Coluna à direita: "indique &" em cima; "ganhe" embaixo */}
                <div className="flex flex-col leading-none">
                  <span
                    className="font-extrabold"
                    style={{
                      fontSize: "clamp(14px, 2.6vw, 24px)",
                      color: "#fff",
                      letterSpacing: "0.5px",
                    }}
                  >
                    indique &
                  </span>
                  <span
                    className="relative font-black"
                    style={{
                      fontSize: "clamp(20px, 4vw, 40px)",
                      lineHeight: 1,
                      color: theme.colors.primary,
                      WebkitTextStroke: `5px #fff`,
                      paintOrder: "stroke fill",
                    }}
                  >
                    <span
                      aria-hidden
                      className="absolute inset-0 select-none"
                      style={{
                        transform: "translate(3px,3px)",
                        WebkitTextStroke: `5px rgba(255,255,255,0.85)`,
                        color: theme.colors.primary,
                        opacity: 0.9,
                        zIndex: -1,
                      }}
                    >
                      ganhe
                    </span>
                    ganhe
                  </span>
                </div>
              </div>
            </div>

            {/* Heading principal */}
            <h1
              className="text-white font-extrabold tracking-[-0.01em] leading-[1.06] text-balance"
              style={{ fontSize: "clamp(16px, 2.4vw, 32px)" }}
            >
              <span className="block">
                Ganhe até <span className="whitespace-nowrap">R$ 1.000</span>
              </span>
              <span className="block">indicando pessoas</span>
              <span className="block">para a Multiluz!</span>
            </h1>

            {/* Descrição */}
            <p className="text-white/90 text-sm sm:text-base md:text-lg leading-relaxed max-w-[40ch]">
              Receba <strong className="text-white">R$ 500 por reunião</strong>{" "}
              e mais{" "}
              <strong className="text-white">R$ 500 pela contratação</strong> da
              Multiluz. E seus indicados? Eles começam com{" "}
              <strong className="text-white">50% de desconto</strong> nas duas
              primeiras mensalidades.
            </p>

            {/* CTA único */}
            <div className="w-full sm:w-auto flex justify-center lg:justify-start">
              <Button
                size="lg"
                className="w-full sm:w-auto px-6 sm:px-7 py-3 text-sm md:text-base font-bold rounded-full shadow-lg border-[3px] border-white bg-[#009485] hover:bg-[#007d73] text-white transition-colors"
              >
                Conheça o Programa!
              </Button>
            </div>
          </div>

          {/* RIGHT - Mockup / Vídeo */}
          <div className="flex justify-center lg:justify-end mt-4 lg:mt-0 lg:-mr-10 lg:-ml-6">
            <div className="relative">
              {/* Moldura do telefone mais robusta */}
              <div
                className="relative w-[180px] sm:w-[210px] md:w-[240px] aspect-[9/19.5] rounded-[1.8rem] bg-black border-[4px] border-black overflow-hidden translate-y-1"
                style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.3))" }}
              >
                <div className="absolute inset-[7px] rounded-[1.4rem] overflow-hidden bg-black">
                  <iframe
                    title="Vídeo do programa Indique & Ganhe"
                    src="https://www.youtube.com/embed/?autoplay=0&mute=1"
                    className="w-full h-full"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
              {/* Elementos decorativos próximos ao mockup */}
              <DecorativeSparkle className="top-4 -right-6" />
              <DecorativeSparkle className="bottom-6 -left-8" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
