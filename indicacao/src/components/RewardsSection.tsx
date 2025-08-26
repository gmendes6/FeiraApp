import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  Button,
  Stack,
} from "@mui/material";
import { AnimatedContent } from "@/components/reactbits/AnimatedContent";

export interface RewardsSectionMUIProps {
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
}

const defaults = {
  valorReuniao: "R$ 500",
  valorFechamento: "R$ 500",
  tituloReuniao: "Se a sua indicação virar uma reunião, você ganha",
  tituloFechamento: "Se a sua indicação fechar conosco, você ganha mais",
  tituloDesconto: "Primeira conta de luz gratuita",
  subtituloDesconto: "no fechamento de um kit com a Multiluz!",
  ctaLabel: "Tô na Jogada, Quero Minhas Recompensas!",
  ctaHref: "#indicar",
  seloEsquerdaUrl:
    "https://pages.greatpages.com.br/indiqueeganhe.buzzmonitor.com.br/1752182029/imagens/desktop/285290_1_43302.svg",
  seloDireitaUrl:
    "https://pages.greatpages.com.br/indiqueeganhe.buzzmonitor.com.br/1752182029/imagens/desktop/285290_1_43302.svg",
  imagemDireitaUrl:
    "https://pages.greatpages.com.br/indiqueeganhe.buzzmonitor.com.br/1752182029/imagens/desktop/285290_1_169172364098772863.svg",
};

