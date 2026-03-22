import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTache } from "../api/tacheService";
import { getCommerciaux } from "../api/userService";
import Navbar from "../components/Navbar";

export default function TacheCreate() {
  const navigate = useNavigate();
  const [commerciaux, setCommerciaux] = useState([]);
  const [loadingCommerciaux, setLoadingCommerciaux] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    priorite: "moyenne",
    deadline: "",
    statut: "a faire",
    commercial: "",
  });

  useEffect(() => {
    loadCommerciaux();
  }, []);

  const loadCommerciaux = async () => {
    try {
      setLoadingCommerciaux(true);
      const data = await getCommerciaux();
      setCommerciaux(data);
    } catch (err) {
      console.error(err);
      alert("Erreur lors du chargement des commerciaux");
    } finally {
      setLoadingCommerciaux(false);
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
      await createTache(formData);
      navigate("/taches", { replace: true });
    } catch (err) {
      console.error(err);

      if (err.response?.status === 400) {
        alert("Veuillez sélectionner un commercial.");
      } else if (err.response?.status === 403) {
        alert("Accès refusé");
        navigate("/prospects", { replace: true });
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
              Module tâches
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              Nouvelle tâche
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Créez une nouvelle tâche, assignez-la à un commercial et définissez
              sa priorité, son échéance et son statut pour un meilleur suivi opérationnel.
            </p>
          </div>

          {/* Form card */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 md:p-8">
            {loadingCommerciaux ? (
              <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-6 text-sm text-slate-400">
                Chargement des commerciaux...
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">
                    Titre
                  </label>
                  <input
                    type="text"
                    name="titre"
                    value={formData.titre}
                    onChange={handleChange}
                    required
                    placeholder="Ex: Relancer le client après devis"
                    className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Ajoutez des détails utiles pour l’exécution de la tâche..."
                    className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>

                <div className="grid gap-6 md:grid-cols-2">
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
                      <option value="">-- Choisir un commercial --</option>
                      {commerciaux.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.first_name || c.last_name
                            ? `${c.first_name || ""} ${c.last_name || ""}`.trim()
                            : c.username}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Deadline
                    </label>
                    <input
                      type="date"
                      name="deadline"
                      value={formData.deadline}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Priorité
                    </label>
                    <select
                      name="priorite"
                      value={formData.priorite}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                    >
                      <option value="basse">Basse</option>
                      <option value="moyenne">Moyenne</option>
                      <option value="haute">Haute</option>
                    </select>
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
                      <option value="a faire">À faire</option>
                      <option value="en cours">En cours</option>
                      <option value="termine">Terminé</option>
                    </select>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-slate-900/40 p-4">
                  <p className="text-sm text-slate-400">
                    Une tâche bien assignée avec une priorité et une échéance claires
                    améliore nettement le suivi de l’équipe.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? "Création..." : "Créer la tâche"}
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/taches")}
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