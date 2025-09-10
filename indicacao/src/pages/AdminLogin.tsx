import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import { theme } from "@/theme/theme";
import logoMultiluzSolar from "@/assets/logoMultiluzSolar.png";

// Página de login admin migrada do HTML inline do backend para React.
// Em dev o Vite proxy encaminha POST /admin/login ao backend. Em produção pode não existir proxy
// e o POST cair no servidor estático (retornando 405). Para evitar isso montamos a URL absoluta
// do backend a partir de VITE_API_BASE_URL removendo o sufixo /v1/api quando presente.

// Resolve raiz do backend a partir de VITE_API_BASE_URL (ex: https://api.dominio.com/v1/api)
// Resulta em https://api.dominio.com para usar /admin/login diretamente no backend.
const rawApiBase = (import.meta as unknown as { env?: Record<string, string> })
  .env?.VITE_API_BASE_URL;
const backendRoot = (() => {
  if (!rawApiBase) return ""; // fallback para same-origin (dev com proxy)
  try {
    return rawApiBase.replace(/\/v1\/api\/?$/i, "").replace(/\/$/, "");
  } catch {
    return "";
  }
})();
// URL final do login
const loginEndpoint = backendRoot
  ? `${backendRoot}/admin/login`
  : "/admin/login";

const AdminLogin = () => {
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      // Usamos form-urlencoded para manter compatibilidade com backend existente.
      let res = await fetch(loginEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
        body: new URLSearchParams({ password }),
        credentials: "include",
      });
      // Fallback automático: se recebemos 404/405 do host principal, tenta rota alias /v1/api/admin/login
      if ([404, 405, 500].includes(res.status)) {
        const alt = backendRoot
          ? `${backendRoot}/v1/api/admin/login`
          : "/v1/api/admin/login";
        try {
          const altRes = await fetch(alt, {
            method: "POST",
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
              Accept: "application/json",
            },
            body: new URLSearchParams({ password }),
            credentials: "include",
          });
          if (altRes.ok) res = altRes; // usa fallback se sucesso
        } catch {
          /* ignora e segue com a resposta original */
        }
      }
      if (res.redirected) {
        // Se backend redirecionar (302) o fetch seguirá por padrão e não expõe redirect final facilmente.
        // Então checamos status manualmente também.
      }
      if (res.status === 200) {
        const json = await res.json().catch(() => null);
        if (json && json.ok && json.token) {
          // armazena token para uso em chamadas API (Authorization Bearer)
          localStorage.setItem("admin_token", json.token);
        }
        navigate("/admin", { replace: true });
        return;
      }
      if (res.status === 401) {
        setError("Senha inválida");
      } else if (res.status >= 500) {
        setError("Erro interno no servidor");
      } else {
        setError(`Falha (${res.status})`);
      }
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Erro de rede");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative"
      style={{
        background: `linear-gradient(135deg, ${theme.colors.primaryDark} 0%, ${theme.colors.primary} 50%, ${theme.colors.primaryLight} 100%)`,
      }}
    >
      {/* Overlay para melhor contraste */}
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative w-full max-w-md bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/20">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src={logoMultiluzSolar}
            alt="Multiluz Solar"
            className="h-12 w-auto"
          />
        </div>

        <div className="text-center mb-8">
          <h1
            className="text-2xl font-bold mb-2"
            style={{ color: theme.colors.primary }}
          >
            Área Administrativa
          </h1>
          <p className="text-sm" style={{ color: theme.colors.grayDark }}>
            Faça login para acessar os dados de indicações
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label
              className="text-sm font-semibold block"
              htmlFor="password"
              style={{ color: theme.colors.text }}
            >
              Senha
            </label>
            <Input
              id="password"
              type="password"
              autoFocus
              required
              placeholder="Digite sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 rounded-xl border-2 focus:border-opacity-100 transition-all"
              style={{
                borderColor: theme.colors.grayMedium,
              }}
            />
          </div>

          {error && (
            <div
              className="text-sm font-medium p-3 rounded-lg border-l-4 bg-red-50"
              style={{
                color: theme.colors.error,
                borderLeftColor: theme.colors.error,
              }}
            >
              {error}
            </div>
          )}

          <Button
            type="submit"
            disabled={loading || !password}
            className="w-full h-12 rounded-xl font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
            style={{
              backgroundColor: theme.colors.success,
              color: "white",
            }}
            onMouseEnter={(e) => {
              if (!loading && password) {
                e.currentTarget.style.backgroundColor = "#007d73";
                e.currentTarget.style.transform = "translateY(-1px)";
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = theme.colors.success;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {loading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Entrando...</span>
              </div>
            ) : (
              "Entrar"
            )}
          </Button>
        </form>

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-xl transition-all duration-200 hover:shadow-md"
            style={{
              backgroundColor: theme.colors.backgroundLight,
              color: theme.colors.primary,
              border: `2px solid ${theme.colors.primary}20`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = `${theme.colors.primary}10`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor =
                theme.colors.backgroundLight;
            }}
          >
            ← Voltar à Home
          </Link>
        </div>

        <footer
          className="mt-8 text-center text-xs"
          style={{ color: theme.colors.grayMedium }}
        >
          &copy; 2024 Multiluz Solar - Export Admin
        </footer>
      </div>
    </div>
  );
};

export default AdminLogin;
