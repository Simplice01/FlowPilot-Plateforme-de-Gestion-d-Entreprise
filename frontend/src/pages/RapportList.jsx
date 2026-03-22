import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getRapports } from "../api/rapportService";
import Navbar from "../components/Navbar";

export default function RapportList() {
  const [rapports, setRapports] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadRapports();
  }, []);

  const loadRapports = async () => {
    try {
      setLoading(true);
      const data = await getRapports();
      setRapports(data);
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

  const getTypeClasses = (type) => {
    switch ((type || "").toLowerCase()) {
      case "vente":
        return "bg-cyan-400/15 text-cyan-300 border border-cyan-400/20";
      case "client":
        return "bg-emerald-400/15 text-emerald-300 border border-emerald-400/20";
      case "prospect":
        return "bg-amber-400/15 text-amber-300 border border-amber-400/20";
      case "activite":
        return "bg-violet-400/15 text-violet-300 border border-violet-400/20";
      default:
        return "bg-slate-400/15 text-slate-300 border border-slate-400/20";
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
                Module rapports
              </p>
              <h1 className="mt-2 text-3xl font-bold md:text-4xl">Rapports</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                Consultez les rapports générés, suivez les périodes couvertes et
                accédez rapidement au détail de chaque analyse.
              </p>
            </div>

            <Link
              to="/rapports/generer"
              className="inline-flex items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              + Générer un rapport
            </Link>
          </div>

          {/* Summary cards */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Total rapports</p>
              <p className="mt-3 text-3xl font-bold text-cyan-300">
                {rapports.length}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Rapports ventes</p>
              <p className="mt-3 text-3xl font-bold text-white">
                {rapports.filter((r) => (r.type || "").toLowerCase() === "vente").length}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Rapports clients</p>
              <p className="mt-3 text-3xl font-bold text-white">
                {rapports.filter((r) => (r.type || "").toLowerCase() === "client").length}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Rapports prospects</p>
              <p className="mt-3 text-3xl font-bold text-white">
                {rapports.filter((r) => (r.type || "").toLowerCase() === "prospect").length}
              </p>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl shadow-black/20">
            <div className="border-b border-white/10 px-6 py-5">
              <h2 className="text-xl font-semibold">Liste des rapports</h2>
              <p className="mt-1 text-sm text-slate-400">
                Accédez aux rapports disponibles et consultez leur détail.
              </p>
            </div>

            {loading ? (
              <div className="px-6 py-10 text-sm text-slate-400">
                Chargement des rapports...
              </div>
            ) : rapports.length === 0 ? (
              <div className="px-6 py-10">
                <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/40 p-8 text-center">
                  <h3 className="text-lg font-semibold text-white">
                    Aucun rapport disponible
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Commence par générer un premier rapport pour alimenter ce module.
                  </p>
                  <Link
                    to="/rapports/generer"
                    className="mt-5 inline-flex rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                  >
                    Générer un rapport
                  </Link>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-left">
                  <thead className="bg-slate-900/60 text-sm text-slate-300">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Titre</th>
                      <th className="px-6 py-4 font-semibold">Type</th>
                      <th className="px-6 py-4 font-semibold">Période</th>
                      <th className="px-6 py-4 font-semibold">Auteur</th>
                      <th className="px-6 py-4 font-semibold">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/10">
                    {rapports.map((r) => (
                      <tr key={r.id} className="transition hover:bg-white/5">
                        <td className="px-6 py-4">
                          <div className="font-medium text-white">{r.titre}</div>
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getTypeClasses(
                              r.type
                            )}`}
                          >
                            {r.type || "Non défini"}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {r.date_debut} → {r.date_fin}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {r.auteur_username || "-"}
                        </td>

                        <td className="px-6 py-4">
                          <Link
                            to={`/rapports/${r.id}`}
                            className="inline-flex rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-400 hover:bg-cyan-400/10"
                          >
                            Voir
                          </Link>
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