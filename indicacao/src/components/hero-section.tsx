import { Button } from "@/components/ui/button";
import {
  DecorativeStar,
  DecorativeCoin,
  DecorativeSparkle,
} from "@/components/ui/decorative-elements";
import phoneMockup from "@/assets/phone-mockup.jpg";

const HeroSection = () => {
  return (
    <section
      className="relative min-h-screen overflow-hidden flex items-center"
      style={{
        background:
          "radial-gradient(circle at 30% 30%, hsl(var(--blue-light) / .3), hsl(var(--primary) / .7) 45%, hsl(var(--blue-deep)) 90%)",
      }}
    >
      {/* Radial highlight overlay */}
      <div className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-50 bg-[radial-gradient(circle_at_70%_40%,rgba(255,255,255,0.25),transparent_60%)]" />
      {/* Decorative Elements */}
      <DecorativeStar className="top-20 left-10" size="sm" />
      <DecorativeStar className="top-32 right-20" size="lg" />
      <DecorativeCoin className="top-10 right-10" size="sm" />
      <DecorativeCoin className="top-40 left-20" size="md" />
      <DecorativeCoin className="bottom-20 right-10" size="lg" />
      <DecorativeSparkle className="top-16 left-1/4" />
      <DecorativeSparkle className="top-60 right-1/4" />
      <DecorativeSparkle className="bottom-32 left-1/3" />
      <DecorativeSparkle className="bottom-40 right-1/3" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-28">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-7">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 backdrop-blur px-5 py-2 rounded-full text-xs tracking-wide font-semibold uppercase text-white shadow-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-teal animate-pulse" />
              Programa Indique & Ganhe
            </div>

            {/* Main Heading */}
            <h1 className="font-bold leading-tight text-white text-4xl md:text-5xl xl:text-[3.5rem] xl:leading-[1.1]">
              Ganhe até
              <span className="mx-3 inline-block align-middle">
                <span className="relative inline-flex items-center">
                  <span className="absolute inset-0 rounded-hero bg-white/25 backdrop-blur border border-white/30" />
                  <span className="relative px-5 py-2 rounded-hero text-white font-extrabold drop-shadow-md" style={{ color: 'hsl(var(--blue-light))' }}>
                    R$ 1.000
                  </span>
                </span>
              </span>
              indicando pessoas para nossa plataforma!
            </h1>

            {/* Subtitle */}
            <p className="text-base md:text-lg xl:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              <strong className="text-white">R$ 500 por reunião válida</strong> +
              <strong className="text-white"> R$ 500 por contratação</strong>. Seu indicado começa com
              <strong className="text-white"> 50% OFF</strong> nas 2 primeiras mensalidades.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-start justify-center">
              <Button variant="teal" size="lg" className="px-8 text-base font-semibold shadow-lg hover:shadow-xl transition-shadow">
                Quero Indicar Agora
              </Button>
              <Button variant="ghost" size="lg" className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 text-base transition-all hover:border-white/50">
                Conheça o Programa
              </Button>
            </div>

            {/* Stats bar */}
            <div className="grid grid-cols-3 gap-4 pt-8 max-w-md mx-auto lg:mx-0 text-white/80 text-sm">
              <div className="flex flex-col items-center lg:items-start">
                <span className="font-bold text-white">R$ 500</span>
                <span className="opacity-80">Por reunião</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="font-bold text-white">R$ 500</span>
                <span className="opacity-80">Por contrato</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="font-bold text-white">50% OFF</span>
                <span className="opacity-80">Para o indicado</span>
              </div>
            </div>
          </div>

          {/* Right Content - Phone Mockup */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative group">
              <div className="absolute -inset-6 bg-white/10 rounded-[3.5rem] blur-2xl opacity-40 group-hover:opacity-60 transition-opacity" />
              <div className="w-80 h-[28rem] bg-black rounded-[3rem] p-2 shadow-2xl transform rotate-6 group-hover:rotate-2 transition-transform duration-500 will-change-transform">
                <div className="w-full h-full bg-gray-900 rounded-[2.6rem] overflow-hidden relative">
                  <img
                    src={phoneMockup}
                    alt="Mockup do programa de indicação"
                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                  />
                  {/* Play button overlay */}
                  <button
                    aria-label="Assistir vídeo do programa"
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="w-16 h-16 bg-red-600/90 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer shadow-lg ring-4 ring-white/20">
                      <svg
                        className="w-6 h-6 text-white ml-1"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </button>
                </div>
              </div>
              {/* Floating elements around phone */}
              <DecorativeSparkle className="top-2 -right-4" />
              <DecorativeSparkle className="bottom-12 -left-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
