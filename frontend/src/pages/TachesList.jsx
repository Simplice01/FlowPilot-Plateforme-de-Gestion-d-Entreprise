import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getTaches, deleteTache } from "../api/tacheService";
import Navbar from "../components/Navbar";

export default function TachesList() {
  const [taches, setTaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadTaches();
  }, []);

  const loadTaches = async () => {
    try {
      setLoading(true);
      const data = await getTaches();
      setTaches(data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 403) {
        alert("Accès refusé");
        navigate("/prospects", { replace: true });
      } else {
        alert("Erreur serveur");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cette tâche ?")) return;

    try {
      await deleteTache(id);
      loadTaches();
    } catch (err) {
      console.error(err);
      if (err.response?.status === 403) {
        alert("Accès refusé");
      } else {
        alert("Erreur lors de la suppression");
      }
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

  const doneCount = taches.filter(
    (t) => (t.statut || "").toLowerCase() === "termine"
  ).length;

  const inProgressCount = taches.filter(
    (t) => (t.statut || "").toLowerCase() === "en cours"
  ).length;

  const urgentCount = taches.filter(
    (t) => (t.priorite || "").toLowerCase() === "haute"
  ).length;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
                Module tâches
              </p>
              <h1 className="mt-2 text-3xl font-bold md:text-4xl">Tâches</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                Suivez les tâches assignées, leur priorité, leur échéance et leur
                état d’avancement depuis une seule interface.
              </p>
            </div>

            <Link
              to="/taches/new"
              className="inline-flex items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              + Nouvelle tâche
            </Link>
          </div>

          {/* Summary cards */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Total tâches</p>
              <p className="mt-3 text-3xl font-bold text-cyan-300">
                {taches.length}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Urgentes</p>
              <p className="mt-3 text-3xl font-bold text-red-300">
                {urgentCount}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">En cours</p>
              <p className="mt-3 text-3xl font-bold text-amber-300">
                {inProgressCount}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Terminées</p>
              <p className="mt-3 text-3xl font-bold text-emerald-300">
                {doneCount}
              </p>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl shadow-black/20">
            <div className="border-b border-white/10 px-6 py-5">
              <h2 className="text-xl font-semibold">Liste des tâches</h2>
              <p className="mt-1 text-sm text-slate-400">
                Gérez l’ensemble des tâches, modifiez-les ou consultez leur détail.
              </p>
            </div>

            {loading ? (
              <div className="px-6 py-10 text-sm text-slate-400">
                Chargement des tâches...
              </div>
            ) : taches.length === 0 ? (
              <div className="px-6 py-10">
                <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/40 p-8 text-center">
                  <h3 className="text-lg font-semibold text-white">
                    Aucune tâche enregistrée
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Commence par créer une première tâche pour organiser le suivi.
                  </p>
                  <Link
                    to="/taches/new"
                    className="mt-5 inline-flex rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                  >
                    Créer une tâche
                  </Link>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-left">
                  <thead className="bg-slate-900/60 text-sm text-slate-300">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Titre</th>
                      <th className="px-6 py-4 font-semibold">Commercial</th>
                      <th className="px-6 py-4 font-semibold">Priorité</th>
                      <th className="px-6 py-4 font-semibold">Deadline</th>
                      <th className="px-6 py-4 font-semibold">Statut</th>
                      <th className="px-6 py-4 font-semibold">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/10">
                    {taches.map((t) => (
                      <tr key={t.id} className="transition hover:bg-white/5">
                        <td className="px-6 py-4">
                          <div className="font-medium text-white">{t.titre}</div>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {typeof t.commercial === "object"
                            ? `${t.commercial.first_name || ""} ${t.commercial.last_name || ""}`.trim() ||
                              t.commercial.username ||
                              `Commercial #${t.commercial.id}`
                            : t.commercial || "—"}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getPriorityClasses(
                              t.priorite
                            )}`}
                          >
                            {t.priorite || "Non définie"}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {t.deadline || "—"}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusClasses(
                              t.statut
                            )}`}
                          >
                            {t.statut || "Non défini"}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() =>
                                navigate(`/taches/${t.id}/edit`, {
                                  state: { tache: t },
                                })
                              }
                              className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-400 hover:bg-cyan-400/10"
                            >
                              Modifier
                            </button>

                            <button
                              onClick={() => navigate(`/taches/${t.id}`)}
                              className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-emerald-400 hover:bg-emerald-400/10"
                            >
                              Voir
                            </button>

                            <button
                              onClick={() => handleDelete(t.id)}
                              className="rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-400"
                            >
                              Supprimer
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}