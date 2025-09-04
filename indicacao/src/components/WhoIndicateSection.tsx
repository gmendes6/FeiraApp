import React from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import MagicBento from "./reactbits/MagicBento";
import { theme } from "@/theme/theme";
import { DecorativeStarIcon } from "./ui/decorative-elements";

const cards = [
  {
    title: "Residências e Famílias 🏢",
    bullets: [
      "Proprietários de imóveis.",
      "Conta de luz superior a R$250,00/mês.",
      "Telhado bom, área livre e pouca sombra.",
      "Foco: reduzir a conta e valorizar o imóvel.",
    ],
  },
  {
    title: "Comércios & Serviços 🏪",
    bullets: [
      "Lojas, padarias, mercados, bares, salões, academias, eascritórios.",
      "Operação perene (freezers, fornos, ar-condicionado).",
      "Objetivo: baixar custos fixos sem parar a operação.",
      "Telhado/estacionamento disponível.",
    ],
  },
  {
    title: "Empresas & Indústrias 🏭",
    bullets: [
      "Consumo acima de 4.000 kWh/mês.",
      "Galpão/solo com grande área livre para módulos.",
      "Turnos prolongados e climatização/equipamentos pesados.",
    ],
  },
  {
    title: "Condomínios, Igrejas & Escolas ⛪🏫",
    bullets: [
      "Áreas comuns com bombas, elevadores, iluminação.",
      "Consumo 1.000–3.000+ kWh/mês.",
      "Objetivo: reduzir taxa condominial/despesas da instituição.",
    ],
  },
  {
    title: "Zona Rural (sítios, fazendas) 🌾",
    bullets: [
      "Irrigação, resfriadores, bombas e motores elevam o consumo.",
      "Telhado ou instalação no solo com boa insolação.",
    ],
  },
];

// We'll render card content directly inside MagicBento (keeps OrangeCard available if needed elsewhere)

const WhoIndicateSection: React.FC = () => {
  return (
    <Box
      id="quem-indicar"
      component="section"
      sx={{
        position: "relative",
        scrollMarginTop: 112,
        background: "linear-gradient(135deg,#F8F8F8,#f8fbff)",
        minHeight: { xs: "100vh", sm: 400, md: 500 },
        display: "flex",
        alignItems: "center",
        paddingBottom: { xs: 4, sm: 6, md: 8 },
      }}
    >
      <Container maxWidth="lg">
        {/* Título em estilo com contorno */}
        <Box textAlign="center" mb={{ xs: 3, sm: 4 }}>
          <Box
            sx={{
              display: "inline-block",
              position: "relative",
              fontWeight: 900,
              fontSize: { xs: 22, sm: 32, md: 40 },
              lineHeight: { xs: 1.12, md: 1.06 },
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
            <Box
              aria-hidden
              sx={{
                position: "absolute",
                inset: 0,
                transform: "translate(0,3vw,0.3vw)",
                color: "primary.main",
                opacity: 0.95,
                fontWeight: 900,
                marginTop: 2,
              }}
            >
              Quem vale a pena indicar?
            </Box>
            <Box
              sx={{
                position: "relative",
                zIndex: 1,
                color: "#fff",
                marginTop: 2,

                WebkitTextStroke: (theme) =>
                  `3px ${theme.palette.primary.main}`,
                paintOrder: "stroke fill",
              }}
            >
              Quem vale a pena indicar?
            </Box>
          </Box>
          <Typography
            sx={{
              mt: { xs: 1.5, sm: 2 },
              color: "text.secondary",
              maxWidth: 720,
              mx: "auto",
              fontSize: { xs: 14, sm: 16 },
            }}
          >
            Conheça os perfis que mais se tornam clientes da Multiluz e fazem
            sua indicação virar Pix.
          </Typography>
        </Box>

        {/* MagicBento replaces the grid: pass our cards and a renderCard that returns OrangeCard */}
        <MagicBento
          enableStars={true}
          enableSpotlight={true}
          enableBorderGlow={true}
          enableTilt={false}
          particleCount={8}
          glowColor={theme.colors.primary}
          cards={cards.map((c) => ({
            // map our shape to the MagicBento expected fields
            color: "#ffffff",
            title: c.title,
            description: c.bullets.join(" \n "),
            label: "",
            meta: c,
          }))}
          renderCard={(card) => (
            <Box
              sx={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                px: { xs: 1.5, sm: 2 },
              }}
            >
              <Box
                sx={{
                  p: { xs: 2, sm: 2.6 },
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 800,
                      color: "#0f172a",
                      fontSize: { xs: 15, sm: 17 },
                    }}
                  >
                    {card.title}
                  </Typography>
                </Box>

                <Box
                  component="ul"
                  sx={{
                    listStyle: "none",
                    p: 0,
                    m: 0,
                    mt: 0.5,
                    display: "flex",
                    flexDirection: "column",
                    gap: 0.5,
                  }}
                >
                  {((card.meta?.bullets as string[]) || [card.description]).map(
                    (b, i) => (
                      <Box
                        key={i}
                        component="li"
                        sx={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 1,
                        }}
                      >
                        <Box
                          sx={{
                            mt: "6px",
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: theme.colors.primary,
                            flex: "0 0 auto",
                          }}
                        />
                        <Typography
                          sx={{
                            color: "#334155",
                            fontSize: { xs: 13, sm: 14 },
                            lineHeight: 1.3,
                          }}
                        >
                          {b}
                        </Typography>
                      </Box>
                    )
                  )}
                </Box>
              </Box>
            </Box>
          )}
        />

        {/* CTA */}
        <Box textAlign="center" mt={{ xs: 4, sm: 5 }}>
          <Button
            href="#indicar"
            variant="contained"
            size="large"
            sx={{
              fontWeight: 800,
              borderRadius: 999,
              px: { xs: 4, sm: 5 },
              py: { xs: 1.1, sm: 1.4 },
              border: (theme) => `2px solid ${theme.palette.primary}`,
              background: (theme) =>
                `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
              boxShadow: "0 12px 28px -8px rgba(29,59,158,0.35)",
              letterSpacing: ".3px",
            }}
          >
            Tô Dentro, Quero Indicar Agora!
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default WhoIndicateSection;
