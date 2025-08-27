import React, { useState } from "react";
import { Box, Container, Typography } from "@mui/material";
import { DecorativeStarIcon } from "@/components/ui/decorative-elements";

type Faq = { q: string; a: React.ReactNode };
const faqs: Faq[] = [
  {
    q: "O que é uma indicação potencial para o programa?",
    a: (
      <>
        Uma indicação com potencial tem conta de luz alta e incidência solar na
        maior parte do dia: casas próprias; comércios que ficam ligados o dia
        todo (padaria, mercado, barbearia, academia); empresas com galpão ou
        terreno; condomínios, igrejas e escolas com áreas comuns; e
        sítios/fazendas com bombas ou irrigação.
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
    q: "Como vou saber se minha indicação foi aceita?",
    a: (
      <>
        Após enviar sua indicação, você poderá entrar em contato com o nosso
        setor de pré-vendas e saber se ela foi recebida com sucesso. Mais tarde,
        entraremos em contato para informar sobre o status da indicação.
      </>
    ),
  },
  {
    q: "Qual o limite de indicações que posso fazer?",
    a: (
      <>
        Não há limite! Você pode indicar quantas pessoas quiser e maximizar suas
        chances de ganhar recompensas emocionantes.
      </>
    ),
  },
  {
    q: "Quando e como recebo o pagamento do meu pix?",
    a: (
      <>
        Assim que a pessoa indicada fechar um contrato e efetuar o pagamento de
        80% do valor da usina, você receberá uma mensagem solicitando os seus
        dados para transferência.
      </>
    ),
  },
  {
    q: "O que acontece se a pessoa indicada cancelar o contrato?",
    a: (
      <>
        Infelizmente, as recompensas só são concedidas após a confirmação do
        pagamento. Se o contrato for cancelado antes disso, a indicação não será
        considerada válida para fins de premiação.
      </>
    ),
  },
  {
    q: "Posso participar do programa mesmo não sendo cliente da Multiluz Solar?",
    a: (
      <>
        Claro! Nosso programa de indicação está aberto a todos,
        independentemente de ser cliente ou não.
      </>
    ),
  },
  {
    q: "Posso indicar pessoas que já estejam em contato com a Multiluz Solar ou já sejam clientes?",
    a: (
      <>
        Infelizmente não, o programa de indicação se destina apenas a novos
        clientes que ainda não têm contato com a Multiluz Solar.
      </>
    ),
  },
  {
    q: "Como acompanho o status das minhas indicações?",
    a: (
      <>
        Você pode entrar em contato com o nosso time, pelo WhatsApp
        (31)9938-5752. Eles estarão prontos para fornecer informações
        atualizadas sobre o andamento das suas indicações e responder a
        quaisquer perguntas que você possa ter sobre o programa.
      </>
    ),
  },
  {
    q: "E se eu tiver alguma dúvida durante o processo?",
    a: (
      <>
        Ficamos à disposição! Nosso time, pelo WhatsApp (31)9938-5752, estará
        pronto para esclarecer todas as suas dúvidas e garantir que você tenha a
        melhor experiência possível no programa.
      </>
    ),
  },
];

interface FaqItemProps {
  idx: number;
  f: Faq;
  isOpen: boolean;
  onToggle: (i: number) => void;
}
const FaqItem: React.FC<FaqItemProps> = ({ idx, f, isOpen, onToggle }) => {
  const panelId = `faq-panel-${idx}`;
  const buttonId = `faq-button-${idx}`;
  return (
    <Box
      component="article"
      itemScope
      itemProp="mainEntity"
      itemType="https://schema.org/Question"
      sx={{
        border: "1px solid",
        borderColor: isOpen ? "primary.main" : "grey.300",
        borderRadius: { xs: 2, sm: 3 },
        bgcolor: "#fff",
        overflow: "hidden",
        boxShadow: "0 2px 4px rgba(0,0,0,0.04)",
      }}
    >
      <Box component="h3" m={0} itemProp="name">
        <Box
          id={buttonId}
          component="button"
          onClick={() => onToggle(idx)}
          aria-expanded={isOpen}
          aria-controls={panelId}
          sx={{
            width: "100%",
            textAlign: "left",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 1.5, sm: 2 },
            px: { xs: 2, sm: 2.5, md: 3.5 },
            py: { xs: 1.5, sm: 1.8, md: 2 },
            fontWeight: 500,
            cursor: "pointer",
            bgcolor: "transparent",
            border: 0,
            fontSize: { xs: 14, sm: 15.5 },
            color: "grey.900",
            transition: "background .25s",
            "&:hover": { bgcolor: "grey.50" },
            "&:focus-visible": {
              outline: "2px solid",
              outlineColor: "primary.main",
              outlineOffset: 2,
            },
          }}
        >
          <span>{f.q}</span>
          <Box
            aria-hidden
            sx={{
              transition: "transform .35s",
              fontSize: { xs: 16, sm: 18 },
              lineHeight: 1,
              color: "primary.main",
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
              flexShrink: 0,
            }}
          >
            ▼
          </Box>
        </Box>
      </Box>
      <Box
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        itemProp="acceptedAnswer"
        itemScope
        itemType="https://schema.org/Answer"
        sx={{
          display: "grid",
          gridTemplateRows: isOpen ? "1fr" : "0fr",
          transition: "grid-template-rows .35s ease-out",
        }}
      >
        <Box sx={{ overflow: "hidden", minHeight: 0 }}>
          <Box
            itemProp="text"
            sx={{
              px: { xs: 2, sm: 2.5, md: 3.5 },
              pb: { xs: 2, sm: 2.2, md: 2.8 },
              pt: 0,
              fontSize: { xs: "0.9rem", sm: "0.975rem" },
              lineHeight: 1.55,
              color: "grey.700",
              a: {
                color: "primary.main",
                textDecoration: "underline",
                "&:hover": { textDecoration: "none" },
              },
            }}
          >
            {f.a}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

const FaqSectionMUI: React.FC = () => {
  const [openMap, setOpenMap] = useState<boolean[]>(() =>
    faqs.map(() => false)
  );
  const toggle = (i: number) =>
    setOpenMap((m) => m.map((v, idx) => (idx === i ? !v : v)));
  return (
    <Box
      component="section"
      id="faq"
      sx={{
        scrollMarginTop: 112,
        /* reduzir margem vertical para ficar mais compacto */
        mb: { xs: 4, sm: 6 },
        position: "relative",
        minHeight: { xs: "100vh", sm: 380, md: 480 },
        display: "flex",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          insetX: 0,
          top: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          pointerEvents: "none",
          left: 0,
          right: 0,
          margin: "0 auto",
        }}
      >
        <DecorativeStarIcon className="hidden md:block h-10 w-10" />
      </Box>
      <Container
        maxWidth="md"
        sx={{
          px: { xs: 2, sm: 3, md: 4 },
          py: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Box textAlign="center" mb={{ xs: 5, sm: 6 }}>
          <Box
            sx={{
              mx: "auto",
              display: "flex",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <Typography
              aria-hidden
              sx={{
                position: "absolute",
                inset: 0,
                transform: "translate(4px,4px)",
                fontWeight: 900,
                fontSize: { xs: 24, sm: 36, md: 44, lg: 48 },
                color: "primary.main",
                letterSpacing: "-1px",
              }}
            >
              FAQ
            </Typography>
            <Typography
              sx={{
                position: "relative",
                fontWeight: 900,
                fontSize: { xs: 24, sm: 36, md: 44, lg: 48 },
                color: "#fff",
                WebkitTextStroke: (theme) =>
                  `${theme.breakpoints.down("sm") ? "3px" : "4px"} ${
                    theme.palette.primary.main
                  }`,
                paintOrder: "stroke fill",
                letterSpacing: "-1px",
              }}
            >
              FAQ
            </Typography>
          </Box>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: 16, sm: 18, md: 20 },
              fontWeight: 600,
              mt: 1,
              color: "grey.900",
            }}
          >
            Dúvidas Frequentes
          </Typography>
        </Box>
        <Box
          itemScope
          itemType="https://schema.org/FAQPage"
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: { xs: 0.75, sm: 1, md: 1.25 },
          }}
        >
          {faqs.map((f, idx) => (
            <FaqItem
              key={idx}
              idx={idx}
              f={f}
              isOpen={openMap[idx]}
              onToggle={toggle}
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default FaqSectionMUI;
