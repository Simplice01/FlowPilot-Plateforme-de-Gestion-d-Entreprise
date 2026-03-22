import { useEffect, useState } from "react";
import {
  getNotifications,
  markNotificationAsRead,
  deleteNotification,
} from "../api/notificationService";
import Navbar from "../components/Navbar";

export default function NotificationsList() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const data = await getNotifications();
      setNotifications(data);
    } catch (err) {
      console.error(err);
      alert("Erreur lors du chargement des notifications");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleRead = async (id) => {
    try {
      await markNotificationAsRead(id);
      loadNotifications();
    } catch (err) {
      console.error(err);
      alert("Impossible de marquer la notification comme lue");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cette notification ?")) return;

    try {
      await deleteNotification(id);
      loadNotifications();
    } catch (err) {
      console.error(err);
      alert("Impossible de supprimer cette notification");
    }
  };

  const unreadCount = notifications.filter((n) => !n.is_read).length;
  const readCount = notifications.filter((n) => n.is_read).length;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          {/* Header */}
          <div className="mb-8 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
              Module notifications
            </p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              Notifications
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Consultez les alertes et messages internes, suivez leur statut et
              intervenez rapidement sur les notifications non lues.
            </p>
          </div>

          {/* Summary cards */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Total notifications</p>
              <p className="mt-3 text-3xl font-bold text-cyan-300">
                {notifications.length}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Non lues</p>
              <p className="mt-3 text-3xl font-bold text-amber-300">
                {unreadCount}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Lues</p>
              <p className="mt-3 text-3xl font-bold text-emerald-300">
                {readCount}
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl shadow-black/20">
            <div className="border-b border-white/10 px-6 py-5">
              <h2 className="text-xl font-semibold">Liste des notifications</h2>
              <p className="mt-1 text-sm text-slate-400">
                Gérez les messages reçus et gardez une vue claire sur les alertes importantes.
              </p>
            </div>

            {loading ? (
              <div className="px-6 py-10 text-sm text-slate-400">
                Chargement des notifications...
              </div>
            ) : notifications.length === 0 ? (
              <div className="px-6 py-10">
                <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/40 p-8 text-center">
                  <h3 className="text-lg font-semibold text-white">
                    Aucune notification
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">
                    Il n’y a actuellement aucun message à afficher.
                  </p>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-left">
                  <thead className="bg-slate-900/60 text-sm text-slate-300">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Message</th>
                      <th className="px-6 py-4 font-semibold">Statut</th>
                      <th className="px-6 py-4 font-semibold">Date</th>
                      <th className="px-6 py-4 font-semibold">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-white/10">
                    {notifications.map((n) => (
                      <tr
                        key={n.id}
                        className={`transition hover:bg-white/5 ${
                          !n.is_read ? "bg-white/[0.03]" : ""
                        }`}
                      >
                        <td className="px-6 py-4">
                          <div className="max-w-xl text-sm leading-7 text-white">
                            {n.message}
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                              n.is_read
                                ? "border border-emerald-400/20 bg-emerald-400/15 text-emerald-300"
                                : "border border-amber-400/20 bg-amber-400/15 text-amber-300"
                            }`}
                          >
                            {n.is_read ? "Lue" : "Non lue"}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-300">
                          {new Date(n.created_at).toLocaleString()}
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            {!n.is_read && (
                              <button
                                onClick={() => handleRead(n.id)}
                                className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-400 hover:bg-cyan-400/10"
                              >
                                Marquer comme lue
                              </button>
                            )}

                            <button
                              onClick={() => handleDelete(n.id)}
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