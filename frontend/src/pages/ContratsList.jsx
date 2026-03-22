import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getContrats, deleteContrat } from "../api/contratService";
import Navbar from "../components/Navbar";

export default function ContratsList() {
  const [contrats, setContrats] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadContrats();
  }, []);

  const loadContrats = async () => {
    try {
      setLoading(true);
      const data = await getContrats();
      setContrats(data);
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
    if (!window.confirm("Supprimer ce contrat ?")) return;

    try {
      await deleteContrat(id);
      loadContrats();
    } catch (err) {
      console.error(err);
      alert("Suppression impossible");
    }
  };

  const getStatusClasses = (status) => {
    switch ((status || "").toLowerCase()) {
      case "signe":
        return "bg-emerald-400/15 text-emerald-300 border border-emerald-400/20";
      case "annule":
        return "bg-red-400/15 text-red-300 border border-red-400/20";
      case "attente":
        return "bg-amber-400/15 text-amber-300 border border-amber-400/20";
      default:
        return "bg-cyan-400/15 text-cyan-300 border border-cyan-400/20";
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
                Module contrats
              </p>
              <h1 className="mt-2 text-3xl font-bold md:text-4xl">Contrats</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                Gérez les contrats, leur statut, leur montant et les actions associées
                depuis une interface centralisée.
              </p>
            </div>

            <Link
              to="/contrats/new"
              className="inline-flex items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              + Nouveau contrat
            </Link>
          </div>

          {/* Summary cards */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Total contrats</p>
              <p className="mt-3 text-3xl font-bold text-cyan-300">{contrats.length}</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Signés</p>
              <p className="mt-3 text-3xl font-bold text-emerald-300">
                {contrats.filter((c) => (c.statut || "").toLowerCase() === "signe").length}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">En attente</p>
              <p className="mt-3 text-3xl font-bold text-amber-300">
                {contrats.filter((c) => (c.statut || "").toLowerCase() === "attente").length}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Annulés</p>
              <p className="mt-3 text-3xl font-bold text-red-300">
                {contrats.filter((c) => (c.statut || "").toLowerCase() === "annule").length}
              </p>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl shadow-black/20">
            <div className="border-b border-white/10 px-6 py-5">
              <h2 className="text-xl font-semibold">Liste des contrats</h2>
              <p className="mt-1 text-sm text-slate-400">
                Visualisez rapidement les contrats créés et intervenez sur chacun d’eux.
              </p>
            </div>

            {loading ? (
              <div className="px-6 py-10 text-sm text-slate-400">
                Chargement des contrats...
              </div>
            ) : contrats.length === 0 ? (
              <div className="px-6 py-10">
                <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/40 p-8 text-center">
                  <h3 className="text-lg font-semibold text-white">
                    Aucun contrat enregistré
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Commence par créer un premier contrat pour alimenter le module.
                  </p>
                  <Link
                    to="/contrats/new"
                    className="mt-5 inline-flex rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                  >
                    Créer un contrat
                  </Link>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-left">
                  <thead className="bg-slate-900/60 text-sm text-slate-300">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Titre</th>
                      <th className="px-6 py-4 font-semibold">Client</th>
                      <th className="px-6 py-4 font-semibold">Commercial</th>
                      <th className="px-6 py-4 font-semibold">Montant</th>
                      <th className="px-6 py-4 font-semibold">Statut</th>
                      <th className="px-6 py-4 font-semibold">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/10">
                    {contrats.map((c) => (
                      <tr key={c.id} className="transition hover:bg-white/5">
                        <td className="px-6 py-4">
                          <div className="font-medium text-white">{c.titre}</div>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {typeof c.client === "object"
                            ? `${c.client.first_name || ""} ${c.client.last_name || ""}`.trim() ||
                              c.client.nom ||
                              `Client #${c.client.id}`
                            : c.client}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {typeof c.commercial === "object"
                            ? `${c.commercial.first_name || ""} ${c.commercial.last_name || ""}`.trim() ||
                              c.commercial.username ||
                              `Commercial #${c.commercial.id}`
                            : c.commercial}
                        </td>

                        <td className="px-6 py-4 text-sm font-medium text-white">
                          {c.montant} FCFA
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusClasses(
                              c.statut
                            )}`}
                          >
                            {c.statut || "Non défini"}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() =>
                                navigate(`/contrats/${c.id}/edit`, {
                                  state: { contrat: c },
                                })
                              }
                              className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-400 hover:bg-cyan-400/10"
                            >
                              Modifier
                            </button>

                            <button
                              onClick={() => handleDelete(c.id)}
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