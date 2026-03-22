import { useEffect, useState } from "react";
import { getProspects, convertProspect } from "../api/prospectService";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function ProspectsList() {
  const [prospects, setProspects] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadProspects();
  }, []);

  const loadProspects = async () => {
    try {
      setLoading(true);
      const data = await getProspects();
      setProspects(data);
    } catch (err) {
      console.error(err);
      alert("Erreur lors du chargement des prospects");
    } finally {
      setLoading(false);
    }
  };

  const handleConvert = async (id) => {
    const confirmed = window.confirm(
      "Convertir ce prospect en client ? Cette action est irréversible."
    );

    if (!confirmed) return;

    try {
      await convertProspect(id);
      await loadProspects();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la conversion");
    }
  };

  const getStatusClasses = (status) => {
    switch ((status || "").toLowerCase()) {
      case "nouveau":
        return "bg-cyan-400/15 text-cyan-300 border border-cyan-400/20";
      case "en cours":
        return "bg-amber-400/15 text-amber-300 border border-amber-400/20";
      case "converti":
        return "bg-emerald-400/15 text-emerald-300 border border-emerald-400/20";
      default:
        return "bg-slate-400/15 text-slate-300 border border-slate-400/20";
    }
  };

  const convertedCount = prospects.filter(
    (p) => (p.statut || "").toLowerCase() === "converti"
  ).length;

  const activeCount = prospects.filter(
    (p) => (p.statut || "").toLowerCase() !== "converti"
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
                Module prospects
              </p>
              <h1 className="mt-2 text-3xl font-bold md:text-4xl">Prospects</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                Suivez les opportunités commerciales, mettez à jour les prospects
                et convertissez-les en clients quand ils sont prêts.
              </p>
            </div>

            <Link
              to="/prospects/new"
              className="inline-flex items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              + Nouveau prospect
            </Link>
          </div>

          {/* Summary */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Total prospects</p>
              <p className="mt-3 text-3xl font-bold text-cyan-300">
                {prospects.length}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">À traiter</p>
              <p className="mt-3 text-3xl font-bold text-amber-300">
                {activeCount}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Convertis</p>
              <p className="mt-3 text-3xl font-bold text-emerald-300">
                {convertedCount}
              </p>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl shadow-black/20">
            <div className="border-b border-white/10 px-6 py-5">
              <h2 className="text-xl font-semibold">Liste des prospects</h2>
              <p className="mt-1 text-sm text-slate-400">
                Gérez rapidement les contacts entrants et faites avancer votre pipeline.
              </p>
            </div>

            {loading ? (
              <div className="px-6 py-10 text-sm text-slate-400">
                Chargement des prospects...
              </div>
            ) : prospects.length === 0 ? (
              <div className="px-6 py-10">
                <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/40 p-8 text-center">
                  <h3 className="text-lg font-semibold text-white">
                    Aucun prospect enregistré
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Commence par créer un premier prospect pour alimenter ton pipeline.
                  </p>
                  <Link
                    to="/prospects/new"
                    className="mt-5 inline-flex rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                  >
                    Créer un prospect
                  </Link>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-left">
                  <thead className="bg-slate-900/60 text-sm text-slate-300">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Nom</th>
                      <th className="px-6 py-4 font-semibold">Email</th>
                      <th className="px-6 py-4 font-semibold">Téléphone</th>
                      <th className="px-6 py-4 font-semibold">Statut</th>
                      <th className="px-6 py-4 font-semibold">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/10">
                    {prospects.map((p) => (
                      <tr key={p.id} className="transition hover:bg-white/5">
                        <td className="px-6 py-4">
                          <div className="font-medium text-white">
                            {p.first_name} {p.last_name}
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {p.email}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {p.phone}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusClasses(
                              p.statut
                            )}`}
                          >
                            {p.statut || "Non défini"}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          {p.statut !== "converti" ? (
                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() => handleConvert(p.id)}
                                className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-emerald-400 hover:bg-emerald-400/10"
                              >
                                Convertir
                              </button>

                              <button
                                onClick={() => navigate(`/prospects/${p.id}/edit`)}
                                className="rounded-xl bg-cyan-400 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-300"
                              >
                                Modifier
                              </button>
                            </div>
                          ) : (
                            <span className="text-sm text-slate-500">
                              Déjà converti
                            </span>
                          )}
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