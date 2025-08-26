import arrowIcon from "@/assets/arrowIcon.png";
import { theme } from "@/theme/theme";

export default function HeroIndiqueEGanhe({
  bgImage = "https://pages.greatpages.com.br/indiqueeganhe.buzzmonitor.com.br/1752182029/imagens/desktop/285290_1_93023.png",
  overlayColor = "#1d3b9e", // base da camada inferior
  overlayOpacity = 0.55,
  title = "Quanto mais indicações maiores suas chances de recompensas",
  steps = [
    "Preencha seus dados e os do contato que você quer indicar.",
    "Nossa equipe avalia e agenda a conversa com o indicado.",
    "Reunião realizada? Você já está no caminho das recompensas!",
  ],
  badgeImage = arrowIcon, // substituído para usar o asset local
  helperImage = "https://pages.greatpages.com.br/indiqueeganhe.buzzmonitor.com.br/1752182029/imagens/desktop/285290_1_171821412260824152.svg",
  formSrc = "https://form.jotform.com/242464989976077?parentURL=https%3A%2F%2Findiqueeganhe.buzzmonitor.com.br%2F&jsForm=true",
  className = "",
}: {
  bgImage?: string;
  overlayColor?: string;
  overlayOpacity?: number;
  title?: string;
  steps?: string[];
  badgeImage?: string; // continua opcional para permitir override externo
  helperImage?: string;
  formSrc?: string;
  className?: string;
}) {
  return (
    <section
      id="indicar"
      className={`relative w-full scroll-mt-28 ${className}`}
      style={{
        // Set the background with a fallback color
        backgroundColor: overlayColor,
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlays em camadas: gradiente + radial + cor base */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-100 mix-blend-multiply"
          style={{
            background:
              "linear-gradient(135deg, hsl(var(--blue-deep) / .92), hsl(var(--blue-main) / .88), hsl(var(--blue-light) / .85))",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 25% 35%, hsl(var(--blue-light) / .35), transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ backgroundColor: overlayColor, opacity: overlayOpacity }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-10 md:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Left column */}
          <div className="order-2 lg:order-1">
            {/* Headline */}
            <h1 className="mt-6 text-2xl font-bold leading-snug text-white md:text-3xl lg:text-4xl max-w-xl">
              {title}
            </h1>

            {/* Steps list estilizada como mini timeline */}
            <ol className="mt-8 space-y-5 relative before:absolute before:left-3 before:top-0 before:h-full before:w-px before:bg-white/15">
              {steps.map((step, i) => (
                <li key={i} className="relative pl-12 group">
                  <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full ring-2 ring-white/25 bg-white/10 backdrop-blur text-sm font-semibold text-white shadow-sm group-hover:bg-white/15 transition-colors">
                    {i + 1}
                  </span>
                  <p className="text-white/90 text-base md:text-lg leading-relaxed">
                    {step}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-4 max-w-lg">
              <h2
                id="indique-heading"
                className="font-black leading-[1.07] text-2xl sm:text-3xl md:text-4xl xl:text-5xl tracking-tight text-center w-full flex justify-center"
              >
                <span className="inline-block relative text-center">
                  <span
                    aria-hidden
                    className="absolute inset-0 translate-x-[6px] translate-y-[6px] font-black opacity-95 select-none"
                    style={{ color: "white" }}
                  >
                    Chegou a hora de você indicar!
                  </span>
                  <span
                    className="relative z-10 font-black"
                    style={{
                      WebkitTextStroke: "4px white",
                      paintOrder: "stroke fill",
                      color: theme.colors.primary,
                    }}
                  >
                    Chegou a hora de você indicar!
                  </span>
                </span>
              </h2>
            </div>

            {badgeImage ? (
              <div className="flex items-center justify-center mt-1">
                <div className="relative h-32 w-80 -rotate-6 select-none">
                  <img
                    src={badgeImage}
                    alt=""
                    className="h-full w-full object-contain drop-shadow"
                    draggable={false}
                  />
                </div>
              </div>
            ) : null}
          </div>

          {/* Right column – Jotform card */}
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-white/15 via-white/5 to-transparent blur-xl opacity-70" />
              <div className="rounded-3xl border border-white/15 bg-white/10 backdrop-blur-xl p-3 shadow-[0_8px_30px_-4px_rgba(0,0,0,0.35)]">
                <div className="rounded-2xl bg-white p-3 shadow-inner">
                  <iframe
                    title="BR | Comercial | Indique e Ganhe"
                    src={formSrc}
                    className="h-[560px] w-full border-0 rounded-xl"
                    allow="geolocation; microphone; camera; fullscreen"
                  />
                </div>
                <div className="mt-4 text-xs text-center text-white/70">
                  Seus dados são tratados conforme nossa Política de
                  Privacidade.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
