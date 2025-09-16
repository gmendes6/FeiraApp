import type { FC } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

const Footer: React.FC = () => {
  return (
    <Box component="footer" sx={{ bgcolor: "secondary.main", color: "text.primary", py: 8 }}>
      <Container maxWidth="lg">
        {/* CTA Final */}
        <Box sx={{ textAlign: "center", mb: 8, pb: 3, borderBottom: (theme) => `1px solid ${theme.palette.divider}` }}>
          <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
            Pronto para começar a economizar?
          </Typography>
          <Typography variant="h6" sx={{ mb: 3, opacity: 0.9, maxWidth: 720, mx: "auto" }}>
            Não deixe para amanhã a economia que você pode começar hoje. Solicite seu orçamento gratuito agora!
          </Typography>
          <Button variant="contained" color="primary" size="large">
            SOLICITAR ORÇAMENTO AGORA
          </Button>
        </Box>

        {/* Informações da empresa */}
        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
              Multiluz Solar
            </Typography>
            <Typography sx={{ color: "text.secondary", mb: 2 }}>
              Há mais de 26 anos transformando a vida das pessoas através da energia solar. Somos a maior referência em soluções fotovoltaicas de Minas Gerais.
            </Typography>
            <Stack spacing={0.5}>
              <Typography sx={{ fontWeight: 600 }}>✅ Mais de 3.000 clientes atendidos</Typography>
              <Typography sx={{ fontWeight: 600 }}>✅ Mais de 60.000 placas instaladas</Typography>
              <Typography sx={{ fontWeight: 600 }}>✅ 26 anos de experiência no mercado</Typography>
              <Typography sx={{ fontWeight: 600 }}>✅ Garantia de até 25 anos</Typography>
            </Stack>
          </Grid>

          {/* Contatos */}
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>Contatos</Typography>
            <Stack spacing={2}>
              <Stack direction="row" spacing={2} alignItems="flex-start">
                <Phone size={18} />
                <Box>
                  <Typography sx={{ fontWeight: 600 }}>(31) 99999-9999</Typography>
                  <Typography variant="caption" sx={{ opacity: 0.75 }}>WhatsApp</Typography>
                </Box>
              </Stack>

              <Stack direction="row" spacing={2} alignItems="flex-start">
                <Mail size={18} />
                <Box>
                  <Typography sx={{ fontWeight: 600 }}>contato@multiluzsolar.com.br</Typography>
                  <Typography variant="caption" sx={{ opacity: 0.75 }}>E-mail</Typography>
                </Box>
              </Stack>

              <Stack direction="row" spacing={2} alignItems="flex-start">
                <MapPin size={18} />
                <Box>
                  <Typography sx={{ fontWeight: 600 }}>Belo Horizonte - MG</Typography>
                  <Typography variant="caption" sx={{ opacity: 0.75 }}>Atendemos toda Minas Gerais</Typography>
                </Box>
              </Stack>
            </Stack>
          </Grid>

          {/* Horários */}
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>Horários</Typography>
            <Stack spacing={2}>
              <Stack direction="row" spacing={2} alignItems="flex-start">
                <Clock size={18} />
                <Box>
                  <Typography sx={{ fontWeight: 600 }}>Segunda à Sexta</Typography>
                  <Typography variant="caption" sx={{ opacity: 0.75 }}>08:00 às 18:00</Typography>
                </Box>
              </Stack>

              <Stack direction="row" spacing={2} alignItems="flex-start">
                <Clock size={18} />
                <Box>
                  <Typography sx={{ fontWeight: 600 }}>Sábados</Typography>
                  <Typography variant="caption" sx={{ opacity: 0.75 }}>08:00 às 12:00</Typography>
                </Box>
              </Stack>

              <Stack direction="row" spacing={2} alignItems="flex-start">
                <Clock size={18} />
                <Box>
                  <Typography sx={{ fontWeight: 600 }}>Domingos</Typography>
                  <Typography variant="caption" sx={{ opacity: 0.75 }}>Fechado</Typography>
                </Box>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        {/* Copyright */}
        <Box sx={{ textAlign: "center", pt: 2, borderTop: (theme) => `1px solid ${theme.palette.divider}` }}>
          <Typography sx={{ color: "text.secondary" }}>© {new Date().getFullYear()} Multiluz Solar. Todos os direitos reservados.</Typography>
          <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mt: 1 }}>Desenvolvido com energia solar ☀️</Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;