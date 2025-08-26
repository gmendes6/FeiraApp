import React from "react";
import { DecorativeStarIcon } from "@/components/ui/decorative-elements";
import { Box, Container, Grid, Typography, Paper } from "@mui/material";
import arrowIcon from "@/assets/arrowIcon.png";

export interface ReferralFormSectionMUIProps {
  bgImage?: string;
  overlayColor?: string;
  overlayOpacity?: number;
  title?: string;
  steps?: string[];
  formSrc?: string;
}

const ReferralFormSectionMUI: React.FC<ReferralFormSectionMUIProps> = ({
  bgImage = "https://pages.greatpages.com.br/indiqueeganhe.buzzmonitor.com.br/1752182029/imagens/desktop/285290_1_93023.png",
  overlayColor = "#1d3b9e",
  overlayOpacity = 0.55,
  title = "Quanto mais indicações maiores suas chances de recompensas",
  steps = [
    "Preencha seus dados e os do contato que você quer indicar.",
    "Nossa equipe avalia e agenda a conversa com o indicado.",
    "Reunião realizada? Você já está no caminho das recompensas!",
  ],
  formSrc = "https://form.jotform.com/242464989976077?parentURL=https%3A%2F%2Findiqueeganhe.buzzmonitor.com.br%2F&jsForm=true",
}) => {
  return (
    <Box
      id="indicar"
      component="section"
      sx={{
        position: "relative",
        scrollMarginTop: 112,
        backgroundColor: overlayColor,
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Box sx={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(30,52,101,.92), rgba(29,59,158,.88), rgba(74,112,210,.85))",
            mixBlendMode: "multiply",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 25% 35%, rgba(74,112,210,.35), transparent 60%)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundColor: overlayColor,
            opacity: overlayOpacity,
          }}
        />
      </Box>
      <Container
        maxWidth="lg"
        sx={{ position: "relative", py: { xs: 8, sm: 12, md: 16 } }}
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
          <DecorativeStarIcon className="hidden md:block h-14 w-14" />
        </Box>
        <Grid container spacing={{ xs: 4, sm: 6, md: 8 }}>
          <Grid item xs={12} md={6} order={{ xs: 2, md: 1 }}>
            <Typography
              variant="h3"
              fontWeight={700}
              color="#fff"
              sx={{
                fontSize: { xs: 24, sm: 32, md: 36 },
                lineHeight: { xs: 1.3, md: 1.25 },
                maxWidth: 560,
                mb: { xs: 3, md: 4 },
                textShadow: "0 2px 8px rgba(0,0,0,0.25)",
                textAlign: { xs: "center", md: "left" },
              }}
            >
              {title}
            </Typography>
            <Box
              component="ol"
              sx={{
                mt: 8,
                position: "relative",
                pl: 0,
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                rowGap: 5,
                "&:before": {
                  content: '""',
                  position: "absolute",
                  left: "12px",
                  top: 0,
                  bottom: 0,
                  width: "1px",
                  bgcolor: "rgba(255,255,255,0.15)",
                },
              }}
            >
              {steps.map((step, i) => (
                <Box
                  key={i}
                  component="li"
                  sx={{
                    position: "relative",
                    pl: { xs: "48px", sm: "48px" },
                    "&:hover .step-dot": {
                      background: "rgba(255,255,255,0.15)",
                    },
                  }}
                >
                  <Box
                    className="step-dot"
                    sx={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      width: "32px",
                      height: "32px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "50%",
                      fontWeight: 600,
                      fontSize: { xs: 12, sm: 14 },
                      background: "rgba(255,255,255,0.10)",
                      border: "2px solid rgba(255,255,255,0.25)",
                      color: "#fff",
                      backdropFilter: "blur(6px)",
                      boxShadow: "0 1px 2px rgba(0,0,0,0.35)",
                      transition: "background .3s",
                    }}
                  >
                    {i + 1}
                  </Box>
                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.90)",
                      fontSize: { xs: 16, md: 18, lg: 20 },
                      lineHeight: 1.625,
                      textAlign: "left",
                    }}
                  >
                    {step}
                  </Typography>
                </Box>
              ))}
            </Box>
            <Box
              mt={{ xs: 3, md: 4 }}
              textAlign="center"
              sx={{ maxWidth: 640 }}
            >
              <Box
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: 24, sm: 36, md: 48, lg: 56 },
                  position: "relative",
                  display: "inline-block",
                  lineHeight: 1.07,
                }}
              >
                <Box
                  aria-hidden
                  sx={{
                    position: "absolute",
                    inset: 0,
                    transform: "translate(6px,6px)",
                    fontWeight: 900,
                    color: "white",
                    opacity: 0.95,
                  }}
                >
                  Chegou a hora de você indicar!
                </Box>
                <Box
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    color: "primary.main",
                    WebkitTextStroke: "4px white",
                    paintOrder: "stroke fill",
                  }}
                >
                  Chegou a hora de você indicar!
                </Box>
              </Box>
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: { xs: 0.5, sm: 1 },
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: { xs: 240, sm: 280, md: 320 },
                  height: { xs: 96, sm: 112, md: 128 },
                  transform: "rotate(-6deg)",
                  userSelect: "none",
                }}
              >
                <Box
                  component="img"
                  src={arrowIcon}
                  alt=""
                  draggable={false}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.4))",
                  }}
                />
              </Box>
            </Box>
          </Grid>
          <Grid item xs={12} md={6} order={{ xs: 1, md: 2 }}>
            <Box sx={{ position: "relative", px: { xs: 2, sm: 0 } }}>
              <Box
                sx={{
                  position: "absolute",
                  inset: { xs: -8, sm: -12, md: -16 },
                  borderRadius: { xs: "24px", sm: "28px", md: "32px" },
                  background:
                    "linear-gradient(135deg,rgba(255,255,255,0.15),rgba(255,255,255,0.06),transparent)",
                  filter: "blur(48px)",
                  opacity: 0.75,
                }}
              />
              <Paper
                elevation={10}
                sx={{
                  p: { xs: 1.5, sm: 2 },
                  borderRadius: { xs: "20px", sm: "24px", md: "28px" },
                  backdropFilter: "blur(28px)",
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  boxShadow: "0 12px 34px -8px rgba(0,0,0,0.35)",
                }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: { xs: 1.5, sm: 2 },
                    borderRadius: { xs: "16px", sm: "18px", md: "20px" },
                    background: "#fff",
                    boxShadow: "inset 0 2px 6px rgba(0,0,0,0.06)",
                  }}
                >
                  <Box
                    component="iframe"
                    title="BR | Comercial | Indique e Ganhe"
                    src={formSrc}
                    sx={{
                      width: "100%",
                      height: { xs: 480, sm: 520, md: 560 },
                      border: 0,
                      borderRadius: { xs: 1, sm: 2 },
                      overflow: "hidden",
                    }}
                    allow="geolocation; microphone; camera; fullscreen"
                    scrolling="no"
                  />
                </Paper>
                <Typography
                  variant="caption"
                  display="block"
                  textAlign="center"
                  mt={{ xs: 1.5, sm: 2 }}
                  sx={{
                    color: "rgba(255,255,255,0.7)",
                    fontWeight: 500,
                    fontSize: { xs: 11, sm: 12 },
                  }}
                >
                  Seus dados são tratados conforme nossa Política de
                  Privacidade.
                </Typography>
              </Paper>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ReferralFormSectionMUI;
