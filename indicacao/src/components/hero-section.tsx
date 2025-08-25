import { Button } from "@/components/ui/button";
import {
  DecorativeStarIcon,
  DecorativeCoinIcon,
  DecorativeSparkle,
} from "@/components/ui/decorative-elements";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-[640px] sm:min-h-screen overflow-hidden flex items-center pt-20 sm:pt-0"
      style={{
        background:
          "linear-gradient(180deg,#1E3465 0%,#1d3b9e 55%,#4a70d2 100%)",
      }}
    >
      {/* Textura / ruído suave opcional */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay bg-[radial-gradient(circle_at_40%_30%,#fff,transparent_70%)]" />
      {/* Decorative Elements (escondidos em telas muito pequenas) */}
      <div className="pointer-events-none absolute inset-0 hidden sm:block">
        <DecorativeStarIcon className="top-20 left-10" size="sm" />
        <DecorativeStarIcon className="top-32 right-20" size="lg" />
        <DecorativeCoinIcon className="top-10 right-10" size="sm" />
        <DecorativeCoinIcon className="top-40 left-20" size="md" />
        <DecorativeCoinIcon className="bottom-20 right-10" size="lg" />
        <DecorativeSparkle className="top-16 left-1/4" />
        <DecorativeSparkle className="top-60 right-1/4" />
        <DecorativeSparkle className="bottom-32 left-1/3" />
        <DecorativeSparkle className="bottom-40 right-1/3" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* LEFT */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start gap-6 sm:gap-8">
            {/* Badge NOVO indique & ganhe */}
            <div className="flex flex-col items-center lg:items-start gap-4">
              <div className="flex items-end gap-4">
                <span className="text-white font-black tracking-tight leading-none text-4xl sm:text-5xl md:text-6xl drop-shadow-sm relative">
                  NOVO
                  <span className="absolute inset-0 translate-x-1 translate-y-1 text-black/30 -z-10 select-none">
                    NOVO
                  </span>
                </span>
                <div className="flex flex-col leading-tight text-white font-bold text-lg sm:text-xl md:text-2xl">
                  <span>indique &</span>
                  <span className="-mt-1">ganhe</span>
                </div>
              </div>
            </div>

            {/* Heading principal */}
            <h1 className="text-white font-extrabold text-2xl sm:text-3xl md:text-4xl xl:text-5xl leading-tight max-w-2xl text-balance">
              Ganhe até <span className="whitespace-nowrap">R$ 1.000</span>{" "}
              indicando pessoas para a Multiluz!
            </h1>

            {/* Descrição */}
            <p className="text-white/95 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
              Receba <strong className="text-white">R$ 500 por reunião</strong>{" "}
              e mais{" "}
              <strong className="text-white">R$ 500 pela contratação</strong> da
              Multiluz. E seus indicados? Eles começam com{" "}
              <strong className="text-white">50% de desconto</strong> nas duas
              primeiras mensalidades.
            </p>

            {/* CTA único */}
      <div className="w-full sm:w-auto">
              <Button
                size="lg"
        className="w-full sm:w-auto px-8 sm:px-10 py-4 text-sm sm:text-base md:text-lg font-bold rounded-full shadow-lg bg-[#009485] hover:bg-[#007d73] text-white transition-colors focus-visible:ring-offset-0"
              >
                Conheça o Programa!
              </Button>
            </div>
          </div>

          {/* RIGHT - Mockup / Vídeo */}
          <div className="flex justify-center lg:justify-end mt-4 sm:mt-0">
            <div className="relative">
              {/* Phone frame simplificado */}
              <div className="relative w-[240px] h-[430px] sm:w-[300px] sm:h-[540px] md:w-[340px] md:h-[600px] rounded-[2.5rem] sm:rounded-[3rem] bg-black border-4 border-black shadow-2xl overflow-hidden">
                <div className="absolute inset-0 rounded-[2.6rem] overflow-hidden">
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
