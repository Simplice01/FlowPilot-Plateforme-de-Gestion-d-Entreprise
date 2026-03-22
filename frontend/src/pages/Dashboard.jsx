import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

const modules = [
  {
    key: "prospects",
    label: "Prospects",
    path: "/prospects",
    roles: ["commercial", "manager", "admin"],
    description: "Suivre, qualifier et convertir les prospects.",
  },
  {
    key: "clients",
    label: "Clients",
    path: "/clients",
    roles: ["commercial", "manager", "admin"],
    description: "Gérer les fiches clients et l’historique des interactions.",
  },
  {
    key: "taches",
    label: "Tâches",
    path: "/taches",
    roles: ["commercial", "manager", "admin"],
    description: "Organiser les actions à faire et suivre l’avancement.",
  },
  {
    key: "ventes",
    label: "Ventes",
    path: "/ventes",
    roles: ["commercial", "manager", "admin"],
    description: "Enregistrer les ventes et piloter le chiffre d’affaires.",
  },
  {
    key: "contrats",
    label: "Contrats",
    path: "/contrats",
    roles: ["manager", "admin"],
    description: "Créer, suivre et archiver les contrats.",
  },
  {
    key: "rapports",
    label: "Rapports",
    path: "/rapports",
    roles: ["manager", "admin"],
    description: "Analyser les indicateurs commerciaux et la performance.",
  },
  {
    key: "utilisateurs",
    label: "Utilisateurs",
    path: "/users",
    roles: ["admin"],
    description: "Administrer les comptes, accès et rôles.",
  },
  {
    key: "notifications",
    label: "Notifications",
    path: "/notifications",
    roles: ["commercial", "manager", "admin"],
    description: "Consulter les alertes et messages internes.",
  },
  {
    key: "profile",
    label: "Mon profil",
    path: "/profile",
    roles: ["commercial", "manager", "admin"],
    description: "Voir et mettre à jour les informations du compte.",
  },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  if (!user) return null;

  const visibleModules = modules.filter((m) => m.roles.includes(user.role));

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
              Tableau de bord
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              Bienvenue {user.first_name || user.username}
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Rôle connecté :{" "}
              <span className="font-semibold capitalize text-slate-200">
                {user.role}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate("/profile")}
              className="rounded-2xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-400/10"
            >
              Mon profil
            </button>

            <button
              onClick={handleLogout}
              className="rounded-2xl bg-red-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-400"
            >
              Déconnexion
            </button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">Modules accessibles</p>
            <p className="mt-3 text-3xl font-bold text-cyan-300">
              {visibleModules.length}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">Compte</p>
            <p className="mt-3 text-lg font-semibold text-white">
              {user.username}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">Nom affiché</p>
            <p className="mt-3 text-lg font-semibold text-white">
              {user.first_name || "Non renseigné"}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm text-slate-400">Accès principal</p>
            <p className="mt-3 text-lg font-semibold capitalize text-white">
              {user.role}
            </p>
          </div>
        </div>

        {/* Modules */}
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Vos modules</h2>
            <p className="mt-1 text-sm text-slate-400">
              Accédez rapidement aux différentes sections de la plateforme.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {visibleModules.map((m) => (
            <button
              key={m.key}
              onClick={() => navigate(m.path)}
              className="group rounded-3xl border border-white/10 bg-white/5 p-6 text-left transition duration-200 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/10"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold text-white">{m.label}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {m.description}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-900/80 px-3 py-2 text-cyan-300 transition group-hover:border-cyan-400/40 group-hover:bg-cyan-400/10">
                  →
                </div>
              </div>

              <div className="mt-6 inline-flex rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-slate-300">
                Ouvrir le module
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}