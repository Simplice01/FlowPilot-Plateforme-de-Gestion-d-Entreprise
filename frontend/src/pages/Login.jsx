import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { login as apiLogin } from "../api/authService";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const res = await apiLogin({ username, password });
      login(res.access, res.refresh);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      console.error(err);
      setError("Identifiants incorrects");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        <div className="hidden border-r border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/30 p-10 lg:flex lg:flex-col lg:justify-between">
          <div>
            <div className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1 text-sm font-medium text-cyan-300">
              FlowPilot
            </div>

            <h1 className="mt-8 text-4xl font-bold leading-tight xl:text-5xl">
              Pilotez vos prospects, clients, ventes et contrats dans une seule plateforme.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
              FlowPilot est une plateforme CRM moderne conçue pour aider les startups
              et petites entreprises à mieux structurer leurs opérations commerciales,
              sécuriser leurs accès et centraliser leur activité.
            </p>
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Gestion centralisée</p>
              <p className="mt-2 text-lg font-semibold text-white">
                Prospects, clients, contrats, ventes et tâches
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Sécurité</p>
              <p className="mt-2 text-lg font-semibold text-white">
                Authentification JWT et gestion des rôles utilisateurs
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Objectif</p>
              <p className="mt-2 text-lg font-semibold text-white">
                Une base propre pour piloter la croissance commerciale
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center px-6 py-10">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur md:p-8">
            <div className="mb-8">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
                Authentification
              </p>
              <h2 className="mt-2 text-3xl font-bold">Connexion</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                Connectez-vous pour accéder à votre espace FlowPilot et gérer
                vos opérations depuis le tableau de bord.
              </p>
            </div>

            {error && (
              <div className="mb-5 rounded-2xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Nom d’utilisateur
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="Entrez votre nom d’utilisateur"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Mot de passe
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Entrez votre mot de passe"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-2xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20 disabled:opacity-60"
              >
                {isSubmitting ? "Connexion..." : "Se connecter"}
              </button>
            </form>

            <div className="mt-6 border-t border-white/10 pt-5 text-center text-sm text-slate-500">
              Accès sécurisé à la plateforme FlowPilot
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}