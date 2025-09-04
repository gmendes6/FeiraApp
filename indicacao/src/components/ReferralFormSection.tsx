import axios from "axios";
import React, { useCallback, useMemo, useState } from "react";
import { DecorativeStarIcon } from "@/components/ui/decorative-elements";
import {
  Box,
  Container,
  Grid,
  Typography,
  Paper,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Stack,
} from "@mui/material";
import arrowIcon from "@/assets/arrowIcon.png";

export interface ReferralFormSectionMUIProps {
  bgImage?: string;
  overlayColor?: string;
  overlayOpacity?: number;
  title?: string;
  steps?: string[];
}

// componente: exibe o bloco informativo e o formulário inline com POST para o backend

const API_BASE: string =
  (import.meta as unknown as { env?: { VITE_API_BASE_URL?: string } }).env
    ?.VITE_API_BASE_URL ||
  (typeof window !== "undefined" && window.location?.origin
    ? `${window.location.origin}/v1/api`
    : "http://localhost:1001/v1/api");

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

const isEmail = (v?: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v || "");
const isPhone = (v?: string) => /^\+?[0-9\s\-()]{8,20}$/.test(v || "");

type FormValues = {
  nome_indicador: string;
  email_indicador: string;
  telefone_indicador?: string;
  empresa_indicador?: string;
  nome_cliente: string;
  email_cliente: string;
  telefone_cliente?: string;
  empresa_cliente?: string;
};

