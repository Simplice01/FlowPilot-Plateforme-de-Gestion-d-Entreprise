import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { updateVente } from "../api/venteService";
import Navbar from "../components/Navbar";

export default function VenteEdit() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const vente = state?.vente;

  useEffect(() => {
    if (!vente) {
      navigate("/ventes", { replace: true });
    }
  }, [vente, navigate]);

  const [formData, setFormData] = useState({
    montant: vente?.montant || "",
    statut: vente?.statut || "impaye",
    date_vente: vente?.date_vente || "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) =>
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await updateVente(id, formData);
      navigate("/ventes", { replace: true });
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la mise à jour de la vente");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!vente) return null;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-4xl px-6 py-10">
          {/* Header */}
          <div className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
              Module ventes
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              Modifier la vente
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Mettez à jour les informations essentielles de la vente pour garder
              un suivi financier clair, cohérent et exploitable.
            </p>
          </div>

          {/* Form card */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Montant
                </label>
                <input
                  type="number"
                  name="montant"
                  value={formData.montant}
                  onChange={handleChange}
                  required
                  placeholder="Ex: 250000"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">
                    Date de vente
                  </label>
                  <input
                    type="date"
                    name="date_vente"
                    value={formData.date_vente}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">
                    Statut de paiement
                  </label>
                  <select
                    name="statut"
                    value={formData.statut}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  >
                    <option value="impaye">Impayé</option>
                    <option value="paye">Payé</option>
                  </select>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                <p className="text-sm text-slate-400">
                  Une vente mal mise à jour fausse vite les indicateurs de chiffre
                  d’affaires et le suivi des paiements. Sois rigoureux.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Enregistrement..." : "Enregistrer"}
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/ventes")}
                  className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-400/10"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}