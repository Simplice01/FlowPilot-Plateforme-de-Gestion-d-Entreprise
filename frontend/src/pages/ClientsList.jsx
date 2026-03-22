import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getClients, deleteClient } from "../api/clientService";
import { useAuth } from "../auth/AuthContext";
import Navbar from "../components/Navbar";

export default function ClientsList() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      setLoading(true);
      const data = await getClients();
      setClients(data);
    } catch (error) {
      console.error("Erreur lors du chargement des clients :", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce client ?")) return;

    try {
      await deleteClient(id);
      loadClients();
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
      alert("Impossible de supprimer ce client");
    }
  };

  const getStatusClasses = (status) => {
    switch ((status || "").toLowerCase()) {
      case "actif":
        return "bg-emerald-400/15 text-emerald-300 border border-emerald-400/20";
      case "inactif":
        return "bg-slate-400/15 text-slate-300 border border-slate-400/20";
      case "en attente":
        return "bg-amber-400/15 text-amber-300 border border-amber-400/20";
      default:
        return "bg-cyan-400/15 text-cyan-300 border border-cyan-400/20";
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
                Module clients
              </p>
              <h1 className="mt-2 text-3xl font-bold md:text-4xl">Clients</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                Consultez, modifiez et gérez vos clients depuis une seule interface.
              </p>
            </div>

            <Link
              to="/clients/new"
              className="inline-flex items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              + Nouveau client
            </Link>
          </div>

          {/* Stats */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Total clients</p>
              <p className="mt-3 text-3xl font-bold text-cyan-300">{clients.length}</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Rôle connecté</p>
              <p className="mt-3 text-lg font-semibold capitalize text-white">
                {user?.role || "Non défini"}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Gestion</p>
              <p className="mt-3 text-lg font-semibold text-white">
                Base clients centralisée
              </p>
            </div>
          </div>

          {/* Table card */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl shadow-black/20">
            <div className="border-b border-white/10 px-6 py-5">
              <h2 className="text-xl font-semibold">Liste des clients</h2>
              <p className="mt-1 text-sm text-slate-400">
                Suivi des informations principales et accès rapide aux actions.
              </p>
            </div>

            {loading ? (
              <div className="px-6 py-10 text-sm text-slate-400">
                Chargement des clients...
              </div>
            ) : clients.length === 0 ? (
              <div className="px-6 py-10">
                <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/40 p-8 text-center">
                  <h3 className="text-lg font-semibold text-white">
                    Aucun client enregistré
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Commence par créer un premier client pour alimenter la base.
                  </p>
                  <Link
                    to="/clients/new"
                    className="mt-5 inline-flex rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                  >
                    Créer un client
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
                    {clients.map((c) => (
                      <tr
                        key={c.id}
                        className="transition hover:bg-white/5"
                      >
                        <td className="px-6 py-4">
                          <div className="font-medium text-white">
                            {c.first_name} {c.last_name}
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {c.email}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {c.phone}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStatusClasses(
                              c.statut
                            )}`}
                          >
                            {c.statut || "Non défini"}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() =>
                                navigate(`/clients/${c.id}/edit`, {
                                  state: { client: c },
                                })
                              }
                              className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-400 hover:bg-cyan-400/10"
                            >
                              Modifier
                            </button>

                            {user?.role !== "commercial" && (
                              <button
                                onClick={() => handleDelete(c.id)}
                                className="rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-400"
                              >
                                Supprimer
                              </button>
                            )}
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