const initialValues: FormValues = {
  nome_indicador: "",
  email_indicador: "",
  telefone_indicador: "",
  empresa_indicador: "",
  nome_cliente: "",
  email_cliente: "",
  telefone_cliente: "",
  empresa_cliente: "",
};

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
}) => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [loading, setLoading] = useState(false);
  const [successId, setSuccessId] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [cooldownUntil, setCooldownUntil] = useState<number>(0); // debounce visual

  const inCooldown = cooldownUntil > Date.now();
  const cooldownSeconds = useMemo(() => {
    const diff = Math.ceil((cooldownUntil - Date.now()) / 1000);
    return diff > 0 ? diff : 0;
  }, [cooldownUntil]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((s) => ({ ...s, [name]: value }));
  }, []);

  const validate = useCallback((): string | null => {
    if (!values.nome_indicador.trim()) return "Informe seu nome (indicador).";
    if (!isEmail(values.email_indicador))
      return "E-mail do indicador inválido.";
    if (values.telefone_indicador && !isPhone(values.telefone_indicador))
      return "Telefone do indicador inválido.";
    if (!values.nome_cliente.trim()) return "Informe o nome do indicado.";
    if (!isEmail(values.email_cliente)) return "E-mail do indicado inválido.";
    if (values.telefone_cliente && !isPhone(values.telefone_cliente))
      return "Telefone do indicado inválido.";
    return null;
  }, [values]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (inCooldown) return; // evita spam
      setErrorMsg("");
      setSuccessId(null);

      const v = validate();
      if (v) {
        setErrorMsg(v);
        return;
      }

      try {
        setLoading(true);
        const resp = await api.post("/indicacoes", values);

        if (!resp.data.ok) {
          throw new Error(resp.data.error || "Falha ao enviar indicação.");
        }
        setSuccessId(resp.data.id as number);
        setValues(initialValues);
        setCooldownUntil(Date.now() + 10_000);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        const serverMsg = err?.response?.data?.error;
        const status = err?.response?.status;
        const msg =
          serverMsg ||
          (status ? `Erro ${status}` : null) ||
          err.message ||
          "Erro inesperado.";
        setErrorMsg(msg);
        // aplica debounce curto também em erro para evitar flood
        setCooldownUntil(Date.now() + 5_000);
      } finally {
        setLoading(false);
      }
    },
    [inCooldown, validate, values]
  );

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
      {/* seção com altura reduzida e alinhamento central (estado anterior) */}
      <Box
        sx={{
          minHeight: { xs: "auto", sm: 320, md: 360 },
          display: "flex",
          alignItems: "center",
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
          sx={{ position: "relative", py: { xs: 2, sm: 3, md: 4 } }}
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
            <DecorativeStarIcon className="hidden md:block h-10 w-10" />
          </Box>
          <Grid
            container
            spacing={{ xs: 2.5, sm: 3.5, md: 5 }}
            alignItems="center"
          >
            <Grid item xs={12} md={6} order={{ xs: 2, md: 1 }}>
              <Typography
                variant="h3"
                fontWeight={700}
                color="#fff"
                sx={{
                  fontSize: { xs: 20, sm: 26, md: 30 },
                  lineHeight: { xs: 1.25, md: 1.25 },
                  maxWidth: 520,
                  mb: { xs: 2, md: 3 },
                  textShadow: "0 2px 8px rgba(0,0,0,0.25)",
                  textAlign: { xs: "center", md: "left" },
                }}
              >
                {title}
              </Typography>
              <Box
                component="ol"
                sx={{
                  mt: 4,
                  position: "relative",
                  pl: 0,
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  rowGap: 2.5,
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
                      pl: { xs: "40px", sm: "40px" },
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
                        width: "26px",
                        height: "26px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "50%",
                        fontWeight: 600,
                        fontSize: { xs: 11, sm: 12 },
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
                        fontSize: { xs: 14, md: 15, lg: 16 },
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
                mt={{ xs: 2, md: 3 }}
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
                      transform: "translate(0.3vw,0.3vw)",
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
                      WebkitTextStroke: "2px white",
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
                  mt: { xs: 0.5, sm: 0.75 },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: { xs: 200, sm: 240, md: 280 },
                    height: { xs: 80, sm: 92, md: 104 },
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
                    p: { xs: 1, sm: 1.5 },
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
                      p: { xs: 1, sm: 1.5 },
                      borderRadius: { xs: "16px", sm: "18px", md: "20px" },
                      background: "#fff",
                      boxShadow: "inset 0 2px 6px rgba(0,0,0,0.06)",
                    }}
                  >
                    <Box component="form" onSubmit={handleSubmit} noValidate>
                      <Stack spacing={1}>
                        {errorMsg && <Alert severity="error">{errorMsg}</Alert>}
                        {successId && (
                          <Alert severity="success">
                            Indicação enviada! Protocolo #{successId}.
                          </Alert>
                        )}

                        <Typography
                          variant="h6"
                          fontWeight={800}
                          textAlign="center"
                        >
                          Seus dados
                        </Typography>

                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={6}>
                            <TextField
                              label="Nome completo"
                              name="nome_indicador"
                              value={values.nome_indicador}
                              onChange={handleChange}
                              size="small"
                              required
                              fullWidth
                            />
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <TextField
                              label="E-mail"
                              name="email_indicador"
                              type="email"
                              value={values.email_indicador}
                              onChange={handleChange}
                              size="small"
                              sx={{ pr: 2 }}
                              required
                              fullWidth
                            />
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <TextField
                              label="WhatsApp com DDD"
                              name="telefone_indicador"
                              placeholder="Ex.: +55 (31) 99999-9999"
                              value={values.telefone_indicador}
                              onChange={handleChange}
                              size="small"
                              fullWidth
                            />
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <TextField
                              label="Empresa"
                              name="empresa_indicador"
                              value={values.empresa_indicador}
                              onChange={handleChange}
                              size="small"
                              sx={{ pr: 2 }}
                              fullWidth
                            />
                          </Grid>
                        </Grid>

                        <Typography
                          variant="h6"
                          fontWeight={800}
                          textAlign="center"
                          sx={{ mt: 1 }}
                        >
                          Dados da pessoa interessada
                        </Typography>

                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={6}>
                            <TextField
                              label="Nome completo"
                              name="nome_cliente"
                              value={values.nome_cliente}
                              onChange={handleChange}
                              size="small"
                              required
                              fullWidth
                            />
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <TextField
                              label="E-mail"
                              name="email_cliente"
                              type="email"
                              value={values.email_cliente}
                              onChange={handleChange}
                              size="small"
                              sx={{ pr: 2 }}
                              required
                              fullWidth
                            />
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <TextField
                              label="WhatsApp com DDD"
                              name="telefone_cliente"
                              placeholder="Ex.: +55 (31) 98888-8888"
                              value={values.telefone_cliente}
                              onChange={handleChange}
                              size="small"
                              fullWidth
                            />
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <TextField
                              label="Empresa"
                              name="empresa_cliente"
                              value={values.empresa_cliente}
                              onChange={handleChange}
                               size="small"
                               sx={{ pr: 2 }}
                              fullWidth
                            />
                          </Grid>
                        </Grid>

                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 1,
                            mt: 1,
                          }}
                        >
                          <Box
                            component="input"
                            type="checkbox"
                            aria-label="consent"
                            sx={{
                              appearance: "none",
                              bgcolor: "white",
                              border: "1px solid #ccc",
                              borderRadius: "4px",
                              width: 16,
                              height: 16,
                              mt: 0.25,
                              cursor: "pointer",
                              "&::after": {
                                content: '"check"', 
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                height: "100%",
                                fontSize: "12px",
                              },
                              "&:checked": {
                                bgcolor: "primary.main",
                                borderColor: "primary.main",
                                "&::after": {
                                  content: '"✓"',
                                  color: "white",
                                  fontSize: "20px",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  height: "100%",
                                }
                              },
                              "&:focus": {
                                outline: "2px solid",
                                outlineColor: "primary.light",
                                outlineOffset: "2px",
                              }
                            }}
                          />
                          <Typography
                            variant="body2"
                            sx={{ color: "text.secondary" }}
                          >
                            Confirmo minha participação no programa de indicação
                            em total conformidade com as políticas da minha
                            empresa, sem restrições de conformidade.{" "}
                            <a href="#" target="_blank" rel="noreferrer">
                              Política de Privacidade
                            </a>
                          </Typography>
                        </Box>

                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "center",
                            mt: 2,
                          }}
                        >
                          <Button
                            type="submit"
                            variant="contained"
                            disabled={loading || inCooldown}
                            sx={{ fontWeight: 800, px: 4 }}
                          >
                            {loading ? (
                              <>
                                <CircularProgress size={18} sx={{ mr: 1 }} />{" "}
                                Enviando...
                              </>
                            ) : inCooldown ? (
                              `Aguarde ${cooldownSeconds}s`
                            ) : (
                              "Enviar indicação"
                            )}
                          </Button>
                        </Box>
                      </Stack>
                    </Box>
                  </Paper>
                  <Typography
                    variant="caption"
                    display="block"
                    textAlign="center"
                    mt={{ xs: 1.5, sm: 2 }}
                    sx={{
                      color: "rgba(255,255,255,0.7)",
                      fontWeight: 500,
                      fontSize: { xs: 10, sm: 11 },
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
    </Box>
  );
};

export default ReferralFormSectionMUI;
