import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { updateContrat } from "../api/contratService";
import Navbar from "../components/Navbar";

export default function ContratEdit() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const contrat = state?.contrat;

  useEffect(() => {
    if (!contrat) {
      navigate("/contrats");
    }
  }, [contrat, navigate]);

  const [formData, setFormData] = useState({
    titre: contrat?.titre || "",
    statut: contrat?.statut || "attente",
    montant: contrat?.montant || "",
    description: contrat?.description || "",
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
      await updateContrat(id, formData);
      navigate("/contrats");
    } catch (error) {
      console.error(error);
      alert("Erreur lors de la mise à jour du contrat");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!contrat) return null;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-4xl px-6 py-10">
          {/* Header */}
          <div className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
              Module contrats
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              Modifier le contrat
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Mettez à jour les informations essentielles du contrat pour garder
              un suivi clair, propre et exploitable dans la plateforme.
            </p>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Titre du contrat
                </label>
                <input
                  type="text"
                  name="titre"
                  value={formData.titre}
                  onChange={handleChange}
                  placeholder="Titre du contrat"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">
                    Montant
                  </label>
                  <input
                    type="number"
                    name="montant"
                    value={formData.montant}
                    onChange={handleChange}
                    placeholder="Ex: 250000"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">
                    Statut
                  </label>
                  <select
                    name="statut"
                    value={formData.statut}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  >
                    <option value="attente">En attente</option>
                    <option value="signe">Signé</option>
                    <option value="annule">Annulé</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Ajoutez des précisions sur ce contrat..."
                  className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                />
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
                  onClick={() => navigate("/contrats")}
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