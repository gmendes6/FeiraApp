import React from "react";
import { cn } from "@/lib/utils";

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
  tituloDesconto: "Desconto de 50%",
  subtituloDesconto: "nas 2 primeiras mensalidades da Buzzmonitor",
  ctaLabel: "Tô na Jogada, Quero Minhas Recompensas!",
  ctaHref: "#",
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
  const p = { ...defaults, ...props };

  return (
    <section
      className={cn(
        "relative w-full bg-background text-foreground",
        props.className
      )}
      aria-labelledby="rewards-inline-heading"
    >
      {p.faixaTopoUrl && (
        <div className="pointer-events-none select-none">
          <img
            src={p.faixaTopoUrl}
            alt="Faixa decorativa"
            className="mx-auto max-w-4xl w-full object-cover object-center aspect-[704/125]"
            loading="lazy"
            decoding="async"
          />
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <h2 id="rewards-inline-heading" className="sr-only">
          Recompensas por indicação
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative">
            {p.seloEsquerdaUrl && (
              <img
                src={p.seloEsquerdaUrl}
                alt="Elemento decorativo"
                className="absolute -top-8 -left-6 h-16 w-16 object-contain opacity-90"
                loading="lazy"
              />
            )}
            <div
              className="rounded-2xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col items-center text-center gap-3"
              style={{ borderColor: "hsl(var(--primary))" }}
            >
              <p className="text-lg md:text-xl font-medium">
                {p.tituloReuniao}
              </p>
              <span className="font-bold text-5xl md:text-6xl tracking-tight text-primary">
                {p.valorReuniao}
              </span>
            </div>
          </div>

          <div className="relative">
            {p.seloDireitaUrl && (
              <img
                src={p.seloDireitaUrl}
                alt="Elemento decorativo"
                className="absolute -top-8 -right-6 h-16 w-16 object-contain opacity-90"
                loading="lazy"
              />
            )}
            <div
              className="rounded-2xl border shadow-sm p-6 bg-white/80 backdrop-blur"
              style={{ borderColor: "hsl(var(--teal))" }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="order-2 sm:order-1 flex flex-col items-center text-center">
                  <p className="text-lg md:text-xl font-medium">
                    {p.tituloFechamento}
                  </p>
                  <span className="font-bold text-5xl md:text-6xl tracking-tight text-primary">
                    {p.valorFechamento}
                  </span>
                </div>
                <div className="order-1 sm:order-2">
                  {p.imagemDireitaUrl && (
                    <img
                      src={p.imagemDireitaUrl}
                      alt="Ilustração contratação"
                      className="mx-auto w-full max-w-xs aspect-[320/189] object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="mt-8 rounded-2xl border bg-card shadow-sm px-6 py-5 flex flex-col md:flex-row md:items-center gap-4"
          style={{ borderColor: "hsl(var(--border))" }}
        >
          <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary leading-none">
            {p.tituloDesconto}
          </h3>
          <p className="text-lg md:text-xl flex-1">{p.subtituloDesconto}</p>
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={p.ctaHref}
            className="inline-flex items-center justify-center rounded-full border-2 border-primary px-8 py-3 font-extrabold text-sm md:text-base transition hover:bg-primary/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring text-primary"
          >
            {p.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