const RewardsSectionMUI: React.FC<RewardsSectionMUIProps> = (props) => {
  const p = {
    ...defaults,
    ...props,
    ctaLabel: props.ctaLabel?.trim() ? props.ctaLabel : defaults.ctaLabel,
  };
  return (
    <Box
      id="rewards"
      component="section"
      sx={{
        position: "relative",
        scrollMarginTop: 112,
        background: "linear-gradient(135deg,#ffffff,#f5f9ff)",
        overflow: "hidden",
      }}
    >
      <Box sx={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <Box
          sx={{
            position: "absolute",
            top: "25%",
            left: "25%",
            width: 256,
            height: 256,
            bgcolor: "primary.main",
            opacity: 0.08,
            borderRadius: "50%",
            filter: "blur(60px)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "20%",
            right: "20%",
            width: 256,
            height: 256,
            bgcolor: "info.light",
            opacity: 0.08,
            borderRadius: "50%",
            filter: "blur(60px)",
          }}
        />
      </Box>
      {p.faixaTopoUrl && (
        <Box
          component="img"
          src={p.faixaTopoUrl}
          alt=""
          aria-hidden
          loading="lazy"
          sx={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translate(-50%, -35%)",
            width: { xs: "140%", md: "110%" },
            maxWidth: 1600,
            opacity: 0.9,
            pointerEvents: "none",
          }}
        />
      )}
      {p.imagemDireitaUrl && (
        <Box
          component="img"
          src={p.imagemDireitaUrl}
          alt=""
          aria-hidden
          loading="lazy"
          sx={{
            position: "absolute",
            bottom: -20,
            right: { xs: -80, md: -40 },
            width: { xs: 340, sm: 420, md: 520 },
            opacity: 0.35,
            pointerEvents: "none",
            filter: "drop-shadow(0 8px 18px rgba(0,0,0,0.25))",
          }}
        />
      )}
      <Container maxWidth="lg" sx={{ py: { xs: 8, sm: 12, md: 14 } }}>
        <Box textAlign="center" mb={{ xs: 8, sm: 10 }}>
          <Box
            sx={{
              fontWeight: 900,
              fontSize: { xs: 20, sm: 32, md: 42, lg: 50 },
              lineHeight: { xs: 1.1, md: 1.07 },
              position: "relative",
              display: "inline-block",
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
              Descubra os prêmios incríveis <br /> esperando por você!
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
              Descubra os prêmios incríveis <br /> esperando por você!
            </Box>
          </Box>
        </Box>

        <Box textAlign="center" mb={{ xs: 6, sm: 8 }}>
          <Box
            display="inline-flex"
            alignItems="center"
            gap={{ xs: 1, sm: 1.2 }}
            sx={{
              position: "relative",
              bgcolor: "primary.main",
              color: "#fff",
              px: { xs: 2.5, sm: 3 },
              py: { xs: 1, sm: 1.1 },
              borderRadius: 999,
              fontSize: { xs: 13, sm: 14 },
              fontWeight: 600,
              mb: { xs: 2.5, sm: 3 },
            }}
          >
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                bgcolor: "#fff",
                animation: "pulse 1.6s ease-in-out infinite",
                "@keyframes pulse": {
                  "0%,100%": { transform: "scale(.6)", opacity: 0.6 },
                  "50%": { transform: "scale(1)", opacity: 1 },
                },
              }}
            />
            Suas Recompensas
          </Box>
          <Typography
            variant="h3"
            fontWeight={700}
            sx={{ fontSize: { xs: 24, sm: 32, md: 40, lg: 46 }, mb: 1 }}
          >
            Ganhe por cada{" "}
            <Box
              component="span"
              sx={{
                background: "linear-gradient(90deg,#1d3b9e,#4a70d2)",
                color: "transparent",
                WebkitBackgroundClip: "text",
              }}
            >
              indicação
            </Box>
          </Typography>
          <Typography
            sx={{ 
              color: "text.secondary", 
              maxWidth: 640, 
              mx: "auto",
              fontSize: { xs: 14, sm: 16 },
              px: { xs: 2, sm: 0 }
            }}
          >
            Quanto mais você indica, mais você ganha. É simples assim!
          </Typography>
        </Box>

        <Grid
          container
          spacing={{ xs: 4, sm: 5, md: 6 }}
          mb={{ xs: 8, sm: 10 }}
          alignItems="stretch"
          sx={{ position: "relative" }}
        >
          {[
            {
              selo: p.seloEsquerdaUrl,
              baseGrad: "linear-gradient(135deg,#ffffff,#e6fffa)",
              titulo: p.tituloReuniao,
              valor: p.valorReuniao,
              grad: "linear-gradient(to right,#0d9488,#14b8a6)",
              desc: "Pelo agendamento e realização da primeira reunião qualificada.",
              color: "#0f766e",
              spotlight: "rgba(13,148,136,0.25)",
            },
            {
              selo: p.seloDireitaUrl,
              baseGrad: "linear-gradient(135deg,#ffffff,#eff6ff)",
              titulo: p.tituloFechamento,
              valor: p.valorFechamento,
              grad: "linear-gradient(to right,#1d4ed8,#3b82f6)",
              desc: "Assim que o primeiro pagamento do novo contrato é confirmado.",
              color: "primary.main",
              spotlight: "rgba(59,130,246,0.30)",
            },
          ].map((card, idx) => (
            <Grid key={idx} item xs={12} md={6}>
              <AnimatedContent distance={80} delay={idx * 0.1}>
                <Box sx={{ position: "relative", height: "100%" }}>
                  {card.selo && (
                    <Box
                      component="img"
                      src={card.selo}
                      alt="Selo"
                      loading="lazy"
                      sx={{
                        position: "absolute",
                        top: -32,
                        [idx === 0 ? "left" : "right"]: -32,
                        width: { xs: 56, sm: 64 },
                        height: { xs: 56, sm: 64 },
                        objectFit: "contain",
                        opacity: 0.9,
                        transition: "transform .35s",
                        zIndex: 2,
                        "&:hover": { transform: "scale(1.08)" },
                      }}
                    />
                  )}
                  <Paper
                    elevation={6}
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
                    onPointerLeave={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.removeProperty("--spotlight-x");
                      el.style.removeProperty("--spotlight-y");
                    }}
                    sx={{
                      position: "relative",
                      p: { xs: 4, sm: 5 },
                      height: "100%",
                      borderRadius: "32px",
                      border: "1px solid rgba(255,255,255,0.15)",
                      background: card.baseGrad,
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      gap: 3,
                      transition: "transform .55s, box-shadow .55s",
                      boxShadow: "0 10px 26px -8px rgba(0,0,0,0.15)",
                      "&:hover": {
                        transform: "translateY(-4px) scale(1.04)",
                        boxShadow: "0 22px 46px -12px rgba(0,0,0,0.28)",
                      },
                      "&:before": {
                        content: '""',
                        position: "absolute",
                        inset: 0,
                        background:
                          "radial-gradient(circle at var(--spotlight-x,50%) var(--spotlight-y,50%), " +
                          card.spotlight +
                          ", transparent 65%)",
                        opacity: 0.0,
                        transition: "opacity .5s",
                        pointerEvents: "none",
                      },
                      "&:hover:before": { opacity: 1 },
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        zIndex: 1,
                        display: "flex",
                        flexDirection: "column",
                        gap: 3,
                      }}
                    >
                      <Typography
                        variant="h6"
                        fontWeight={700}
                        sx={{ color: card.color, lineHeight: 1.25 }}
                      >
                        {card.titulo}
                      </Typography>
                      <Typography
                        variant="h3"
                        fontWeight={900}
                        sx={{
                          fontSize: { xs: 40, sm: 54 },
                          background: card.grad,
                          WebkitBackgroundClip: "text",
                          color: "transparent",
                          letterSpacing: "-.5px",
                        }}
                      >
                        {card.valor}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color:
                            idx === 0
                              ? "rgba(15,118,110,0.75)"
                              : "rgba(29,78,216,0.75)",
                          fontWeight: 500,
                        }}
                      >
                        {card.desc}
                      </Typography>
                    </Box>
                    {/* Imagem decorativa interna opcional (apenas no segundo card para exemplo) */}
                    {idx === 1 && p.imagemDireitaUrl && (
                      <Box
                        component="img"
                        src={p.imagemDireitaUrl}
                        alt=""
                        aria-hidden
                        loading="lazy"
                        sx={{
                          position: "absolute",
                          bottom: -10,
                          right: -10,
                          width: { xs: 140, sm: 160 },
                          opacity: 0.18,
                          pointerEvents: "none",
                        }}
                      />
                    )}
                  </Paper>
                </Box>
              </AnimatedContent>
            </Grid>
          ))}
        </Grid>

        <Paper
          elevation={12}
          sx={{
            mb: { xs: 8, sm: 10 },
            p: { xs: 4, sm: 5, md: 7 },
            background: "linear-gradient(90deg,#fffbeb,#fff7ed)",
            border: "2px solid #fcd34d",
            borderRadius: { xs: "20px", sm: "24px", md: "28px" },
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 16px 40px -10px rgba(0,0,0,0.15)",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg,rgba(251,191,36,0.08),rgba(253,186,116,0.08))",
              pointerEvents: "none",
            }}
          />
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={6}
            alignItems="center"
            sx={{ position: "relative" }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  background: "linear-gradient(135deg,#fbbf24,#fb923c)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  fontSize: 26,
                  color: "#fff",
                  boxShadow: "0 6px 14px -2px rgba(0,0,0,0.25)",
                }}
              >
                %
              </Box>
              <Box>
                <Typography
                  variant="overline"
                  fontWeight={700}
                  sx={{ color: "#b45309", letterSpacing: ".1em" }}
                >
                  Benefício Exclusivo
                </Typography>
                <Typography
                  variant="h5"
                  fontWeight={800}
                  sx={{ color: "#92400e", lineHeight: 1.1 }}
                >
                  {p.tituloDesconto}
                </Typography>
              </Box>
            </Box>
            <Box flex={1}>
              <Typography
                variant="h6"
                fontWeight={600}
                sx={{ color: "#b45309", mb: 0.5 }}
              >
                {p.subtituloDesconto}
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: "rgba(146,64,14,0.75)", fontWeight: 500 }}
              >
                Válido nas duas primeiras mensalidades do plano contratado.
              </Typography>
            </Box>
          </Stack>
        </Paper>

        <Box textAlign="center">
          <Button
            href={p.ctaHref}
            variant="contained"
            size="large"
            sx={{
              position: "relative",
              fontWeight: 800,
              fontSize: { xs: 14, sm: 16 },
              borderRadius: 999,
              px: { xs: 6, sm: 8 },
              py: { xs: 1.8, sm: 2 },
              border: (theme) => `2px solid ${theme.palette.primary.main}`,
              background: (theme) =>
                `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
              boxShadow: "0 12px 28px -8px rgba(29,59,158,0.4)",
              letterSpacing: ".3px",
              transition: "transform .35s, box-shadow .35s",
              "&:hover": {
                transform: "scale(1.045)",
                boxShadow: "0 18px 40px -10px rgba(29,59,158,0.55)",
              },
            }}
          >
            {p.ctaLabel}
            <Box
              component="svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              sx={{
                ml: 1,
                width: 20,
                height: 20,
                transition: "transform .3s",
                ".MuiButton-root:hover &": { transform: "translateX(4px)" },
              }}
            >
              <path d="M13 7l5 5-5 5M18 12H6" />
            </Box>
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default RewardsSectionMUI;
