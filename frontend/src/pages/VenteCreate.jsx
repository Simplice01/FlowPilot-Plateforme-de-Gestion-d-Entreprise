import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createVente } from "../api/venteService";
import { getContrats } from "../api/contratService";
import { getCommerciaux } from "../api/userService";
import Navbar from "../components/Navbar";

export default function VenteCreate() {
  const navigate = useNavigate();

  const [contrats, setContrats] = useState([]);
  const [commerciaux, setCommerciaux] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    contrat: "",
    commercial: "",
    montant: "",
    statut: "impaye",
    date_vente: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoadingData(true);

      const [contratsData, commerciauxData] = await Promise.all([
        getContrats(),
        getCommerciaux(),
      ]);

      setContrats(contratsData);
      setCommerciaux(commerciauxData);
    } catch (error) {
      console.error(error);
      alert("Erreur lors du chargement des données");
    } finally {
      setLoadingData(false);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await createVente(formData);
      navigate("/ventes", { replace: true });
    } catch (err) {
      console.error(err);

      if (err.response?.status === 400) {
        alert("Veuillez remplir tous les champs requis");
      } else if (err.response?.status === 403) {
        alert("Accès refusé");
        navigate("/prospects");
      } else {
        alert("Erreur lors de la création");
      }
    } finally {
      setIsSubmitting(false);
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
              Module ventes
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              Nouvelle vente
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Enregistrez une nouvelle vente en l’associant à un contrat et à un
              commercial pour garder un suivi clair du chiffre d’affaires et des paiements.
            </p>
          </div>

          {/* Form card */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 md:p-8">
            {loadingData ? (
              <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6 text-sm text-slate-400">
                Chargement des contrats et des commerciaux...
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Contrat
                    </label>
                    <select
                      name="contrat"
                      value={formData.contrat}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    >
                      <option value="">-- Sélectionner un contrat --</option>
                      {contrats.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.titre || `Contrat #${c.id}`}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Commercial
                    </label>
                    <select
                      name="commercial"
                      value={formData.commercial}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    >
                      <option value="">-- Sélectionner un commercial --</option>
                      {commerciaux.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.first_name || u.last_name
                            ? `${u.first_name || ""} ${u.last_name || ""}`.trim()
                            : u.username}
                        </option>
                      ))}
                    </select>
                  </div>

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

                  <div className="md:col-span-2">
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
                    Une vente bien enregistrée permet un meilleur suivi des revenus,
                    des commerciaux impliqués et de l’état des paiements.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "Création..." : "Créer la vente"}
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
            )}
          </div>
        </div>
      </div>
    </>
  );
}