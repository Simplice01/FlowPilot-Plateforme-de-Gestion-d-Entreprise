import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createContrat } from "../api/contratService";
import { getClients } from "../api/clientService";
import { getCommerciaux } from "../api/userService";
import Navbar from "../components/Navbar";

export default function ContratCreate() {
  const navigate = useNavigate();

  const [clients, setClients] = useState([]);
  const [commerciaux, setCommerciaux] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    titre: "",
    client: "",
    commercial: "",
    montant: "",
    statut: "attente",
    description: "",
    date_signature: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoadingData(true);
      const [clientsData, commerciauxData] = await Promise.all([
        getClients(),
        getCommerciaux(),
      ]);
      setClients(clientsData);
      setCommerciaux(commerciauxData);
    } catch (err) {
      console.error(err);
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
      await createContrat(formData);
      navigate("/contrats", { replace: true });
    } catch (err) {
      console.error(err);

      if (err.response?.status === 400) {
        alert("Veuillez remplir correctement tous les champs obligatoires.");
      } else if (err.response?.status === 403) {
        alert("Accès refusé.");
        navigate("/prospects");
      } else {
        alert("Erreur lors de la création du contrat.");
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
              Module contrats
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              Nouveau contrat
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Créez un nouveau contrat en le reliant à un client et à un commercial.
              Renseignez les informations essentielles pour assurer un suivi propre
              et exploitable dans la plateforme.
            </p>
          </div>

          {/* Form Card */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 md:p-8">
            {loadingData ? (
              <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6 text-sm text-slate-400">
                Chargement des clients et des commerciaux...
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Titre du contrat
                    </label>
                    <input
                      type="text"
                      name="titre"
                      value={formData.titre}
                      onChange={handleChange}
                      required
                      placeholder="Ex: Contrat de prestation annuelle"
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Client
                    </label>
                    <select
                      name="client"
                      value={formData.client}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    >
                      <option value="">-- Sélectionner un client --</option>
                      {clients.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.first_name || c.last_name
                            ? `${c.first_name || ""} ${c.last_name || ""}`.trim()
                            : c.nom || `Client #${c.id}`}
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
                      Date de signature
                    </label>
                    <input
                      type="date"
                      name="date_signature"
                      value={formData.date_signature}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    />
                  </div>

                  <div className="md:col-span-2">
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

                  <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Ajoutez des précisions sur le contrat..."
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3 pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "Création..." : "Créer le contrat"}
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
            )}
          </div>
        </div>
      </div>
    </>
  );
}