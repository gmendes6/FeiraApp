import React from "react";
import { Box, Typography, Button } from "@mui/material";
import WelcomeImage from "@/assets/fundo.png";
import BrendaImage from "@/assets/brenda.png";
import VidroImage from "@/assets/vidro.png";
import LogoMultiluz from "@/assets/logoMultiluzSolar.png";

const WelcomeSection: React.FC = () => {
  return (
    <Box
      id="welcome"
      component="section"
      aria-label="Seção de boas-vindas com imagem"
      sx={{
        width: "100vw",
        overflow: "hidden",
        position: "relative",
        left: "50%",
        right: "50%",
        marginLeft: "-50vw",
        marginRight: "-50vw",
        minWidth: "100vw",
        display: "block",
        minHeight: { xs: "auto", sm: 300, md: 400, lg: 500, xl: 600 },
        p: 0,
        scrollMarginTop: 112,
      }}
    >
      {/* Imagem de fundo */}
      <Box
        component="img"
        src={WelcomeImage}
        alt="Bem-vindo à Multiluz Solar"
        loading="lazy"
        sx={{
          width: "100vw",
          height: {
            xs: "35vh", // móveis pequenos
            sm: "35vh", // móveis maiores/tablets pequenos
            md: "40vh", // tablets
            lg: "50vh", // desktop
            xl: "80vh", // telas grandes
          },
          display: "block",
          objectFit: "fit",
          objectPosition: "center",
        }}
      />

      {/* Container do conteúdo sobreposto */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          paddingLeft: {
            xs: "5%",
            sm: "8%",
            md: "10%",
            lg: "12%",
            xl: "15%",
          },
          paddingRight: "50%", // Deixa espaço para as imagens da direita
          zIndex: 3,
        }}
      >
        {/* Logo da Multiluz */}
        <Box
          component="img"
          src={LogoMultiluz}
          alt="Logo Multiluz Solar"
          loading="lazy"
          sx={{
            width: {
              xs: "120px",
              sm: "200px",
              md: "220px",
              lg: "260px",
              xl: "400px",
            },
            height: "auto",
            marginBottom: {
              xs: 2,
              sm: 3,
              md: 4,
            },
          }}
        />

        {/* Texto principal */}
        <Typography
          variant="h1"
          sx={{
            fontSize: {
              xs: "1.2rem",
              sm: "2rem",
              md: "2.2rem",
              lg: "2.6rem",
              xl: "3.8rem",
            },
            fontWeight: "bold",
            color: "white",
            lineHeight: 1.1,
            marginBottom: {
              xs: 1,
              sm: 2,
            },
            textShadow: "2px 2px 4px rgba(0,0,0,0.7)",
          }}
        >
          Indique e ganhe.
          <br />
          Multiluz Solar
        </Typography>

        {/* Subtexto */}
        <Typography
          variant="h2"
          sx={{
            fontSize: {
              xs: "0.7rem",
              sm: "1rem",
              md: "1.2rem",
              lg: "1.5rem",
              xl: "1.8rem",
            },
            fontWeight: "normal",
            color: "white",
            lineHeight: 1.3,
            marginBottom: {
              xs: 3,
              sm: 4,
              md: 5,
            },
            textShadow: "1px 1px 3px rgba(0,0,0,0.7)",
          }}
        >
          Quanto mais pessoas indicar,
          <br />
          mais você vai ganhar!
        </Typography>
      </Box>
      {/* Imagem do vidro - atrás da Brenda */}
      <Box
        component="img"
        src={VidroImage}
        alt="Vidro decorativo"
        loading="lazy"
        sx={{
          position: "absolute",
          top: { xs: "50%", sm: "50%", md: "52%", lg: "52%", xl: "52%" },
          right: {
            xs: "2%", // celulares pequenos
            sm: "5%", // celulares grandes/tablets pequenos
            md: "8%", // tablets
            lg: "12%", // desktop
            xl: "15%", // telas grandes
          },
          transform: "translateY(-50%)",
          width: {
            xs: "35%", // celulares pequenos
            sm: "28%", // celulares grandes/tablets pequenos
            md: "25%", // tablets
            lg: "30%", // desktop (perfeito)
            xl: "25%", // telas grandes
          },
          height: "auto",
          maxHeight: { xs: "70%", sm: "75%", md: "80%", lg: "80%", xl: "75%" },
          objectFit: "contain",
          zIndex: 1,
          opacity: 0.9,
        }}
      />
      {/* Imagem da Brenda - na frente */}
      <Box
        component="img"
        src={BrendaImage}
        alt="Brenda da Multiluz Solar"
        loading="lazy"
        sx={{
          position: "absolute",
          top: { xs: "58%", sm: "58%", md: "60%", lg: "60%", xl: "60%" },
          right: {
            xs: "8%", // celulares pequenos
            sm: "12%", // celulares grandes/tablets pequenos
            md: "12%", // tablets
            lg: "15%", // desktop (perfeito)
            xl: "18%", // telas grandes
          },
          transform: "translateY(-50%)",
          width: {
            xs: "40%", // celulares pequenos
            sm: "32%", // celulares grandes/tablets pequenos
            md: "28%", // tablets
            lg: "30%", // desktop (perfeito)
            xl: "25%", // telas grandes
          },
          height: "auto",
          maxHeight: { xs: "75%", sm: "80%", md: "85%", lg: "85%", xl: "80%" },
          objectFit: "contain",
          zIndex: 2,
        }}
      />
    </Box>
  );
};

export default WelcomeSection;
