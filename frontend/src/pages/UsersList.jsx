import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getUsers, deleteUser } from "../api/userService";
import Navbar from "../components/Navbar";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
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

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cet utilisateur ?")) return;

    try {
      await deleteUser(id);
      loadUsers();
    } catch (err) {
      console.error(err);
      if (err.response?.status === 403) {
        alert("Accès refusé");
        navigate("/prospects", { replace: true });
      } else {
        alert("Erreur lors de la suppression");
      }
    }
  };

  const getRoleClasses = (role) => {
    switch ((role || "").toLowerCase()) {
      case "admin":
        return "bg-red-400/15 text-red-300 border border-red-400/20";
      case "manager":
        return "bg-amber-400/15 text-amber-300 border border-amber-400/20";
      case "commercial":
        return "bg-cyan-400/15 text-cyan-300 border border-cyan-400/20";
      default:
        return "bg-slate-400/15 text-slate-300 border border-slate-400/20";
    }
  };

  const adminCount = users.filter(
    (u) => (u.role || "").toLowerCase() === "admin"
  ).length;

  const managerCount = users.filter(
    (u) => (u.role || "").toLowerCase() === "manager"
  ).length;

  const commercialCount = users.filter(
    (u) => (u.role || "").toLowerCase() === "commercial"
  ).length;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
                Module utilisateurs
              </p>
              <h1 className="mt-2 text-3xl font-bold md:text-4xl">
                Utilisateurs
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                Gérez les comptes utilisateurs, leurs rôles et les actions
                d’administration depuis une seule interface.
              </p>
            </div>

            <Link
              to="/users/new"
              className="inline-flex items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              + Nouvel utilisateur
            </Link>
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Total utilisateurs</p>
              <p className="mt-3 text-3xl font-bold text-cyan-300">
                {users.length}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Admins</p>
              <p className="mt-3 text-3xl font-bold text-red-300">
                {adminCount}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Managers</p>
              <p className="mt-3 text-3xl font-bold text-amber-300">
                {managerCount}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Commerciaux</p>
              <p className="mt-3 text-3xl font-bold text-cyan-300">
                {commercialCount}
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl shadow-black/20">
            <div className="border-b border-white/10 px-6 py-5">
              <h2 className="text-xl font-semibold">Liste des utilisateurs</h2>
              <p className="mt-1 text-sm text-slate-400">
                Modifiez les informations des comptes ou supprimez-les selon vos
                droits d’administration.
              </p>
            </div>

            {loading ? (
              <div className="px-6 py-10 text-sm text-slate-400">
                Chargement des utilisateurs...
              </div>
            ) : users.length === 0 ? (
              <div className="px-6 py-10">
                <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/40 p-8 text-center">
                  <h3 className="text-lg font-semibold text-white">
                    Aucun utilisateur disponible
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Commence par créer un premier compte utilisateur.
                  </p>
                  <Link
                    to="/users/new"
                    className="mt-5 inline-flex rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                  >
                    Créer un utilisateur
                  </Link>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-left">
                  <thead className="bg-slate-900/60 text-sm text-slate-300">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Nom d’utilisateur</th>
                      <th className="px-6 py-4 font-semibold">Email</th>
                      <th className="px-6 py-4 font-semibold">Rôle</th>
                      <th className="px-6 py-4 font-semibold">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/10">
                    {users.map((u) => (
                      <tr key={u.id} className="transition hover:bg-white/5">
                        <td className="px-6 py-4">
                          <div className="font-medium text-white">
                            {u.username}
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {u.email}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize ${getRoleClasses(
                              u.role
                            )}`}
                          >
                            {u.role || "Non défini"}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() =>
                                navigate(`/users/${u.id}/edit`, {
                                  state: { user: u },
                                })
                              }
                              className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-400 hover:bg-cyan-400/10"
                            >
                              Modifier
                            </button>

                            <button
                              onClick={() => handleDelete(u.id)}
                              className="rounded-xl bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-400"
                            >
                              Supprimer
                            </button>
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