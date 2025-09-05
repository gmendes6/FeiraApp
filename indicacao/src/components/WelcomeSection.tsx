import React from "react";
import { Box } from "@mui/material";
import WelcomeImage from "@/assets/WelcomeImage.jpg";

const WelcomeSection: React.FC = () => {
  return (
    <Box
      id="welcome"
      F
      component="section"
      aria-label="Seção de boas-vindas com imagem"
      sx={{
        width: "100vw",
        overflow: "hidden",
        position: "relative",
        // full-bleed dentro do fluxo centralizado da aplicação
        left: "50%",
        right: "50%",
        marginLeft: "-50vw",
        marginRight: "-50vw",
        minWidth: "100vw",
        display: "block",
        // comportamento responsivo leve
        minHeight: { xs: "auto", sm: 300, md: 400 },
        // reduzir padding vertical em telas pequenas para evitar altura exagerada
        p: 0,
        scrollMarginTop: 112,
      }}
    >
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
    </Box>
  );
};

export default WelcomeSection;
