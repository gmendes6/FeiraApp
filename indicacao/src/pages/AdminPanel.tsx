import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { theme } from "@/theme/theme";
import { Link } from "react-router-dom";
import logoMultiluzSolar from "@/assets/logoMultiluzSolar.png";

export interface AdminPanelProps {
  title?: string;
  showExports?: boolean;
  showLogout?: boolean;
}

const AdminPanel: React.FC<AdminPanelProps> = ({
  title = "Admin - Exports",
  showExports = true,
  showLogout = true,
}) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function download(format: "xlsx" | "csv") {
    try {
      setLoading(true);
      setMessage(null);
      const url = `/v1/api/indicacoes/export${
        format === "csv" ? "?format=csv" : ""
      }`;
      const token = localStorage.getItem("admin_token");
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;
      const res = await fetch(url, {
        method: "GET",
        credentials: "include",
        headers,
      });

      // Se o backend redirecionou para a página de login ou retornou HTML,
      // navegamos para /admin/login em vez de tentar baixar o conteúdo.
      const contentType = (res.headers.get("content-type") || "").toLowerCase();
      const endedAtLogin = (res.url || "").includes("/admin/login");
      if (res.redirected || endedAtLogin || contentType.includes("text/html")) {
        const frontend =
          (window as unknown as { PUBLIC_BASE_URL?: string }).PUBLIC_BASE_URL ||
          "";
        // tenta redirecionar para a SPA, fallback para /admin/login
        window.location.href = frontend
          ? `${String(frontend).replace(/\/$/, "")}/admin/login`
          : "/admin/login";
        return;
      }

      if (!res.ok) {
        const err = await res.json().catch(() => null);
        setMessage(err?.error || `Falha ao gerar ${format}`);
        return;
      }

      const blob = await res.blob();
      const disposition = res.headers.get("Content-Disposition") || "";
      let filename = `indicacoes_${Date.now()}.${format}`;
      const m = /filename="?([^";]+)"?/.exec(disposition);
      if (m) filename = m[1];

      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(href);
      setMessage("Download iniciado");
    } catch {
      setMessage("Erro de rede ao gerar export");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch("/admin/logout", { method: "GET", credentials: "include" });
    } finally {
      window.location.href = "/admin/login";
    }
  }

  return (
    <div
      className="min-h-screen px-4 py-8"
      style={{
        background: `linear-gradient(135deg, ${theme.colors.primaryDark} 0%, ${theme.colors.primary} 50%, ${theme.colors.primaryLight} 100%)`,
      }}
    >
      {/* Header com logo e navegação */}
      <div className="w-full max-w-6xl mx-auto mb-8">
        <div className="flex items-center justify-between bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
          <div className="flex items-center space-x-4">
            <img
              src={logoMultiluzSolar}
              alt="Multiluz Solar"
              className="h-10 w-auto"
            />
            <div>
              <h1
                className="text-2xl font-bold"
                style={{ color: theme.colors.primary }}
              >
                {title}
              </h1>
              <p className="text-sm" style={{ color: theme.colors.grayDark }}>
                Painel administrativo
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Link
              to="/"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200 hover:shadow-md"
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
              ← Home
            </Link>

            {showLogout && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="rounded-xl"
                style={{
                  borderColor: theme.colors.error,
                  color: theme.colors.error,
                }}
              >
                Sair
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Conteúdo principal */}
      <div className="w-full max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card de Exports */}
          {showExports && (
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
              <div className="flex items-center mb-6">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mr-4"
                  style={{ backgroundColor: `${theme.colors.success}15` }}
                >
                  <svg
                    className="w-6 h-6"
                    style={{ color: theme.colors.success }}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h2
                    className="text-xl font-bold"
                    style={{ color: theme.colors.text }}
                  >
                    Gerar Exports
                  </h2>
                  <p
                    className="text-sm"
                    style={{ color: theme.colors.grayDark }}
                  >
                    Baixar dados de indicações em diferentes formatos
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div
                  className="p-4 rounded-xl"
                  style={{ backgroundColor: theme.colors.backgroundLight }}
                >
                  <p
                    className="text-sm mb-3"
                    style={{ color: theme.colors.grayDark }}
                  >
                    Baixar planilha com todos os registros:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      onClick={() => download("xlsx")}
                      className="flex-1 h-12 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
                      disabled={loading}
                      style={{
                        backgroundColor: theme.colors.success,
                        color: "white",
                      }}
                      onMouseEnter={(e) => {
                        if (!loading) {
                          e.currentTarget.style.backgroundColor = "#007d73";
                          e.currentTarget.style.transform = "translateY(-1px)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor =
                          theme.colors.success;
                        e.currentTarget.style.transform = "translateY(0)";
                      }}
                    >
                      {loading ? (
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Gerando...</span>
                        </div>
                      ) : (
                        <>
                          <svg
                            className="w-5 h-5 mr-2"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M3 4a1 1 0 011-1h4a1 1 0 010 2H6.414l2.293 2.293a1 1 0 01-1.414 1.414L5 6.414V8a1 1 0 11-2 0V4zm9 1a1 1 0 010-2h4a1 1 0 011 1v4a1 1 0 11-2 0V6.414l-2.293 2.293a1 1 0 11-1.414-1.414L13.586 5H12zm-9 7a1 1 0 112 0v1.586l2.293-2.293a1 1 0 111.414 1.414L6.414 15H8a1 1 0 110 2H4a1 1 0 01-1-1v-4zm13-1a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 110-2h1.586l-2.293-2.293a1 1 0 111.414-1.414L15.586 13V12a1 1 0 011-1z"
                              clipRule="evenodd"
                            />
                          </svg>
                          Excel (XLSX)
                        </>
                      )}
                    </Button>

                    <Button
                      onClick={() => download("csv")}
                      className="flex-1 h-12 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50"
                      variant="outline"
                      disabled={loading}
                      style={{
                        borderColor: theme.colors.success,
                        color: theme.colors.success,
                      }}
                      onMouseEnter={(e) => {
                        if (!loading) {
                          e.currentTarget.style.backgroundColor = `${theme.colors.success}10`;
                        }
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }}
                    >
                      <svg
                        className="w-5 h-5 mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 00-1 1v6a1 1 0 001 1h12a1 1 0 110 2H4a3 3 0 01-3-3V6a3 3 0 013-3z"
                          clipRule="evenodd"
                        />
                        <path d="M11 6a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1zM11 10a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z" />
                      </svg>
                      CSV
                    </Button>
                  </div>
                </div>

                {message && (
                  <div
                    className={`p-4 rounded-xl font-medium text-sm ${
                      message.includes("iniciado")
                        ? "border-l-4 bg-green-50"
                        : "border-l-4 bg-yellow-50"
                    }`}
                    style={{
                      color: message.includes("iniciado")
                        ? theme.colors.success
                        : theme.colors.warning,
                      borderLeftColor: message.includes("iniciado")
                        ? theme.colors.success
                        : theme.colors.warning,
                    }}
                  >
                    {message}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Card de Informações */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
            <div className="flex items-center mb-6">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mr-4"
                style={{ backgroundColor: `${theme.colors.primary}15` }}
              >
                <svg
                  className="w-6 h-6"
                  style={{ color: theme.colors.primary }}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <h2
                  className="text-xl font-bold"
                  style={{ color: theme.colors.text }}
                >
                  Informações
                </h2>
                <p className="text-sm" style={{ color: theme.colors.grayDark }}>
                  Detalhes sobre a API e endpoints
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div
                className="p-4 rounded-xl"
                style={{ backgroundColor: theme.colors.backgroundLight }}
              >
                <h3
                  className="text-sm font-semibold mb-2"
                  style={{ color: theme.colors.text }}
                >
                  Endpoint de Export
                </h3>
                <code
                  className="block p-3 rounded-lg text-xs font-mono"
                  style={{
                    backgroundColor: theme.colors.primary,
                    color: "white",
                  }}
                >
                  GET /v1/api/indicacoes/export
                </code>
                <p
                  className="text-xs mt-2"
                  style={{ color: theme.colors.grayDark }}
                >
                  Adicione <code>?format=csv</code> para formato CSV
                </p>
              </div>

              <div
                className="p-4 rounded-xl"
                style={{ backgroundColor: theme.colors.backgroundLight }}
              >
                <h3
                  className="text-sm font-semibold mb-2"
                  style={{ color: theme.colors.text }}
                >
                  Exemplo cURL
                </h3>
                <code
                  className="block p-3 rounded-lg text-xs font-mono whitespace-pre-wrap break-all"
                  style={{
                    backgroundColor: theme.colors.grayDark,
                    color: "white",
                  }}
                >
                  curl -o indicacoes.xlsx \{"\n"} --cookie "admin_session=..." \
                  {"\n"} http://localhost:1001/v1/api/indicacoes/export
                </code>
              </div>

              <div className="text-center pt-4">
                <p
                  className="text-xs"
                  style={{ color: theme.colors.grayMedium }}
                >
                  Servidor ativo • {new Date().toLocaleString("pt-BR")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
