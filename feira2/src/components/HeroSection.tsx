import { useState } from "react";
import type { FC } from "react";
import { useToast } from "@/hooks/use-toast";
import solarHeroImage from "@/assets/solar-panels-hero.jpg";
import piggyBankImage from "@/assets/piggy-bank-savings.jpg";
import logoMultiluz from "@/assets/logoMultiluzSolar.png";
import { Container, Box, Grid, Card, CardContent, TextField, Button, Typography } from "@mui/material";
import { theme } from "../../theme/theme";

const HeroSection: FC = () => {
  const [formData, setFormData] = useState({
    nome: "",
    whatsapp: "",
    cidade: "",
    valorConta: ""
  });
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Orçamento solicitado!",
      description: "Entraremos em contato em breve para apresentar sua proposta personalizada.",
    });
    // Reset form
    setFormData({ nome: "", whatsapp: "", cidade: "", valorConta: "" });
  };

  return (
    <Box
      component="section"
      sx={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
          py: { xs: 6, md: 10 },
          background: `linear-gradient(135deg, ${theme.colors.orange}, ${theme.colors.secondary})`,
          color: '#fff',
      }}
    >
      {/* decorative blobs (subtle) */}
      <Box sx={{ position: 'absolute', inset: 0, opacity: 0.08, pointerEvents: 'none' }}>
        <Box sx={{ position: 'absolute', top: 80, left: 40, width: 128, height: 128, bgcolor: 'primary.main', borderRadius: '50%', filter: 'blur(40px)' }} />
        <Box sx={{ position: 'absolute', bottom: 80, right: 40, width: 192, height: 192, bgcolor: 'primary.main', borderRadius: '50%', filter: 'blur(40px)' }} />
      </Box>

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} lg={6}>
            <Box sx={{ color: '#fff' }}>
              <Box component="img" src={logoMultiluz} alt="Multiluz Solar" sx={{ width: 180, mb: 2 }} />

              <Typography variant="h3" component="h1" sx={{ fontWeight: 800, lineHeight: 1.05, mb: 2, color: '#fff' }}>
                Pagar conta de luz é jogar dinheiro fora – <Box component="span" sx={{ color: theme.colors.warning }}>Economize Até 95%</Box> na sua conta de luz
              </Typography>

              <Typography variant="h6" sx={{ mb: 3, opacity: 0.95, color: '#fff' }}>
                Imóveis com energia solar se valorizam e reduzem até 95% na conta de luz. Não adie essa decisão
              </Typography>

              <Card sx={{ bgcolor: 'rgba(255,255,255,0.98)', backdropFilter: 'blur(6px)', p: 2, mt: 2 }}>
                <CardContent>
                  <Box component="form" onSubmit={handleSubmit} sx={{ display: 'grid', gap: 2 }}>
                    <TextField name="nome" label="Digite seu Nome" value={formData.nome} onChange={handleInputChange} required fullWidth sx={{ backgroundColor: '#fff' }} />
                    <TextField name="whatsapp" label="Digite seu Whatsapp" value={formData.whatsapp} onChange={handleInputChange} required fullWidth sx={{ backgroundColor: '#fff' }} />
                    <TextField name="cidade" label="Digite sua Cidade" value={formData.cidade} onChange={handleInputChange} required fullWidth sx={{ backgroundColor: '#fff' }} />
                    <TextField name="valorConta" label="Qual o Valor atual da conta de luz" type="number" value={formData.valorConta} onChange={handleInputChange} required fullWidth sx={{ backgroundColor: '#fff' }} />
                    <Button type="submit" variant="contained" size="large" sx={{ width: '100%', background: `linear-gradient(90deg, ${theme.colors.green500 || theme.colors.emerald500}, ${theme.colors.green700 || theme.colors.primary})`, '&:hover': { background: `linear-gradient(90deg, ${theme.colors.green700 || theme.colors.primary}, ${theme.colors.green500 || theme.colors.emerald500})` }, color: '#fff', fontWeight: 700 }}>SOLICITAR ORÇAMENTO AGORA</Button>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          </Grid>

          <Grid item xs={12} lg={6}>
              <Box sx={{ position: 'relative' }}>
              {/* price banner */}
              <Box sx={{ position: 'absolute', top: 0, right: 0, zIndex: 20, bgcolor: theme.colors.primaryDark, color: '#fff', p: 2, borderRadius: 2, boxShadow: 3, transform: 'rotate(3deg)', minWidth: 320 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" sx={{ fontWeight: 800, color: theme.colors.warning, mb: 1 }}>2025</Typography>
                  <Typography sx={{ fontWeight: 600 }}>é o seu ano de</Typography>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>economizar!</Typography>
                  <Box sx={{ mt: 1 }}>
                    <Typography variant="caption">Energia solar a partir de:</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: '#fff' }}>R$ <Box component="span" sx={{ color: theme.colors.warning }}>8.999</Box>,00</Typography>
                  </Box>
                </Box>
              </Box>

                <Box>
                  <Box component="img" src={solarHeroImage} alt="Painéis solares gerando economia" sx={{ width: '100%', borderRadius: 2, boxShadow: 6 }} />

                  <Box sx={{ position: 'absolute', bottom: 16, right: 16, bgcolor: 'rgba(255,255,255,0.95)', p: 1, borderRadius: '50%', boxShadow: 4 }}>
                    <Box component="img" src={piggyBankImage} alt="Economia com energia solar" sx={{ width: 64, height: 64, objectFit: 'contain' }} />
                  </Box>
                </Box>

              <Box sx={{ mt: 3, textAlign: 'center' }}>
                <Typography sx={{ fontWeight: 700 }}>Preencha o formulário ao lado.</Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HeroSection;