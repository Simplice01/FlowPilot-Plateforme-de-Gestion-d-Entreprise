import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRapportById } from "../api/rapportService";
import Navbar from "../components/Navbar";

export default function RapportDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rapport, setRapport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRapport();
  }, [id]);

  const loadRapport = async () => {
    try {
      setLoading(true);
      const data = await getRapportById(id);
      setRapport(data);
    } catch (err) {
      console.error(err);
      alert("Rapport introuvable ou accès refusé");
      navigate("/rapports", { replace: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-10">
          {/* Header */}
          <div className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
              Module rapports
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              Détail du rapport
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Consultez les informations détaillées du rapport ainsi que son contenu
              complet depuis une interface claire et lisible.
            </p>
          </div>

          {loading ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-sm text-slate-400 shadow-xl shadow-black/20">
              Chargement du rapport...
            </div>
          ) : !rapport ? null : (
            <>
              {/* Main title card */}
              <div className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20">
                <h2 className="text-2xl font-bold md:text-3xl">
                  {rapport.titre}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Visualisez les métadonnées du rapport et analysez son contenu
                  de manière structurée.
                </p>
              </div>

              {/* Metadata */}
              <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20">
                  <p className="text-sm text-slate-400">Type</p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    {rapport.type || "—"}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20">
                  <p className="text-sm text-slate-400">Date début</p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    {rapport.date_debut || "—"}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20">
                  <p className="text-sm text-slate-400">Date fin</p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    {rapport.date_fin || "—"}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20">
                  <p className="text-sm text-slate-400">Créé le</p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    {rapport.date_creation || "—"}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="rounded-3xl border border-white/10 bg-white/5 shadow-xl shadow-black/20">
                <div className="border-b border-white/10 px-6 py-5">
                  <h3 className="text-xl font-semibold">Contenu du rapport</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Texte complet généré ou enregistré pour ce rapport.
                  </p>
                </div>

                <div className="p-6">
                  <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-5">
                    <pre className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-200">
                      {rapport.contenu || "Aucun contenu disponible."}
                    </pre>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      onClick={() => navigate("/rapports")}
                      className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-400/10"
                    >
                      Retour aux rapports
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}