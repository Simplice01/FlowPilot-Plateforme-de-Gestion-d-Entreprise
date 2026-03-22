import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Profile() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const fullName =
    `${user.first_name || ""} ${user.last_name || ""}`.trim() || user.username;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-5xl px-6 py-10">
          {/* Header */}
          <div className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
              Espace utilisateur
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">Mon profil</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Consultez les informations associées à votre compte et vérifiez vos
              données personnelles ainsi que votre rôle dans la plateforme.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
            {/* Profile summary */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-cyan-400/15 text-3xl font-bold text-cyan-300">
                  {fullName.charAt(0).toUpperCase()}
                </div>

                <h2 className="mt-4 text-2xl font-bold">{fullName}</h2>

                <span className="mt-3 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium capitalize text-cyan-300">
                  {user.role}
                </span>

                <p className="mt-4 text-sm text-slate-400">
                  Compte actif sur FlowPilot
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-6">
                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <p className="text-sm text-slate-400">Nom d’utilisateur</p>
                  <p className="mt-2 font-semibold text-white">{user.username}</p>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 md:p-8">
              <div className="mb-6">
                <h3 className="text-2xl font-bold">Informations du compte</h3>
                <p className="mt-2 text-sm text-slate-400">
                  Voici les informations actuellement disponibles sur votre profil.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                  <p className="text-sm text-slate-400">Nom d’utilisateur</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {user.username}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                  <p className="text-sm text-slate-400">Rôle</p>
                  <p className="mt-2 text-lg font-semibold capitalize text-white">
                    {user.role || "—"}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                  <p className="text-sm text-slate-400">Prénom</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {user.first_name || "—"}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                  <p className="text-sm text-slate-400">Nom</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {user.last_name || "—"}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5 md:col-span-2">
                  <p className="text-sm text-slate-400">Email</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {user.email || "—"}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5 md:col-span-2">
                  <p className="text-sm text-slate-400">Téléphone</p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {user.phone || "—"}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => navigate("/dashboard")}
                  className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-400/10"
                >
                  Retour au dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}