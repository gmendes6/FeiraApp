import React from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  Stack,
  IconButton,
} from "@mui/material";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import YouTubeIcon from "@mui/icons-material/YouTube";

const linksCol1 = [
  { label: "Início", href: "#top" },
  { label: "Como Funciona", href: "#como-funciona" },
  { label: "Recompensas", href: "#rewards" },
];
const linksCol2 = [
  { label: "FAQ", href: "#faq" },
  { label: "Indicar", href: "#indicar" },
  { label: "Termos", href: "#" },
];

const social = [
  {
    icon: <InstagramIcon />,
    href: "https://www.instagram.com/multiluzsolaroficial/",
    label: "Instagram",
  },
  {
    icon: <LinkedInIcon />,
    href: "https://www.linkedin.com/company/grupo-multiluz/",
    label: "LinkedIn",
  },
  {
    icon: <FacebookIcon />,
    href: "https://www.facebook.com/multiluzsolaroficial",
    label: "Facebook",
  },
  {
    icon: <TwitterIcon />,
    href: "https://twitter.com/multiluzsolaroficial",
    label: "Twitter",
  },

  {
    icon: <YouTubeIcon />,
    href: "https://www.youtube.com/@multiluzsolaroficial",
    label: "YouTube",
  },
];

const FooterSectionMUI: React.FC = () => {
  return (
    <Box
      component="footer"
      id="footer"
      sx={{
        position: "relative",
        color: "#fff",
        background:
          "radial-gradient(circle at 30% 30%, rgba(74,112,210,0.25), transparent 60%), linear-gradient(135deg,#1E3465,#1d3b9e,#1E3465)",
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 6, sm: 8, md: 10 } }}>
        <Grid container spacing={{ xs: 4, sm: 5, md: 6 }}>
          <Grid item xs={12} md={5} lg={4}>
            <Stack spacing={{ xs: 2, sm: 2.5 }}>
              <Stack
                direction="row"
                spacing={{ xs: 1.5, sm: 2 }}
                alignItems="center"
              >
                <Box
                  sx={{
                    width: { xs: 40, sm: 48 },
                    height: { xs: 40, sm: 48 },
                    bgcolor: "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(6px)",
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid rgba(255,255,255,0.15)",
                    fontWeight: 700,
                    fontSize: { xs: 14, sm: 16 },
                  }}
                >
                  ML
                </Box>
                <Typography
                  fontSize={{ xs: 16, sm: 18 }}
                  fontWeight={600}
                  lineHeight={1.1}
                >
                  Programa Indique & Ganhe
                </Typography>
              </Stack>
              <Typography
                variant="body2"
                color="rgba(255,255,255,0.7)"
                sx={{ fontSize: { xs: 13, sm: 14 } }}
              >
                Indique profissionais e ganhe recompensas. Simples, rápido e
                transparente. Incentivamos conexões de valor.
              </Typography>
            </Stack>
          </Grid>
          <Grid item xs={6} md={2} lg={2}>
            <Typography
              variant="overline"
              fontWeight={600}
              letterSpacing={1}
              sx={{
                color: "rgba(255,255,255,0.6)",
                fontSize: { xs: 10, sm: 12 },
              }}
            >
              Navegar
            </Typography>
            <Stack spacing={{ xs: 1, sm: 1.2 }} mt={1.5}>
              {linksCol1.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  underline="none"
                  sx={{
                    color: "rgba(255,255,255,0.8)",
                    "&:hover": { color: "#fff" },
                    fontSize: { xs: 13, sm: 14 },
                  }}
                >
                  {l.label}
                </Link>
              ))}
            </Stack>
          </Grid>
          <Grid item xs={6} md={2} lg={2}>
            <Typography
              variant="overline"
              fontWeight={600}
              letterSpacing={1}
              sx={{
                color: "rgba(255,255,255,0.6)",
                fontSize: { xs: 10, sm: 12 },
              }}
            >
              Recursos
            </Typography>
            <Stack spacing={{ xs: 1, sm: 1.2 }} mt={1.5}>
              {linksCol2.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  underline="none"
                  sx={{
                    color: "rgba(255,255,255,0.8)",
                    "&:hover": { color: "#fff" },
                    fontSize: { xs: 13, sm: 14 },
                  }}
                >
                  {l.label}
                </Link>
              ))}
            </Stack>
          </Grid>
          <Grid item xs={12} md={3} lg={4}>
            <Typography
              variant="overline"
              fontWeight={600}
              letterSpacing={1}
              sx={{
                color: "rgba(255,255,255,0.6)",
                fontSize: { xs: 10, sm: 12 },
              }}
            >
              Conecte-se
            </Typography>
            <Stack
              direction="row"
              spacing={{ xs: 1, sm: 1.5 }}
              mt={1.5}
              flexWrap="wrap"
              justifyContent={{ xs: "center", md: "flex-start" }}
            >
              {social.map((s) => (
                <IconButton
                  key={s.label}
                  component="a"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  size="small"
                  sx={{
                    bgcolor: "rgba(255,255,255,0.1)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    backdropFilter: "blur(4px)",
                    color: "rgba(255,255,255,0.8)",
                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.2)",
                      color: "#fff",
                    },
                    width: { xs: 36, sm: 40 },
                    height: { xs: 36, sm: 40 },
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>
        </Grid>
        <Box
          mt={{ xs: 6, sm: 8 }}
          mb={{ xs: 3, sm: 4 }}
          sx={{
            height: 1,
            background:
              "linear-gradient(to right, transparent, rgba(255,255,255,0.15), transparent)",
          }}
        />
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 3, md: 2 }}
          justifyContent="space-between"
          alignItems="center"
          fontSize={{ xs: 11, sm: 12 }}
          sx={{
            color: "rgba(255,255,255,0.6)",
            textAlign: { xs: "center", md: "left" },
          }}
        >
          <Typography fontSize={{ xs: 11, sm: 12 }}>
            © {new Date().getFullYear()} Multiluz. Todos os direitos reservados.
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 2, sm: 3 }}
            flexWrap="wrap"
            justifyContent="center"
            alignItems="center"
          >
            <Link
              href="https://multiluz.com.br/privacidade"
              target="_blank"
              rel="noopener"
              underline="none"
              sx={{
                color: "inherit",
                "&:hover": { color: "#fff" },
                fontSize: { xs: 11, sm: 12 },
              }}
            >
              Privacidade & Cookies
            </Link>
            <Link
              href="#"
              underline="none"
              sx={{
                color: "inherit",
                "&:hover": { color: "#fff" },
                fontSize: { xs: 11, sm: 12 },
              }}
            >
              Política do Programa
            </Link>
            <Link
              href="#"
              underline="none"
              sx={{
                color: "inherit",
                "&:hover": { color: "#fff" },
                fontSize: { xs: 11, sm: 12 },
              }}
            >
              Contato
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default FooterSectionMUI;
