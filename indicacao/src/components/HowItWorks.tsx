import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  Stack,
  Button,
} from "@mui/material";
import { AnimatedContent } from "@/components/reactbits/AnimatedContent";

export type HowItWorksMUIProps = { className?: string };

const steps = [
  {
    titulo: "1º Passo",
    subtitulo: "Envie a indicação.",
    texto:
      "Preencha nosso formulário com nome, WhatsApp, cidade e, se tiver, o valor em média que o seu indicado paga mensalmente de luz.",
  },
  {
    titulo: "2º Passo",
    subtitulo: "Diagnóstico gratuito.",
    texto:
      "Nossa equipe entra em contato com sua indicação, faz a análise do consumo e apresenta a melhor solução para economizar.",
  },
  {
    titulo: "3º Passo",
    subtitulo: "Acompanhamento pelo WhatsApp.",
    texto:
      "Você recebe as atualizações do atendimento da sua indicação e pode tirar dúvidas com a nossa equipe.",
  },
  {
    titulo: "4º Passo",
    subtitulo: "Contrato fechado = você recebe!",
    texto:
      "Se o indicado contratar, você ganha até R$ 400, de acordo com a faixa de kWh produzida pela usina contratada.",
  },
];

const HowItWorksMUI: React.FC<HowItWorksMUIProps> = () => {
  return (
    <Box
      component="section"
      id="como-funciona"
      sx={{
        position: "relative",
        scrollMarginTop: 96,
          /* seção mais compacta */
          minHeight: { xs: "70vh", sm: 320, md: 380 },
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{ py: { xs: 2, sm: 3, lg: 4 }, px: { xs: 1.5, sm: 2, md: 2.5 } }}
      >
  <Grid container spacing={{ xs: 2, md: 3 }} alignItems="center">
          <Grid item xs={12} md={6}>
            <Stack spacing={{ xs: 1, sm: 1.5 }}>
              <Box
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: 18, sm: 26, md: 32, lg: 40 },
                  lineHeight: { xs: 1.05, md: 1.06 },
                  textTransform: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: { xs: 0.2, sm: 0.5 },
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                {["Entenda", "como", "funciona", "o nosso", "programa"].map(
                  (w) => {
                    const outlined = ["entenda", "funciona"].includes(
                      w.toLowerCase()
                    );
                    return (
                      <Box
                        key={w}
                        sx={{ position: "relative", display: "block" }}
                      >
                        {outlined && (
                          <Box
                            aria-hidden
                              sx={{
                                position: "absolute",
                                inset: 0,
                                transform: "translate(0.2vw,0.2vw)",  ////mudado
                                fontWeight: 900,
                                color: "primary.main",
                                opacity: 0.95,
                              }}
                          >
                            {w}
                          </Box>
                        )}
                        <Box
                          sx={{
                            position: "relative",
                            zIndex: 1,
                            color: outlined ? "#fff" : "primary.main",
                            ...(outlined
                              ? {
                                  WebkitTextStroke: (theme) =>
                                    `2px ${theme.palette.primary.main}`,
                                  paintOrder: "stroke fill",
                                }
                              : {}),
                          }}
                        >
                          {w}
                        </Box>
                      </Box>
                    );
                  }
                )}
              </Box>
              <Typography
                variant="h6"
                fontWeight={600}
                color="primary.main"
                sx={{
                  mt: -0.6,
                  textAlign: { xs: "center", md: "left" },
                  fontSize: { xs: 13, sm: 14, md: 15 },
                }}
              >
                É super fácil e rápido!
              </Typography>
              <Box
                sx={{
                  display: "inline-flex",
                  alignSelf: { xs: "center", md: "flex-start" },
                  alignItems: "center",
                  gap: { xs: 0.6, sm: 0.9 },
                  bgcolor: "#fff",
                  px: { xs: 1, sm: 1.5 },
                  py: { xs: 0.45, sm: 0.7 },
                  borderRadius: 999,
                  border: "1px solid rgba(251,191,36,0.35)",
                  boxShadow: "0 4px 0 0 rgba(0,0,0,0.12)",
                }}
              >
                {[...Array(5)].map((_, i) => (
                  <Box
                    key={i}
                    component="svg"
                    width={{ xs: 16, sm: 20 }}
                    height={{ xs: 16, sm: 20 }}
                    viewBox="0 0 20 20"
                    fill="#f59e0b"
                    sx={{ filter: "drop-shadow(0 0 4px rgba(245,158,11,0.6))" }}
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z" />
                  </Box>
                ))}
              </Box>
              <Typography
                variant="caption"
                sx={{
                  mt: 0.6,
                  textAlign: { xs: "center", md: "left" },
                  color: "grey.800",
                  fontWeight: "bold",
                  fontSize: 11,
                }}
              >
                Mais de 500 pessoas já participaram.
              </Typography>
            </Stack>
          </Grid>
          <Grid item xs={12} md={6}>
            <Stack spacing={{ xs: 0.75, sm: 1 }}>
              {steps.map((s, idx) => (
                <AnimatedContent
                  key={s.titulo}
                  distance={60}
                  delay={idx * 0.05}
                >
                  <Paper
                    onPointerMove={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      const r = el.getBoundingClientRect();
                      el.style.setProperty(
                        "--spotlight-x",
                        e.clientX - r.left + "px"
                      );
                      el.style.setProperty(
                        "--spotlight-y",
                        e.clientY - r.top + "px"
                      );
                    }}
                    elevation={4}
                    sx={{
                      position: "relative",
                      px: { xs: 1, sm: 1.5, md: 2 },
                      py: { xs: 0.9, sm: 1.2, md: 1.6 },
                      display: "flex",
                      flexDirection: "column",
                      gap: { xs: 0.4, sm: 0.6 },
                      border: (theme) =>
                        `1px solid ${theme.palette.primary.main}44`,
                      borderRadius: { xs: "12px", sm: "16px", md: "18px" },
                      background:
                        "radial-gradient(circle at var(--spotlight-x,50%) var(--spotlight-y,50%), rgba(255,255,255,0.75), rgba(255,255,255,0.65) 40%, rgba(255,255,255,0.5) 60%)",
                      backdropFilter: "blur(8px)",
                      boxShadow: "0 3px 12px -4px rgba(0,0,0,0.14)",
                      transition: "transform .35s, box-shadow .35s",
                      "&:hover": {
                        transform: "translateY(-3px) scale(1.01)",
                        boxShadow: "0 12px 30px -8px rgba(0,0,0,0.26)",
                      },
                      "&:before": {
                        content: '""',
                        position: "absolute",
                        inset: 0,
                        borderRadius: { xs: "12px", sm: "16px", md: "18px" },
                        padding: "1px",
                        background:
                          "linear-gradient(135deg,rgba(255,255,255,0.9),rgba(255,255,255,0))",
                        WebkitMask:
                          "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                        WebkitMaskComposite: "xor",
                        pointerEvents: "none",
                      },
                    }}
                  >
                    <Typography
                      variant="caption"
                      fontWeight={700}
                      sx={{
                        letterSpacing: ".12em",
                        textTransform: "uppercase",
                        color: "primary.main",
                        fontSize: 10,
                      }}
                    >
                      {s.titulo}
                    </Typography>
                    <Typography
                      variant="subtitle2"
                      fontWeight={700}
                      sx={{ color: "text.primary", fontSize: 14 }}
                    >
                      {s.subtitulo}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        lineHeight: 1.45,
                        color: "grey.800",
                        fontSize: { xs: 11, sm: 12 },
                      }}
                    >
                      {s.texto}
                    </Typography>
                  </Paper>
                </AnimatedContent>
              ))}
              <Typography
                variant="caption"
                fontWeight={600}
                color="text.primary"
                sx={{ mt: 0.4 }}
              >
                Para mais informações, consulte nosso FAQ.
              </Typography>
              <Box>
                <Button
                  href="#indicar"
                  variant="contained"
                  size="large"
                  sx={{
                    fontWeight: 700,
                    borderRadius: 999,
                    background: (theme) =>
                      `linear-gradient(135deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
                    px: { xs: 1.6, sm: 2.2 },
                    py: { xs: 0.7, sm: 0.9 },
                    mt: 0.4,
                    fontSize: { xs: 12, sm: 13 },
                    width: { xs: "100%", sm: "auto" },
                  }}
                >
                  Partiu Ganhar, Quero Indicar Já!
                </Button>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Container>
      {/* Decorativo inferior */}
      <Box
        sx={{
          pointerEvents: "none",
          position: "absolute",
          bottom: -10,
          left: "50%",
          transform: "translateX(-50%)",
          width: 12,
          height: 12,
          bgcolor: (theme) => theme.palette.primary.main,
          opacity: 0.35,
          filter: "blur(8px)",
          borderRadius: "50%",
        }}
      />
    </Box>
  );
};

export default HowItWorksMUI;
