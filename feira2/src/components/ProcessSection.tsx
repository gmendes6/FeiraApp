import { CheckCircle, FileText, DollarSign, Settings, Zap, Sun } from "lucide-react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { theme } from "../../theme/theme";
import geraldo from "@/assets/geraldo.png";
import clientes from "@/assets/clientes.png";
import solarInstallation from "@/assets/solar-installation.jpg";

const ProcessSection = () => {
  const steps = [
    {
      icon: <FileText className="w-12 h-12" />,
      title: "Você solicita um orçamento",
      description: "com nosso time",
      color: 'primary'
    },
    {
      icon: <CheckCircle className="w-12 h-12" />,
      title: "Analisamos o consumo e fazemos",
      description: "um projeto personalizado",
      color: 'secondary'
    },
    {
      icon: <DollarSign className="w-12 h-12" />,
      title: "Apresentamos as melhores",
      description: "opções financeiras",
      color: 'success'
    },
    {
      icon: <Settings className="w-12 h-12" />,
      title: "Realizamos a instalação",
      description: "com garantia e suporte",
      color: 'accent'
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Você começa a economizar",
      description: "imediatamente.",
      color: 'primary'
    }
  ];

  const colorFromKey = (key: string) => {
    switch (key) {
      case 'primary':
        return theme.colors.primary;
      case 'secondary':
        return theme.colors.secondary;
      case 'success':
        return theme.colors.success;
      case 'accent':
        return theme.colors.accent;
      default:
        return theme.colors.primary;
    }
  };

  return (
    <Box component="section" sx={{ py: 10, bgcolor: 'background.paper', position: 'relative', overflow: 'hidden' }}>
      {/* faint solar roof background */}
      <Box sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '100%',
        backgroundImage: `url(${solarInstallation})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center top',
        backgroundSize: 'cover',
        opacity: 0.06,
        pointerEvents: 'none',
        zIndex: 0,
      }} />

  <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, pb: { xs: 10, md: 14 } }}>
        <Box textAlign="center" mb={6}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: theme.colors.primaryDark, mb: 2 }}>
            Enquanto você paga contas abusivas, outros já <Box component="span" sx={{ color: theme.colors.primary }}>economizam e lucram</Box> com energia solar!
          </Typography>

        </Box>

        {/* Pills row (high level benefits) - blue gradient boxes with sun icon and two-line non-bold text */}
  <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: { xs: 'nowrap', md: 'nowrap' }, mb: 6, overflowX: { xs: 'auto', md: 'visible' }, px: { xs: 2, md: 0 } }}>
          {[
            { line1: 'CADA MÊS SEM', line2: 'ENERGIA SOLAR É UM MÊS DE PREJUÍZO.' },
            { line1: 'SEU IMÓVEL GANHA VALOR', line2: 'E VOCÊ LUCRA COM ENERGIA SOLAR.' },
            { line1: 'SUA CONTA DE LUZ', line2: 'PARA DE AUMENTAR SEM CONTROLE.' },
            { line1: 'VOCÊ DEIXA DE DESPERDIÇAR', line2: 'DINHEIRO E COMEÇA A INVESTIR.' }
          ].map((item, i) => (
            <Box key={i} sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              minWidth: { xs: 260, sm: 300, md: 320 },
              px: { xs: 2, sm: 3 },
              py: 1.25,
              borderRadius: 20,
              background: `linear-gradient(90deg, ${theme.colors.blue700}, ${theme.colors.primaryDark})`,
              color: '#fff',
              boxShadow: `0 8px 22px ${theme.colors.shadowMedium}`,
              flex: '0 0 auto'
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.12)' }}>
                <Sun size={16} color="#fff" />
              </Box>
              <Box>
                <Typography sx={{ fontSize: 13, fontWeight: 400, lineHeight: 1 }}>{item.line1}</Typography>
                <Typography sx={{ fontSize: 13, fontWeight: 400, lineHeight: 1 }}>{item.line2}</Typography>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Central hero-like image + CTA (larger, transparent background) */}
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 8, position: 'relative' }}>
          <Box sx={{ width: { xs: '80%', md: 580 }, mb: 2, overflow: 'visible', display: 'flex', justifyContent: 'center' }}>
            <Box component="img" src={geraldo} alt="Geraldo" sx={{ width: '100%', height: 'auto', display: 'block', pointerEvents: 'none' }} />
          </Box>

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

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
            <Box component="img" src={clientes} alt="Clientes satisfeitos" sx={{
              width: { xs: 120, sm: 180, md: 230 },
              height: 'auto',
              display: 'block',
              pointerEvents: 'none',
              filter: 'drop-shadow(0 8px 20px rgba(0,0,0,0.12))'
            }} />
          </Box>
        </Box>

        {/* Steps strip: full-bleed dark navy bar with icon circles and two-line text */}
      </Container>

      <Box sx={{ width: '100%', mt: -30, position: 'relative', left: 0 }}>
        <Box sx={{ position: 'relative', left: 0, right: 0, bottom: 0, top: 100, width: '100vw', maxWidth: '100%', mx: 'calc(-50vw + 50%)', bgcolor: theme.colors.navy, py: { xs: 5, md: 6 }, boxShadow: `0 6px 24px ${theme.colors.shadow}`, zIndex: 1 }}>
          <Container maxWidth="lg">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 3, flexWrap: { xs: 'wrap', md: 'nowrap' } }}>
              {steps.map((s, i) => {
                const Icons = [FileText, CheckCircle, DollarSign, Settings, Zap];
                const IconComp: any = Icons[i] || FileText;
                return (
                  <Box key={i} sx={{ flex: '1 1 0', minWidth: { xs: 160, sm: 200, md: 220 }, textAlign: 'center', color: '#fff' }}>
                    <Box sx={{ width: 56, height: 56, borderRadius: '50%', mx: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid ${theme.colors.secondary}`, background: 'transparent' }}>
                      <IconComp size={22} color={theme.colors.secondary} />
                    </Box>
                    <Typography sx={{ mt: 1.25, fontSize: 14, fontWeight: 400, lineHeight: 1.25 }}>{s.title}</Typography>
                    <Typography sx={{ fontSize: 13, fontWeight: 400, color: 'rgba(255,255,255,0.9)', mt: 0.5 }}>{s.description}</Typography>
                  </Box>
                );
              })}
            </Box>
          </Container>
        </Box>
      </Box>
    </Box>
  );
};

export default ProcessSection;