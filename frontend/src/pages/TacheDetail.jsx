import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTache } from "../api/tacheService";
import Navbar from "../components/Navbar";

export default function TacheDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [tache, setTache] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadTache();
  }, [id]);

  const loadTache = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getTache(id);
      setTache(data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 403) {
        setError("Accès refusé");
      } else {
        setError("Tâche introuvable");
      }
    } finally {
      setLoading(false);
    }
  };

  const getPriorityClasses = (priorite) => {
    switch ((priorite || "").toLowerCase()) {
      case "haute":
        return "bg-red-400/15 text-red-300 border border-red-400/20";
      case "moyenne":
        return "bg-amber-400/15 text-amber-300 border border-amber-400/20";
      case "basse":
        return "bg-emerald-400/15 text-emerald-300 border border-emerald-400/20";
      default:
        return "bg-slate-400/15 text-slate-300 border border-slate-400/20";
    }
  };

  const getStatusClasses = (statut) => {
    switch ((statut || "").toLowerCase()) {
      case "a faire":
        return "bg-cyan-400/15 text-cyan-300 border border-cyan-400/20";
      case "en cours":
        return "bg-amber-400/15 text-amber-300 border border-amber-400/20";
      case "termine":
        return "bg-emerald-400/15 text-emerald-300 border border-emerald-400/20";
      default:
        return "bg-slate-400/15 text-slate-300 border border-slate-400/20";
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-5xl px-6 py-10">
          {/* Header */}
          <div className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
              Module tâches
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              Détail de la tâche
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Consultez les informations complètes d’une tâche assignée, son niveau
              de priorité, son statut actuel et son échéance.
            </p>
          </div>

          {loading ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-sm text-slate-400 shadow-xl shadow-black/20">
              Chargement de la tâche...
            </div>
          ) : error ? (
            <div className="rounded-3xl border border-red-400/20 bg-red-400/10 p-8 text-red-300 shadow-xl shadow-black/20">
              <h2 className="text-xl font-semibold">Erreur</h2>
              <p className="mt-3 text-sm">{error}</p>

              <div className="mt-6">
                <button
                  onClick={() => navigate("/taches")}
                  className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-400/10"
                >
                  Retour aux tâches
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Summary cards */}
              <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20">
                  <p className="text-sm text-slate-400">Priorité</p>
                  <div className="mt-3">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getPriorityClasses(
                        tache.priorite
                      )}`}
                    >
                      {tache.priorite || "Non définie"}
                    </span>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20">
                  <p className="text-sm text-slate-400">Statut</p>
                  <div className="mt-3">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusClasses(
                        tache.statut
                      )}`}
                    >
                      {tache.statut || "Non défini"}
                    </span>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20">
                  <p className="text-sm text-slate-400">Deadline</p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    {tache.deadline || "—"}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20">
                  <p className="text-sm text-slate-400">Commercial</p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    {typeof tache.commercial === "object"
                      ? `${tache.commercial.first_name || ""} ${tache.commercial.last_name || ""}`.trim() ||
                        tache.commercial.username ||
                        `Commercial #${tache.commercial.id}`
                      : tache.commercial || "—"}
                  </p>
                </div>
              </div>

              {/* Detail card */}
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 md:p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold">{tache.titre}</h2>
                  <p className="mt-2 text-sm text-slate-400">
                    Informations détaillées de la tâche sélectionnée.
                  </p>
                </div>

                <div className="grid gap-4">
                  <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                    <p className="text-sm text-slate-400">Titre</p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      {tache.titre || "—"}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                    <p className="text-sm text-slate-400">Description</p>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-white">
                      {tache.description || "—"}
                    </p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                      <p className="text-sm text-slate-400">Priorité</p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        {tache.priorite || "—"}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                      <p className="text-sm text-slate-400">Statut</p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        {tache.statut || "—"}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                      <p className="text-sm text-slate-400">Commercial assigné</p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        {typeof tache.commercial === "object"
                          ? `${tache.commercial.first_name || ""} ${tache.commercial.last_name || ""}`.trim() ||
                            tache.commercial.username ||
                            `Commercial #${tache.commercial.id}`
                          : tache.commercial || "—"}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                      <p className="text-sm text-slate-400">Deadline</p>
                      <p className="mt-2 text-lg font-semibold text-white">
                        {tache.deadline || "—"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    onClick={() => navigate("/taches")}
                    className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-400/10"
                  >
                    Retour aux tâches
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}