import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getVentes, deleteVente } from "../api/venteService";
import Navbar from "../components/Navbar";

export default function VentesList() {
  const [ventes, setVentes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadVentes();
  }, []);

  const loadVentes = async () => {
    try {
      setLoading(true);
      const data = await getVentes();
      setVentes(data);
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
    if (!window.confirm("Supprimer cette vente ?")) return;

    try {
      await deleteVente(id);
      loadVentes();
    } catch (err) {
      console.error(err);
      alert("Suppression impossible");
    }
  };

  const getStatusClasses = (status) => {
    switch ((status || "").toLowerCase()) {
      case "paye":
        return "bg-emerald-400/15 text-emerald-300 border border-emerald-400/20";
      case "impaye":
        return "bg-red-400/15 text-red-300 border border-red-400/20";
      default:
        return "bg-slate-400/15 text-slate-300 border border-slate-400/20";
    }
  };

  const paidCount = ventes.filter(
    (v) => (v.statut || "").toLowerCase() === "paye"
  ).length;

  const unpaidCount = ventes.filter(
    (v) => (v.statut || "").toLowerCase() === "impaye"
  ).length;

  const totalAmount = ventes.reduce(
    (sum, v) => sum + (Number(v.montant) || 0),
    0
  );

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
                Module ventes
              </p>
              <h1 className="mt-2 text-3xl font-bold md:text-4xl">Ventes</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                Suivez les ventes enregistrées, le statut des paiements et les
                montants associés depuis une interface centralisée.
              </p>
            </div>

            <Link
              to="/ventes/new"
              className="inline-flex items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              + Nouvelle vente
            </Link>
          </div>

          {/* Summary */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Total ventes</p>
              <p className="mt-3 text-3xl font-bold text-cyan-300">
                {ventes.length}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Montant cumulé</p>
              <p className="mt-3 text-2xl font-bold text-white">
                {totalAmount.toLocaleString()} FCFA
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Payées</p>
              <p className="mt-3 text-3xl font-bold text-emerald-300">
                {paidCount}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Impayées</p>
              <p className="mt-3 text-3xl font-bold text-red-300">
                {unpaidCount}
              </p>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl shadow-black/20">
            <div className="border-b border-white/10 px-6 py-5">
              <h2 className="text-xl font-semibold">Liste des ventes</h2>
              <p className="mt-1 text-sm text-slate-400">
                Consultez les ventes, modifiez-les ou supprimez-les selon vos besoins.
              </p>
            </div>

            {loading ? (
              <div className="px-6 py-10 text-sm text-slate-400">
                Chargement des ventes...
              </div>
            ) : ventes.length === 0 ? (
              <div className="px-6 py-10">
                <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/40 p-8 text-center">
                  <h3 className="text-lg font-semibold text-white">
                    Aucune vente enregistrée
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Commence par créer une première vente pour alimenter ce module.
                  </p>
                  <Link
                    to="/ventes/new"
                    className="mt-5 inline-flex rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                  >
                    Créer une vente
                  </Link>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-left">
                  <thead className="bg-slate-900/60 text-sm text-slate-300">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Contrat</th>
                      <th className="px-6 py-4 font-semibold">Commercial</th>
                      <th className="px-6 py-4 font-semibold">Montant</th>
                      <th className="px-6 py-4 font-semibold">Statut</th>
                      <th className="px-6 py-4 font-semibold">Date</th>
                      <th className="px-6 py-4 font-semibold">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/10">
                    {ventes.map((v) => (
                      <tr key={v.id} className="transition hover:bg-white/5">
                        <td className="px-6 py-4 text-sm text-slate-300">
                          {typeof v.contrat === "object"
                            ? v.contrat?.titre || `Contrat #${v.contrat?.id}`
                            : v.contrat || "—"}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {typeof v.commercial === "object"
                            ? `${v.commercial?.first_name || ""} ${v.commercial?.last_name || ""}`.trim() ||
                              v.commercial?.username ||
                              `Commercial #${v.commercial?.id}`
                            : v.commercial || "—"}
                        </td>

                        <td className="px-6 py-4">
                          <span className="font-semibold text-white">
                            {(Number(v.montant) || 0).toLocaleString()} FCFA
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusClasses(
                              v.statut
                            )}`}
                          >
                            {v.statut || "Non défini"}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {v.date_vente || "—"}
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() =>
                                navigate(`/ventes/${v.id}/edit`, {
                                  state: { vente: v },
                                })
                              }
                              className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-400 hover:bg-cyan-400/10"
                            >
                              Modifier
                            </button>

                            <button
                              onClick={() => navigate(`/ventes/${v.id}`)}
                              className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-emerald-400 hover:bg-emerald-400/10"
                            >
                              Voir
                            </button>

                            <button
                              onClick={() => handleDelete(v.id)}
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