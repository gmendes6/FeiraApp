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
  subtituloDesconto: "nas 2 primeiras mensalidades da Multiluz",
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
        "relative w-full bg-gradient-to-br from-background via-primary/5 to-background text-foreground overflow-hidden",
        props.className
      )}
      aria-labelledby="rewards-inline-heading"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-teal/10 rounded-full blur-3xl" />
      </div>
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

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            Suas Recompensas
          </div>
          <h2
            id="rewards-inline-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
          >
            Ganhe por cada <span className="text-gradient-blue">indicação</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Quanto mais você indica, mais você ganha. É simples assim!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 items-stretch">
          <div className="relative group h-full">
            {p.seloEsquerdaUrl && (
              <img
                src={p.seloEsquerdaUrl}
                alt="Elemento decorativo"
                className="absolute -top-6 -left-6 h-16 w-16 object-contain opacity-90 group-hover:scale-110 transition-transform duration-300 z-20"
                loading="lazy"
              />
            )}
            <div className="relative h-full rounded-3xl bg-gradient-to-br from-white to-teal-50 border-2 border-teal/20 shadow-xl shadow-teal/10 p-8 hover:shadow-2xl hover:shadow-teal/20 transition-all duration-300 hover:scale-105 overflow-hidden flex">
              <div className="absolute inset-0 bg-gradient-to-br from-teal/5 to-transparent" />
              <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 items-center w-full">
                <div className="order-2 sm:order-1 text-center sm:text-left sm:col-span-1">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-teal/10 rounded-2xl mb-4">
                    <svg
                      className="w-8 h-8 text-teal"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-lg font-semibold text-gray-700 mb-4">
                    {p.tituloReuniao}
                  </p>
                  <span className="block text-5xl md:text-6xl font-black text-teal mb-2">
                    {p.valorReuniao}
                  </span>
                  <p className="text-sm text-gray-500">Por reunião realizada</p>
                </div>
                {/* Coluna vazia para manter o mesmo layout do card da direita */}
                <div
                  className="order-1 sm:order-2 hidden sm:block"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          <div className="relative group h-full">
            {p.seloDireitaUrl && (
              <img
                src={p.seloDireitaUrl}
                alt="Elemento decorativo"
                className="absolute -top-6 -right-6 h-16 w-16 object-contain opacity-90 group-hover:scale-110 transition-transform duration-300 z-20"
                loading="lazy"
              />
            )}
            <div className="relative h-full rounded-3xl bg-gradient-to-br from-white to-teal-50 border-2 border-teal/20 shadow-xl shadow-teal/10 p-8 hover:shadow-2xl hover:shadow-teal/20 transition-all duration-300 hover:scale-105 overflow-hidden flex">
              <div className="absolute inset-0 bg-gradient-to-br from-teal/5 to-transparent" />
              <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 items-center w-full">
                <div className="order-2 sm:order-1 text-center sm:text-left">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-teal/10 rounded-2xl mb-4">
                    <svg
                      className="w-8 h-8 text-teal"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-lg font-semibold text-gray-700 mb-4">
                    {p.tituloFechamento}
                  </p>
                  <span className="block text-5xl md:text-6xl font-black text-teal mb-2">
                    {p.valorFechamento}
                  </span>
                  <p className="text-sm text-gray-500">Por contrato fechado</p>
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

        <div className="relative rounded-3xl bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 shadow-xl shadow-amber-100 px-8 py-6 mb-12 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-orange-500/5" />
          <div className="relative flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-3xl md:text-4xl font-black text-amber-600 leading-none">
                  {p.tituloDesconto}
                </h3>
                <p className="text-amber-700 font-medium">Para o indicado</p>
              </div>
            </div>
            <div className="flex-1">
              <p className="text-lg md:text-xl text-gray-700 font-medium">
                {p.subtituloDesconto}
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <a
            href={p.ctaHref}
            className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary px-10 py-4 font-bold text-lg text-white transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/25 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30"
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
      </div>
    </section>
  );
}
