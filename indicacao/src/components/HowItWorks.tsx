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
        scrollMarginTop: 112,
        minHeight: { xs: "100vh", sm: 400, md: 500 },
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{ py: { xs: 4, sm: 6, lg: 8 }, px: { xs: 2, sm: 3, md: 4 } }}
      >
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          <Grid item xs={12} md={6}>
            <Stack spacing={{ xs: 2.5, sm: 3 }}>
              <Box
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: 22, sm: 32, md: 42, lg: 52 },
                  lineHeight: { xs: 1.1, md: 1.07 },
                  textTransform: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: { xs: 0.2, sm: 0.5 },
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                {["Entenda", "como", "funciona", "o nosso", "programa"].map((w) => {
                  const outlined = ["entenda", "funciona"].includes(w.toLowerCase());
                  return (
                    <Box key={w} sx={{ position: "relative", display: "block" }}>
                      {outlined && (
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
                                WebkitTextStroke: (theme) => `3px ${theme.palette.primary.main}`,
                                paintOrder: "stroke fill",
                              }
                            : {}),
                        }}
                      >
                        {w}
                      </Box>
                    </Box>
                  );
                })}
              </Box>
              <Typography
                variant="h6"
                fontWeight={600}
                color="primary.main"
                sx={{ 
                  mt: -1,
                  textAlign: { xs: "center", md: "left" },
                  fontSize: { xs: 16, sm: 18, md: 20 }
                }}
              >
                É super fácil e rápido!
              </Typography>
              <Box
                sx={{
                  display: "inline-flex",
                  alignSelf: { xs: "center", md: "flex-start" },
                  alignItems: "center",
                  gap: { xs: 0.8, sm: 1.2 },
                  bgcolor: "#fff",
                  px: { xs: 2, sm: 2.5 },
                  py: { xs: 0.8, sm: 1 },
                  borderRadius: 999,
                  border: "1px solid rgba(251,191,36,0.4)",
                  boxShadow: "0 5px 0 0 rgba(0,0,0,0.15)",
                }}
              >
                {[...Array(5)].map((_, i) => (
                  <Box
                    key={i}
                    component="svg"
                    width={{ xs: 20, sm: 26 }}
                    height={{ xs: 20, sm: 26 }}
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
                sx={{ mt: 1, textAlign: { xs: "center", md: "left" }, color: "grey.800", fontWeight: "bold" }}
              >
                Mais de 500 pessoas já participaram.
              </Typography>
            </Stack>
          </Grid>
          <Grid item xs={12} md={6}>
            <Stack spacing={{ xs: 2, sm: 2.5 }}>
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
                      px: { xs: 2, sm: 3, md: 4 },
                      py: { xs: 2, sm: 2.5, md: 3.5 },
                      display: "flex",
                      flexDirection: "column",
                      gap: { xs: 0.8, sm: 1 },
                      border: (theme) =>
                        `1px solid ${theme.palette.primary.main}55`,
                      borderRadius: { xs: "16px", sm: "20px", md: "24px" },
                      background:
                        "radial-gradient(circle at var(--spotlight-x,50%) var(--spotlight-y,50%), rgba(255,255,255,0.7), rgba(255,255,255,0.6) 40%, rgba(255,255,255,0.45) 60%)",
                      backdropFilter: "blur(10px)",
                      boxShadow: "0 4px 18px -4px rgba(0,0,0,0.18)",
                      transition: "transform .5s, box-shadow .5s",
                      "&:hover": {
                        transform: "translateY(-4px) scale(1.02)",
                        boxShadow: "0 16px 42px -8px rgba(0,0,0,0.32)",
                      },
                      "&:before": {
                        content: '""',
                        position: "absolute",
                        inset: 0,
                        borderRadius: { xs: "16px", sm: "20px", md: "24px" },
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
                      }}
                    >
                      {s.titulo}
                    </Typography>
                    <Typography
                      variant="subtitle2"
                      fontWeight={700}
                      sx={{ color: "text.primary" }}
                    >
                      {s.subtitulo}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ 
                        lineHeight: 1.55, 
                        color: "grey.800",
                        fontSize: { xs: 13, sm: 14 }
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
                sx={{ mt: 0.5 }}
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
                    px: { xs: 3, sm: 3.5 },
                    py: { xs: 1.2, sm: 1.5 },
                    mt: 0.5,
                    fontSize: { xs: 14, sm: 16 },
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
          bottom: -24,
          left: "50%",
          transform: "translateX(-50%)",
          width: 24,
          height: 24,
          bgcolor: (theme) => theme.palette.primary.main,
          opacity: 0.5,
          filter: "blur(18px)",
          borderRadius: "50%",
        }}
      />
    </Box>
  );
};

export default HowItWorksMUI;
