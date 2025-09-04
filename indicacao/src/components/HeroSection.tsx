import React, { useRef, useEffect, useState } from "react";
import { Box, Container, Stack, Typography, Button } from "@mui/material";
import {
  DecorativeStarIcon,
  DecorativeCoinIcon,
  DecorativeSparkle,
} from "@/components/ui/decorative-elements";
import VideoLorena from "@/assets/videoLorena.mp4";
import { theme } from "@/theme/theme";

const HeroSectionMUI: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string>("");

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas) return;

    const captureThumbnail = () => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      ctx.drawImage(video, 0, 0);

      const dataURL = canvas.toDataURL("image/jpeg", 0.8);
      setThumbnailUrl(dataURL);
    };

    const handleLoadedData = () => {
      // Define o tempo específico do vídeo para a thumbnail (em segundos)
      video.currentTime = 0.31; // Altere este valor para o segundo desejado
    };

    const handleSeeked = () => {
      captureThumbnail();
    };

    video.addEventListener("loadeddata", handleLoadedData);
    video.addEventListener("seeked", handleSeeked);

    return () => {
      video.removeEventListener("loadeddata", handleLoadedData);
      video.removeEventListener("seeked", handleSeeked);
    };
  }, []);

  return (
    <Box
      id="hero"
      component="section"
      sx={{
        position: "relative",
        minHeight: { xs: "100vh", sm: 400, md: 500 },
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        pt: { xs: 8, sm: 4, md: 0 },
        pb: { xs: 4, sm: 2, md: 0 },
        scrollMarginTop: 112,
        background:
          "linear-gradient(180deg,#1E3465 0%,#1d3b9e 55%,#4a70d2 100%)",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 1,
          py: { xs: 1, sm: 2.5, lg: 3.5 },
        }}
      >
        <Box
          display="flex"
          flexDirection={{ xs: "column", md: "row" }}
          justifyContent="center"
          alignItems="center"
          textAlign="center"
          gap={{ xs: 4, md: 6 }}
        >
          <Box
            flex={1}
            sx={{ px: { xs: 1, sm: 2, md: 4 }, order: { xs: 2, md: 1 } }}
          >
            <Stack
              spacing={{ xs: 2, sm: 2.5 }}
              textAlign="center"
              alignItems="center"
            >
              <Stack
                direction="row"
                alignItems="flex-end"
                spacing={{ xs: 1, sm: 2 }}
                sx={{
                  position: "relative",
                  flexWrap: { xs: "wrap", sm: "nowrap" },
                  justifyContent: "center",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    display: "inline-block",
                    fontWeight: 900,
                    fontSize: { xs: 20, sm: 32, md: 42, lg: 50 },
                    letterSpacing: ".5px",
                    fontStyle: "italic",
                  }}
                >
                  <Box
                    aria-hidden
                    sx={{
                      position: "absolute",
                      inset: 0,
                      transform: "translate(0.3vw,0.3vw)",
                      color: "white",
                      WebkitTextStroke: "2px rgba(255,255,255,0.85)",
                      opacity: 0.9,
                      fontWeight: 900,
                      fontStyle: "italic",
                      WebkitFontSmoothing: "antialiased",
                      MozOsxFontSmoothing: "grayscale",
                      textRendering: "optimizeLegibility",
                    }}
                  >
                    NOVO
                  </Box>
                  <Box
                    sx={{
                      position: "relative",
                      color: "primary.main",
                      WebkitTextStroke: "3px #fff",
                      paintOrder: "stroke fill",
                      WebkitFontSmoothing: "antialiased",
                      MozOsxFontSmoothing: "grayscale",
                      textRendering: "optimizeLegibility",
                    }}
                  >
                    NOVO
                  </Box>
                </Box>
                <Stack lineHeight={1} sx={{ pb: 0.3 }}>
                  <Typography
                    sx={{
                      fontWeight: 800,
                      color: "#fff",
                      fontSize: { xs: 10, sm: 14, md: 18, lg: 20 },
                      letterSpacing: ".5px",
                    }}
                  >
                    indique &
                  </Typography>
                  <Box
                    sx={{
                      position: "relative",
                      fontWeight: 900,
                      fontSize: { xs: 16, sm: 24, md: 30, lg: 36 },
                      lineHeight: 1,
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        position: "relative",
                        fontWeight: 900,
                        fontSize: "clamp(15px, 2.5vw, 31px)",
                        lineHeight: 1,
                        color: theme.colors.primary,
                        WebkitTextStroke: "2px #fff",
                        paintOrder: "stroke fill",
                        WebkitFontSmoothing: "antialiased",
                        MozOsxFontSmoothing: "grayscale",
                        textRendering: "optimizeLegibility",
                      }}
                    >
                      <Box
                        component="span"
                        aria-hidden
                        sx={{
                          position: "absolute",
                          inset: 0,
                          transform: "translate(0.3vw,0.3vw)",
                          WebkitTextStroke: "px rgba(255,255,255,0.85)",
                          color: theme.colors.background,
                          opacity: 0.9,
                          zIndex: -1,
                          userSelect: "none",
                          WebkitFontSmoothing: "antialiased",
                          MozOsxFontSmoothing: "grayscale",
                          textRendering: "optimizeLegibility",
                        }}
                      >
                        ganhe
                      </Box>
                      ganhe
                    </Box>
                  </Box>
                </Stack>
              </Stack>

              <Typography
                component="h1"
                sx={{
                  fontSize: { xs: 16, sm: 20, md: 24, lg: 28 },
                  fontWeight: 800,
                  lineHeight: 1.2,
                  color: "#fff",
                  letterSpacing: "-0.01em",
                  textAlign: "center",
                  maxWidth: { xs: "100%", sm: 480 },
                  mx: "auto",
                }}
              >
                <span style={{ display: "block" }}>
                  Ganhe até <strong>R$ 400,00</strong> por pessoa
                </span>
                <span style={{ display: "block" }}>
                  indicando para a Multiluz Solar
                </span>
              </Typography>

              <Typography
                sx={{
                  color: "rgba(255,255,255,0.9)",
                  maxWidth: { xs: "100%", sm: 420 },
                  fontSize: { xs: 13, sm: 14, md: 15 },
                  lineHeight: 1.5,
                  mx: "auto",
                  px: { xs: 1, sm: 0 },
                }}
              >
                Indique amigos, familiares ou empresas e receba de{" "}
                <strong>R$ 150</strong> a <strong>R$ 400</strong> de recompensa
                quando a contratação for concluída. E suas indicações? Elas
                recebem condições de pagamento exclusivas por terem vindo
                através de você!
              </Typography>

              <Button
                component="a"
                href="#how-it-works"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("como-funciona");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                  } else {
                    // fallback: change location hash so browser jumps if element renders later
                    window.location.hash = "como-funciona";
                  }
                }}
                size="large"
                variant="contained"
                sx={{
                  fontWeight: 700,
                  borderRadius: 999,
                  px: { xs: 3, sm: 4 },
                  py: { xs: 1.2, sm: 1.5 },
                  fontSize: { xs: 14, sm: 16 },
                  bgcolor: "#009485",
                  border: "3px solid #fff",
                  "&:hover": { bgcolor: "#007d73" },
                  minWidth: { xs: 200, sm: "auto" },
                }}
              >
                Conheça o Programa!
              </Button>
            </Stack>
          </Box>
          <Box flex={1} sx={{ order: { xs: 1, md: 2 } }}>
            <Box display="flex" justifyContent="center">
              <Box
                sx={{
                  maxWidth: { xs: 280, sm: 320, md: 360 },
                  width: "100%",
                  px: { xs: 2, sm: 0 },
                }}
              >
                <Box
                  sx={{
                    width: { xs: 160, sm: 200, md: 240 },
                    aspectRatio: "9 / 19.5",
                    borderRadius: "1.8rem",
                    bgcolor: "#000",
                    border: "4px solid #000",
                    overflow: "hidden",
                    filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.3))",
                    position: "relative",
                    mx: "auto",
                  }}
                >
                  <div className="absolute inset-[10px] rounded-[1.8rem] overflow-hidden bg-black">
                    <video
                      ref={videoRef}
                      src={VideoLorena}
                      poster={thumbnailUrl}
                      className="w-full h-full object-cover"
                      controls
                      preload="metadata"
                      playsInline
                    >
                      Seu navegador não suporta a reprodução de vídeo.
                    </video>
                    <canvas ref={canvasRef} style={{ display: "none" }} />
                  </div>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          opacity: 0.07,
          mixBlendMode: "overlay",
          background: "radial-gradient(circle at 40% 30%,#fff,transparent 70%)",
        }}
      />
      <Box
        sx={{
          pointerEvents: "none",
          position: "absolute",
          inset: 0,
          display: { xs: "none", sm: "block" },
        }}
      >
        <DecorativeStarIcon className="top-24 left-6" size="sm" />
        <DecorativeStarIcon className="top-28 right-10" size="lg" />
        <DecorativeCoinIcon className="top-70 right-16" size="md" />
        <DecorativeCoinIcon className="top-44 left-16" size="md" />
        <DecorativeCoinIcon className="bottom-0 right-24" size="lg" />
        <DecorativeSparkle className="top-12 left-[30%]" />
        <DecorativeSparkle className="top-48 right-[26%]" />
        <DecorativeSparkle className="bottom-16 left-[35%]" />
        <DecorativeSparkle className="bottom-24 right-[28%]" />
        <DecorativeStarIcon
          className="top-10 left-[22%] opacity-80"
          size="sm"
        />
        <DecorativeStarIcon
          className="top-1/4 right-[18%] opacity-80"
          size="sm"
        />
        <DecorativeStarIcon
          className="top-1/2 left-[8%] opacity-80"
          size="md"
        />
        <DecorativeStarIcon
          className="bottom-32 right-[12%] opacity-80"
          size="sm"
        />
        <DecorativeStarIcon
          className="bottom-20 left-[28%] opacity-80"
          size="sm"
        />
        <DecorativeCoinIcon className="top-6 left-[6%] opacity-90" size="md" />
        <DecorativeCoinIcon
          className="top-14 right-[6%] opacity-90"
          size="sm"
        />
        <DecorativeCoinIcon
          className="bottom-8 left-[10%] opacity-90"
          size="lg"
        />
        <DecorativeCoinIcon
          className="bottom-12 right-[22%] opacity-90"
          size="md"
        />
      </Box>
    </Box>
  );
};

export default HeroSectionMUI;
