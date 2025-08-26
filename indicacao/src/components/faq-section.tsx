import React, { useState } from "react";
import { DecorativeStarIcon } from "@/components/ui/decorative-elements";
import { theme } from "@/theme/theme";

const faqs = [
  {
    q: "O que é um lead potencial para o programa?",
    a: (
      <>
        Um lead potencial é uma pessoa que demonstra interesse na Multiluz e tem
        uma alta probabilidade de se tornar cliente. No contexto do programa
        Indique &amp; Ganhe, os <strong>leads potenciais</strong> são decisores
        de empresas e agências, como gestores ou coordenadores de marketing, que
        trabalham em organizações que precisam gerenciar múltiplos canais, fazer
        relacionamento com os consumidores e obter insights estratégicos.
      </>
    ),
  },
  {
    q: "Como posso fazer uma indicação?",
    a: (
      <>
        É simples! Basta preencher o formulário na nossa landing page,
        fornecendo os detalhes completos da pessoa que você deseja indicar.
      </>
    ),
  },
  {
    q: "Qual é o limite de indicações que posso fazer?",
    a: (
      <>
        Não há limite! Você pode indicar quantas pessoas quiser e maximizar suas
        chances de ganhar recompensas emocionantes.
      </>
    ),
  },
  {
    q: "Como vou saber se minha indicação foi aceita?",
    a: (
      <>
        Após enviar sua indicação, você receberá um e-mail de confirmação para
        saber que ela foi recebida com sucesso. Mais tarde, entraremos em
        contato para informar sobre a validação e status da indicação.
      </>
    ),
  },
  {
    q: "Quando e como recebo minhas recompensas?",
    a: (
      <>
        Assim que a pessoa indicada fechar um contrato de 6 meses e efetuar o
        primeiro pagamento, você receberá um e-mail com detalhes sobre como
        resgatar suas recompensas.
      </>
    ),
  },
  {
    q: "O que acontece se a pessoa indicada cancelar o contrato?",
    a: (
      <>
        Infelizmente, as recompensas só são concedidas após a confirmação do
        primeiro pagamento. Se o contrato for cancelado antes disso, a indicação
        não será considerada válida para fins de premiação.
      </>
    ),
  },
  {
    q: "Posso participar do programa mesmo que eu não seja cliente da Multiluz?",
    a: (
      <>
        Claro! Nosso programa de indicação está aberto a todos,
        independentemente de ser cliente ou não.
      </>
    ),
  },
  {
    q: "Posso indicar pessoas que já são clientes da Multiluz?",
    a: (
      <>
        Infelizmente não, o programa de indicação se destina apenas a novos
        clientes que ainda não têm contrato com a Multiluz.
      </>
    ),
  },
  {
    q: "Como acompanho o status das minhas indicações?",
    a: (
      <>
        Você pode entrar em contato com o nosso time pelo e-mail{" "}
        <a
          className="underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-offset-2"
          href="mailto:indiqueeganhe@Multiluz.com.br"
        >
          indiqueeganhe@Multiluz.com.br
        </a>
        . Eles estarão prontos para fornecer informações atualizadas sobre o
        andamento das suas indicações e responder a quaisquer perguntas que você
        possa ter sobre o programa.
      </>
    ),
  },
  {
    q: "E se eu tiver alguma dúvida durante o processo?",
    a: (
      <>
        Ficamos à disposição! Nosso time, pelo e-mail{" "}
        <a
          className="underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-offset-2"
          href="mailto:indiqueeganhe@Multiluz.com.br"
        >
          indiqueeganhe@Multiluz.com.br
        </a>
        , estará pronto para esclarecer todas as suas dúvidas e garantir que
        você tenha a melhor experiência possível no programa.
      </>
    ),
  },
];

function FaqItem({
  idx,
  question,
  answer,
  isOpen,
  onToggle,
}: {
  idx: number;
  question: string;
  answer: React.ReactNode;
  isOpen: boolean;
  onToggle: (index: number) => void;
}) {
  const panelId = `faq-panel-${idx}`;
  const buttonId = `faq-button-${idx}`;

  return (
    <article
      className="rounded-xl bg-white shadow-sm border border-gray-200 overflow-hidden"
      itemScope
      itemProp="mainEntity"
      itemType="https://schema.org/Question"
    >
      <h3 className="m-0" itemProp="name">
        <button
          id={buttonId}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => onToggle(idx)}
          className="w-full flex items-center justify-between gap-4 text-left px-4 py-3 md:px-5 md:py-4 font-medium hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors"
        >
          <span className="text-gray-800">{question}</span>
          <span
            aria-hidden
            className={`transition-transform text-primary ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          >
            ▼
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
        itemProp="acceptedAnswer"
        itemScope
        itemType="https://schema.org/Answer"
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className="px-4 pb-4 md:px-5 md:pb-5 text-[0.975rem] leading-6 text-gray-700"
            itemProp="text"
          >
            {answer}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function FaqMultiluz() {
  const [openMap, setOpenMap] = useState(() => faqs.map((_, i) => i === 0)); // abre o primeiro por padrão

  const toggle = (index: number) => {
    setOpenMap((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  return (
    <section className="relative mb-16 scroll-mt-28" id="faq">
      {/* Faixa decorativa superior (opcional) */}
      <div className="absolute inset-x-0 -top-10 mx-auto w-full max-w-5xl px-4">
        <DecorativeStarIcon className="hidden md:block absolute top-3 left-1/2 -translate-x-1/2 h-14 w-14 opacity-80" />
      </div>

      <div className="mx-auto max-w-3xl px-4 md:px-6 lg:px-8">
        {/* Título */}

        <div className="text-center pt-16 md:pt-24 pb-6">
          <div className="mx-auto flex justify-center relative">
            <span
              aria-hidden
              className="absolute inset-0 translate-x-[6px] translate-y-[6px] font-black select-none text-4xl sm:text-5xl md:text-6xl"
              style={{
                color: theme.colors.primary,
              }}
            >
              FAQ
            </span>
            <span
              className="relative z-10 font-black text-4xl sm:text-5xl md:text-6xl"
              style={{
                WebkitTextStroke: `6px ${theme.colors.primary}`,
                paintOrder: "stroke fill",
                color: "white",
              }}
            >
              FAQ
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-gray-900">
            Dúvidas Frequentes
          </h2>
        </div>

        {/* Container FAQ com marcação Schema.org */}
        <div
          className="space-y-3 md:space-y-4"
          itemScope
          itemType="https://schema.org/FAQPage"
        >
          {faqs.map((item, idx) => (
            <FaqItem
              key={idx}
              idx={idx}
              question={item.q}
              answer={item.a}
              isOpen={openMap[idx]}
              onToggle={toggle}
            />
          ))}
        </div>
      </div>

      {/* Ícone decorativo flutuante (opcional) */}
    </section>
  );
}
