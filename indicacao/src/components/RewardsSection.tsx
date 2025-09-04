import React from "react";
import { createPortal } from "react-dom";
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  Button,
  Stack,
} from "@mui/material";
import { DecorativeStarIcon } from "@/components/ui/decorative-elements";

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
  tituloDesconto: "Condições de pagamento exclusivas para usinas solares.",
  subtituloDesconto: "",
  ctaLabel: "Tô na Jogada, Quero Minhas Recompensas!",
  ctaHref: "#indicar",
  imagemDireitaUrl:
    "https://pages.greatpages.com.br/indiqueeganhe.buzzmonitor.com.br/1752182029/imagens/desktop/285290_1_169172364098772863.svg",
};

const RewardsSectionMUI: React.FC<RewardsSectionMUIProps> = (props) => {
  const p = {
    ...defaults,
    ...props,
    ctaLabel: props.ctaLabel?.trim() ? props.ctaLabel : defaults.ctaLabel,
  };

  const sectionRef = React.useRef<HTMLDivElement | null>(null);
  const [portalEl, setPortalEl] = React.useState<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const el = document.createElement("div");
    el.setAttribute("data-rewards-star-portal", "");
    el.style.position = "absolute";
    el.style.zIndex = "99999";
    el.style.pointerEvents = "none";
    el.style.transform = "translateX(-50%)";
    document.body.appendChild(el);
    setPortalEl(el);

    const updatePosition = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      el.style.left = `${rect.left + window.scrollX + rect.width / 2}px`;
      el.style.top = `${rect.top + window.scrollY - 30}px`;
      el.style.width = `0px`;
      el.style.height = `0px`;
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);

    return () => {
      window.removeEventListener("scroll", updatePosition as EventListener);
      window.removeEventListener("resize", updatePosition as EventListener);
      el.remove();
    };
  }, []);

  const tiers = [
    { faixa: "Até 500 kWh", valor: "R$ 150,00" },
    { faixa: "Até 1000 kWh", valor: "R$ 200,00" },
    { faixa: "Até 2000 kWh", valor: "R$ 250,00" },
    { faixa: "Até 3000 kWh", valor: "R$ 350,00" },
    { faixa: "Acima de 4000 kWh", valor: "R$ 400,00" },
  ];
  return (
    <Box
      id="rewards"
      component="section"
      ref={sectionRef}
      sx={{
        position: "relative",
        scrollMarginTop: 112,
        background: "linear-gradient(135deg,#ffffff,#f5f9ff)",
        overflow: "hidden",
        /* Alinhar altura com HeroSection */
        minHeight: { xs: "100vh", sm: 400, md: 500 },
        display: "flex",
        alignItems: "center",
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
      <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 3, md: 4 } }}>
        <Box textAlign="center" mb={{ xs: 5, sm: 7 }}>
          <Box
            sx={{
              fontWeight: 900,
              fontSize: { xs: 16, sm: 22, md: 28, lg: 32 },
              lineHeight: { xs: 1.05, md: 1.06 },
              position: "relative",
              display: "inline-block",
            }}
          >
            <Box
              aria-hidden
              sx={{
                position: "absolute",
                inset: 0,
                transform: "translate(4px,4px)",
                fontWeight: 900,
                color: "primary.main",
                opacity: 0.95,
              }}
            >
              Descubra como faturar <br /> com suas indicações!
            </Box>
            <Box
              sx={{
                position: "relative",
                zIndex: 1,
                color: "#fff",
                WebkitTextStroke: (theme) =>
                  `2px ${theme.palette.primary.main}`,
                paintOrder: "stroke fill",
              }}
            >
              Descubra como faturar <br /> com suas indicações!
            </Box>
          </Box>
        </Box>

        <Box textAlign="center" mb={{ xs: 4, sm: 5 }}>
          <Box
            display="inline-flex"
            alignItems="center"
            gap={{ xs: 1, sm: 1 }}
            sx={{
              position: "relative",
              bgcolor: "primary.main",
              color: "#fff",
              px: { xs: 1.5, sm: 2 },
              py: { xs: 0.45, sm: 0.6 },
              borderRadius: 999,
              fontSize: { xs: 11, sm: 12 },
              fontWeight: 600,
              mb: { xs: 1.5, sm: 2 },
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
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

          {/* descrição opcional removida para reduzir espaço */}
        </Box>

        <Grid
          container
          spacing={{ xs: 1, sm: 1.5 }}
          mb={{ xs: 2.5, sm: 4 }}
          alignItems="stretch"
        >
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: { xs: "center", md: "flex-start" },
              }}
            >
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: 18, sm: 20, md: 24 },
                  lineHeight: 1.05,
                  color: "#0f172a",
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                Quanto você ganha por indicação
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={7}>
            <Stack spacing={{ xs: 1, sm: 1.25 }}>
              {tiers.map((t) => (
                <Paper
                  key={t.faixa}
                  elevation={6}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    p: { xs: 0.6, sm: 0.8 },
                    borderRadius: 20,
                    background: "#fff",
                    boxShadow: "0 8px 22px -10px rgba(0,0,0,0.12)",
                  }}
                >
                  <Box
                    sx={{
                      width: 26,
                      height: 26,
                      borderRadius: "50%",
                      background: (theme) =>
                        `linear-gradient(135deg, ${theme.palette.primary.light}, ${theme.palette.primary.main})`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontWeight: 900,
                    }}
                    aria-hidden
                  >
                    ★
                  </Box>
                  <Typography
                    sx={{
                      flex: 1,
                      fontWeight: 700,
                      color: "#0f172a",
                      fontSize: { xs: 13, sm: 14 },
                    }}
                  >
                    {t.faixa}
                  </Typography>
                  <Typography
                    sx={{
                      fontWeight: 900,
                      color: "primary.main",
                      fontSize: { xs: 13, sm: 14 },
                    }}
                  >
                    {t.valor}
                  </Typography>
                </Paper>
              ))}
            </Stack>
          </Grid>
        </Grid>

        <Paper
          elevation={10}
          onPointerMove={(e) => {
            const el = e.currentTarget as HTMLElement;
            const r = el.getBoundingClientRect();
            el.style.setProperty("--spotlight-x", e.clientX - r.left + "px");
            el.style.setProperty("--spotlight-y", e.clientY - r.top + "px");
          }}
          onPointerLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.removeProperty("--spotlight-x");
            el.style.removeProperty("--spotlight-y");
          }}
          sx={{
            mb: { xs: 4, sm: 5 },
            p: { xs: 2, sm: 2.5, md: 3 },
            background: "linear-gradient(90deg,#fffbeb,#fff7ed)",
            border: "2px solid #fcd34d",
            borderRadius: { xs: "18px", sm: "20px", md: "22px" },
            minHeight: { xs: 120, sm: 140, md: 150 },
            display: "block",
            position: "relative",
            overflow: "visible",
            pr: { xs: 2, sm: 3, md: 8 },
            boxShadow: "0 16px 40px -10px rgba(0,0,0,0.15)",
            willChange: "transform, box-shadow",
            transition: "transform .45s, box-shadow .45s",
            "&:hover": {
              transform: "translateY(-4px)",
              boxShadow: "0 22px 46px -12px rgba(0,0,0,0.28)",
            },
            "&:before": {
              content: '""',
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at var(--spotlight-x,50%) var(--spotlight-y,50%), rgba(251,191,36,0.28), rgba(253,186,116,0.0) 60%)",
              opacity: 0,
              transition: "opacity .4s",
              pointerEvents: "none",
            },
            "&:hover:before": { opacity: 1 },
          }}
        >
          <Grid container alignItems="center" spacing={{ xs: 1.5, md: 3 }}>
            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    background: "linear-gradient(135deg,#fbbf24,#fb923c)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 900,
                    fontSize: 18,
                    color: "#fff",
                    boxShadow: "0 6px 14px -6px rgba(0,0,0,0.2)",
                    flexShrink: 0,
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
                    E para a pessoa indicada que fechar:
                  </Typography>
                  <Typography
                    variant="h4"
                    fontWeight={800}
                    sx={{
                      color: "#92400e",
                      lineHeight: 1.05,
                      fontSize: { xs: 16, sm: 18, md: 20 },
                    }}
                  >
                    {p.tituloDesconto}
                  </Typography>
                  {p.subtituloDesconto && (
                    <Typography
                      variant="subtitle2"
                      sx={{ color: "#b45309", mt: 0.5 }}
                    >
                      {p.subtituloDesconto}
                    </Typography>
                  )}
                </Box>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}></Grid>
          </Grid>
          {p.imagemDireitaUrl && (
            <Box
              sx={{
                position: "absolute",
                right: { xs: -12, sm: -18, md: -30 },
                bottom: { xs: -8, sm: -10, md: -12 },
                width: { xs: 160, sm: 220, md: 300 },
                pointerEvents: "none",
                filter: "drop-shadow(0 12px 28px rgba(0,0,0,0.25))",
                display: { xs: "none", sm: "none", md: "block" },
              }}
            >
              <Box
                component="img"
                src={p.imagemDireitaUrl}
                alt=""
                loading="lazy"
                sx={{ width: "100%", height: "auto", objectFit: "contain" }}
              />
            </Box>
          )}
        </Paper>

        <Box textAlign="center">
          <Button
            href={p.ctaHref}
            variant="contained"
            size="large"
            sx={{
              position: "relative",
              fontWeight: 800,
              fontSize: { xs: 12, sm: 14 },
              borderRadius: 999,
              px: { xs: 4, sm: 5 },
              py: { xs: 0.9, sm: 1.2 },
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
      {portalEl &&
        createPortal(
          <DecorativeStarIcon className="hidden md:block h-10 w-10" />,
          portalEl
        )}
    </Box>
  );
};

export default RewardsSectionMUI;
