import type { FC } from "react";
import { Calculator, TrendingUp, Leaf, Shield, Home, Award } from "lucide-react";
import { theme } from "../../theme/theme";
import toldo from "@/assets/toldo.png";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import Paper from "@mui/material/Paper";

const BenefitsSection: FC = () => {
  const benefits = [
    {
      icon: <Calculator size={28} />,
      title: "Economia de até 95%",
      description: "Reduza drasticamente sua conta de energia elétrica",
    },
    {
      icon: <TrendingUp size={28} />,
      title: "Valorização do imóvel",
      description: "Imóveis com energia solar se valorizam no mercado",
    },
    {
      icon: <Leaf size={28} />,
      title: "Sustentabilidade",
      description: "Contribua para um futuro mais limpo e sustentável",
    },
    {
      icon: <Shield size={28} />,
      title: "Garantia total",
      description: "Equipamentos com garantia de até 25 anos",
    },
    {
      icon: <Home size={28} />,
      title: "Instalação profissional",
      description: "Equipe especializada e certificada",
    },
    {
      icon: <Award size={28} />,
      title: "ROI garantido",
      description: "Retorno do investimento em poucos anos",
    },
  ];

  return (
    <Box component="section" sx={{ py: { xs: 6, md: 8 }, bgcolor: "#ffffff" }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box textAlign="center" mb={3}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 700, color: theme.colors.navy }}>
            O que você ganha com energia solar?
          </Typography>
          <Typography variant="subtitle1" sx={{ color: '#000000', maxWidth: 720, mx: "auto", mt: 0.5 }}>
            Além da economia, energia solar é um investimento inteligente.
          </Typography>
        </Box>

        {/* Top pills (two rows like reference) */}
        <Grid container spacing={2} justifyContent="center" sx={{ maxWidth: 720, mx: 'auto', mb: 2 }}>
          {benefits.slice(0, 4).map((b, i) => (
            <Grid item xs={6} key={i}>
              <Box sx={{
                width: '100%',
                px: 3.0,
                py: 1.4,
                borderRadius: 999,
                background: `linear-gradient(90deg, ${theme.colors.gray400}, ${theme.colors.gray400})`,
                color: theme.colors.primaryDark,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                border: `1px solid rgba(0,0,0,0.06)`
              }}>
                <Typography sx={{ fontSize: 14, fontWeight: 400, color: theme.colors.primaryDark }}>{b.title.toUpperCase()}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        {/* Toldo image */}
        <Box sx={{ width: { xs: '100%', md: 760 }, mx: 'auto', mb: 3 }}>
          <Box component="img" src={toldo} alt="Toldo" sx={{ width: '100%', height: 'auto', display: 'block', mx: 'auto' }} />
        </Box>

        {/* CTA */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Button
            variant="contained"
            sx={{
              transform: 'scale(1.4)',
              background: `linear-gradient(90deg, ${theme.colors.green800 || theme.colors.emerald500}, ${theme.colors.green700 || theme.colors.primary})`,
              color: '#fff',
              px: 8,
              py: 1.5,
              fontWeight: 700,
              mb: 2,
              boxShadow: 'none',
              '&:hover': {
                background: `linear-gradient(90deg, ${theme.colors.green500 || theme.colors.primary}, ${theme.colors.green500 || theme.colors.emerald500})`,
                boxShadow: 'none'
              }
            }}
          >
            SOLICITAR ORÇAMENTO AGORA
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default BenefitsSection;