import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import { Star, MapPin, Users, Zap } from "lucide-react";
import solarInstallationImage from "@/assets/solar-installation.jpg";
import { theme } from "../../theme/theme";

const TestimonialsSection = () => {
  const stats = [
    {
      icon: <Users className="w-8 h-8" />,
      number: "3.000+",
      label: "Clientes atendidos",
      color: theme.colors.success
    },
    {
      icon: <Zap className="w-8 h-8" />,
      number: "60.000+",
      label: "Placas instaladas",
      color: theme.colors.primary
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      number: "26 anos",
      label: "De experiência",
      color: theme.colors.secondary
    }
  ];

  const testimonials = [
    {
      name: "Maria Silva",
      location: "Belo Horizonte - MG",
      rating: 5,
      text: "Economizo mais de R$ 400 por mês na conta de luz! O investimento se pagou em 3 anos.",
      savings: "R$ 4.800/ano"
    },
    {
      name: "João Santos",
      location: "Contagem - MG",
      rating: 5,
      text: "Excelente atendimento da Multiluz. Instalação rápida e sem complicações.",
      savings: "R$ 6.200/ano"
    },
    {
      name: "Ana Costa",
      location: "Uberlândia - MG",
      rating: 5,
      text: "Melhor decisão que tomei! Minha conta de luz praticamente zerou.",
      savings: "R$ 3.600/ano"
    }
  ];

  return (
    <Box component="section" sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={6}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: theme.colors.primaryDark, mb: 2 }}>
            Veja o que nossos clientes dizem sobre nós!
          </Typography>

          <Box sx={{ maxWidth: 1024, mx: 'auto', bgcolor: `linear-gradient(90deg, ${theme.colors.primary}22, ${theme.colors.secondaryLight}11)`, p: 4, borderRadius: 2, mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
              Tradição, credibilidade e o maior crescimento no setor de energia solar em Minas Gerais.
            </Typography>
            <Typography sx={{ color: theme.colors.textMuted }}>
              Fundada por Geraldo Magela em 1998, a Multiluz se tornou a maior referência em 
              soluções fotovoltaicas de Minas Gerais. Com mais de 3.000 clientes atendidos e 
              60.000 placas instaladas, seguimos crescendo e transformando a forma como milhares 
              de pessoas geram e economizam energia.
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={3} mb={6}>
          {stats.map((stat, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card elevation={3} sx={{ textAlign: 'center', p: 3 }}>
                <Box sx={{ color: stat.color, mb: 2, display: 'inline-flex' }}>
                  {stat.icon}
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 800, color: stat.color }}>
                  {stat.number}
                </Typography>
                <Typography sx={{ color: theme.colors.textMuted, fontWeight: 600 }}>{stat.label}</Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3} mb={6}>
          {testimonials.map((t, idx) => (
            <Grid item xs={12} md={4} key={idx}>
              <Card elevation={2} sx={{ p: 3, background: `linear-gradient(180deg, ${theme.colors.gray200}, ${theme.colors.gray400})` }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5" style={{ color: '#F6C23E' }} />
                    ))}
                  </Box>
                </Box>

                <Box component="blockquote" sx={{ color: theme.colors.textMuted, mb: 2, fontStyle: 'italic' }}>
                  "{t.text}"
                </Box>

                <Box sx={{ borderTop: `1px solid ${theme.colors.gray200}`, pt: 2, mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <Box>
                    <Typography sx={{ fontWeight: 700, color: theme.colors.primaryDark }}>{t.name}</Typography>
                    <Typography sx={{ color: theme.colors.textMuted, fontSize: '0.875rem' }}>{t.location}</Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography sx={{ color: theme.colors.textMuted, fontSize: '0.875rem' }}>Economia anual:</Typography>
                    <Typography sx={{ fontWeight: 700, color: theme.colors.success }}>{t.savings}</Typography>
                  </Box>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box textAlign="center">
          <Box sx={{ display: 'inline-block', position: 'relative' }}>
            <Box component="img" src={solarInstallationImage} alt="Instalação profissional de painéis solares" sx={{ borderRadius: 2, maxWidth: 800, width: '100%' }} />
            <Box sx={{ position: 'absolute', inset: 0, bgcolor: `${theme.colors.primary}CC`, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Box sx={{ textAlign: 'center', color: '#fff', p: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Instalação Profissional</Typography>
                <Typography sx={{ mb: 2 }}>Equipe certificada e experiente</Typography>
                <Button variant="contained" sx={{ backgroundColor: theme.colors.emerald500, '&:hover': { backgroundColor: '#0f9a71' } }}>
                  SOLICITAR ORÇAMENTO AGORA
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default TestimonialsSection;