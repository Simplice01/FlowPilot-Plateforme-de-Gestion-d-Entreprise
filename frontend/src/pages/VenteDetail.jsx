import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getVenteById } from "../api/venteService";
import Navbar from "../components/Navbar";

export default function VenteDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vente, setVente] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadVente();
  }, [id]);

  const loadVente = async () => {
    try {
      setLoading(true);
      const data = await getVenteById(id);
      setVente(data);
    } catch (error) {
      console.error(error);
      alert("Vente introuvable");
      navigate("/ventes");
    } finally {
      setLoading(false);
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

  const contratLabel =
    typeof vente?.contrat === "object"
      ? vente.contrat?.titre || `Contrat #${vente.contrat?.id}`
      : vente?.contrat || "—";

  const commercialLabel =
    typeof vente?.commercial === "object"
      ? `${vente.commercial?.first_name || ""} ${vente.commercial?.last_name || ""}`.trim() ||
        vente.commercial?.username ||
        `Commercial #${vente.commercial?.id}`
      : vente?.commercial || "—";

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-5xl px-6 py-10">
          {/* Header */}
          <div className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
              Module ventes
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              Détail de la vente
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Consultez les informations complètes de la vente, son statut de paiement,
              le contrat associé et le commercial responsable.
            </p>
          </div>

          {loading ? (
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-sm text-slate-400 shadow-xl shadow-black/20">
              Chargement de la vente...
            </div>
          ) : !vente ? null : (
            <>
              {/* Summary cards */}
              <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20">
                  <p className="text-sm text-slate-400">Montant</p>
                  <p className="mt-3 text-2xl font-bold text-cyan-300">
                    {vente.montant} FCFA
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20">
                  <p className="text-sm text-slate-400">Statut</p>
                  <div className="mt-3">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusClasses(
                        vente.statut
                      )}`}
                    >
                      {vente.statut || "Non défini"}
                    </span>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20">
                  <p className="text-sm text-slate-400">Date de vente</p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    {vente.date_vente || "—"}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20">
                  <p className="text-sm text-slate-400">Commercial</p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    {commercialLabel}
                  </p>
                </div>
              </div>

              {/* Detail card */}
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 md:p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold">Informations de la vente</h2>
                  <p className="mt-2 text-sm text-slate-400">
                    Vue détaillée des informations métier associées à cette vente.
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                    <p className="text-sm text-slate-400">Contrat</p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      {contratLabel}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                    <p className="text-sm text-slate-400">Commercial</p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      {commercialLabel}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                    <p className="text-sm text-slate-400">Montant</p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      {vente.montant} FCFA
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5">
                    <p className="text-sm text-slate-400">Statut</p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      {vente.statut || "—"}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-5 md:col-span-2">
                    <p className="text-sm text-slate-400">Date de vente</p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      {vente.date_vente || "—"}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    onClick={() => navigate("/ventes")}
                    className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-400/10"
                  >
                    Retour aux ventes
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