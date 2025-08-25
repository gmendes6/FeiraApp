import React from "react";
import { CalendarDays, MessageCircle, Gift, ArrowRight } from "lucide-react";

/**
 * Seção "É super fácil e rápido!" — Buzzmonitor
 * - Responsiva (mobile-first)
 * - Acessível (semântica, foco, aria-*)
 * - Marcação Schema.org (HowTo via JSON-LD)
 * - TailwindCSS
 * - Ícones lucide-react
 */

export type HowItWorksProps = {
  ctaHref?: string;
  onCtaClick?: () => void;
  imageSrc?: string; // Ilustração lateral opcional
  imageAlt?: string;
  className?: string;
};

const defaultIllustration =
  "https://pages.greatpages.com.br/indiqueeganhe.buzzmonitor.com.br/1752182029/imagens/desktop/285290_1_169198714674832636.svg";

const HowItWorks: React.FC<HowItWorksProps> = ({
  ctaHref = "#indicar",
  onCtaClick,
  imageSrc = defaultIllustration,
  imageAlt = "Ilustração de indicação simples e rápida",
  className = "",
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Como indicar e ganhar na Buzzmonitor",
    description:
      "Veja como indicar uma pessoa para conhecer a Buzzmonitor e ganhar recompensas em três passos simples.",
    totalTime: "PT5M",
    estimatedCost: { "@type": "MonetaryAmount", currency: "BRL", value: "0" },
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "1° Passo",
        text: "Fale com a pessoa interessada na Buzzmonitor e cadastre os dados dela no nosso formulário de indicação.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "2° Passo",
        text: "Nossa equipe entra em cena, agendando uma conversa com a pessoa indicada para apresentar a plataforma.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "3° Passo",
        text: "Se a indicação for um lead potencial e a reunião ocorrer, você recebe a primeira recompensa.",
      },
    ],
    supply: [{ "@type": "HowToSupply", name: "Formulário de indicação" }],
  };

  return (
    <section
      aria-labelledby="como-funciona-heading"
      className={`relative isolate w-full ${className}`}
    >
      {/* JSON-LD HowTo */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Lado esquerdo: Ilustração */}
          <div className="order-2 lg:order-1">
            <h2
              id="como-funciona-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-neutral-900"
            >
              É super fácil e rápido!
            </h2>

            <ol role="list" className="mt-6 space-y-6">
              <li className="group">
                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <div className="size-10 rounded-full bg-primary/10 grid place-items-center ring-1 ring-primary/20">
                      <span className="font-bold text-primary" aria-hidden>
                        1°
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900">
                      Fale e cadastre
                    </h3>
                    <p className="mt-1 text-neutral-700">
                      Fale com a pessoa interessada na Buzzmonitor e cadastre os
                      dados dela no nosso formulário de indicação.
                    </p>
                  </div>
                </div>
              </li>

              <li className="group">
                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <div className="size-10 rounded-full bg-primary/10 grid place-items-center ring-1 ring-primary/20">
                      <span className="font-bold text-primary" aria-hidden>
                        2°
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900">
                      A gente agenda a conversa
                    </h3>
                    <p className="mt-1 text-neutral-700">
                      Nossa equipe entra em cena, agendando uma conversa com a
                      pessoa indicada para apresentar a plataforma.
                    </p>
                  </div>
                </div>
              </li>

              <li className="group">
                <div className="flex gap-4">
                  <div className="shrink-0 mt-1">
                    <div className="size-10 rounded-full bg-primary/10 grid place-items-center ring-1 ring-primary/20">
                      <span className="font-bold text-primary" aria-hidden>
                        3°
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900">
                      Receba sua recompensa
                    </h3>
                    <p className="mt-1 text-neutral-700">
                      Caso a indicação seja um <LeadPotentialTag /> e a{" "}
                      <strong>reunião ocorrer</strong>, você recebe a primeira
                      recompensa.
                    </p>
                  </div>
                </div>
              </li>
            </ol>

            {/* CTA */}
            <div className="mt-8">
              <a
                href={ctaHref}
                onClick={onCtaClick}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-lg font-bold text-primary transition hover:bg-primary/5 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
              >
                Partiu Ganhar, Quero Indicar Já!
                <ArrowRight className="size-5" aria-hidden />
              </a>
            </div>

            {/* Observação/nota visual opcional */}
            <div
              className="mt-6 rounded-3xl border border-border bg-muted p-5 shadow-sm"
              role="note"
              aria-label="Observação"
            >
              <p className="text-muted-foreground">
                Dica: quanto mais contexto você der sobre a empresa e a
                necessidade do contato indicado, maior a chance de qualificar
                como{" "}
                <span className="font-semibold text-primary">
                  lead potencial
                </span>
                .
              </p>
            </div>
          </div>

          {/* Lado direito: Cartaz/arte */}
          <div className="order-1 lg:order-2">
            <figure className="relative mx-auto max-w-md lg:max-w-none">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="sr-only">
                Ilustração da etapa de indicação Buzzmonitor
              </figcaption>
            </figure>

            {/* Cards de apoio com ícones (decorativos) */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg lg:max-w-none">
              <SupportCard
                icon={<MessageCircle className="size-5" aria-hidden />}
                title="Converse"
                text="Combine a indicação com seu contato."
              />
              <SupportCard
                icon={<CalendarDays className="size-5" aria-hidden />}
                title="Agende"
                text="A equipe marca a conversa."
              />
              <SupportCard
                icon={<Gift className="size-5" aria-hidden />}
                title="Ganhe"
                text="Recompensa liberada quando a reunião acontece."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

/* --- Subcomponentes --- */

const SupportCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  text: string;
}> = ({ icon, title, text }) => (
  <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
    <div className="flex items-center gap-2 text-neutral-900">
      <div
        className="grid size-8 place-items-center rounded-full bg-neutral-100"
        aria-hidden
      >
        {icon}
      </div>
      <p className="font-semibold">{title}</p>
    </div>
    <p className="mt-1 text-sm text-neutral-700">{text}</p>
  </div>
);

/** Marca "lead potencial" como interativo, com explicação embutida (sem JS externo). */
const LeadPotentialTag: React.FC = () => (
  <details className="inline-block align-middle">
    <summary className="inline cursor-pointer font-bold text-primary underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 rounded-sm">
      lead potencial*
    </summary>
    <div className="mt-2 max-w-md rounded-xl border border-neutral-200 bg-white p-4 text-sm text-neutral-700 shadow-lg">
      Consideramos lead potencial quando o contato indicado tem perfil e
      interesse alinhados com a Buzzmonitor (ex.: usa ou precisa de soluções de
      Social CRM, Monitoramento e Atendimento, possui budget e autoridade de
      compra).
    </div>
  </details>
);
