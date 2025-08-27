import React from "react";
import { Box, Container, Grid, Typography, Button, Stack } from "@mui/material";
import RegulamentoPdf from "@/assets/regulamento.pdf";

const RegulamentoSection: React.FC = () => {
  return (
    <Box
      component="section"
      id="regulamento"
      sx={{
        position: "relative",
        scrollMarginTop: 112,
        py: { xs: 8, sm: 10, lg: 12 },
        background: "#fafafa",
        overflow: "hidden",
      }}
    >
      {/* Soft background accents */}
      <Box sx={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <Box
          sx={{
            position: "absolute",
            top: { xs: "12%", md: "18%" },
            left: { xs: "-6%", md: "-2%" },
            width: 220,
            height: 220,
            bgcolor: "primary.light",
            opacity: 0.08,
            borderRadius: "50%",
            filter: "blur(60px)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: { xs: "-6%", md: "-10%" },
            right: { xs: "-8%", md: "-6%" },
            width: 260,
            height: 260,
            bgcolor: "primary.main",
            opacity: 0.06,
            borderRadius: "50%",
            filter: "blur(70px)",
          }}
        />
      </Box>

      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          {/* Título estilizado à esquerda */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                fontWeight: 900,
                fontSize: { xs: 22, sm: 32, md: 42, lg: 50 },
                lineHeight: { xs: 1.1, md: 1.07 },
                position: "relative",
                display: "inline-block",
                textAlign: { xs: "center", md: "left" },
              }}
            >
              <Box
                aria-hidden
                sx={{
                  position: "absolute",
                  inset: 0,
                  transform: "translate(6px,6px)",
                  fontWeight: 900,
                  color: "primary.main",
                  opacity: 0.95,
                }}
              >
                Conheça o <br /> REGULAMENTO <br /> para participar
              </Box>
              <Box
                sx={{
                  position: "relative",
                  zIndex: 1,
                  color: "#fff",
                  WebkitTextStroke: (theme) =>
                    `4px ${theme.palette.primary.main}`,
                  paintOrder: "stroke fill",
                }}
              >
                Conheça o <br /> REGULAMENTO <br /> para participar
              </Box>
            </Box>
          </Grid>

          {/* Texto e CTA à direita */}
          <Grid item xs={12} md={6}>
            <Typography
              variant="body1"
              sx={{ mb: 2, textAlign: { xs: "center", md: "left" } }}
            >
              Nosso Programa de Indicação Multiluz Solar recompensa você por
              indicar interessados em usinas fotovoltaicas. Você indica, nossa
              equipe atende e, se contratar, você recebe.
            </Typography>
            <Typography
              variant="body2"
              sx={{ mb: 3, textAlign: { xs: "center", md: "left" } }}
            >
              Antes de enviar, leia as diretrizes: elegibilidade, validação do
              consumo e prazos de pagamento.
            </Typography>
            <Box textAlign={{ xs: "center", md: "left" }}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                justifyContent={{ xs: "center", md: "flex-start" }}
                alignItems="center"
              >
                <Button
                  component="a"
                  href={RegulamentoPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  color="primary"
                  size="large"
                  sx={{
                    fontWeight: 700,
                    borderRadius: 999,
                    px: { xs: 3, sm: 4 },
                    py: { xs: 1, sm: 1.5 },
                    boxShadow: "0 10px 20px -8px rgba(0,0,0,0.15)",
                  }}
                >
                  Ler o Regulamento
                </Button>
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default RegulamentoSection;
