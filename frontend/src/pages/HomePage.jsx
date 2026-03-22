import { Link } from "react-router-dom";

const features = [
  {
    title: "Gestion des prospects",
    description:
      "Ajoutez, suivez et convertissez vos prospects avec un pipeline commercial clair. Chaque prospect peut être attribué à un commercial avec un suivi précis des statuts.",
    points: ["Ajout rapide", "Attribution par commercial", "Statuts : nouveau, en cours, converti"],
  },
  {
    title: "Gestion des clients",
    description:
      "Centralisez les fiches clients, l’historique des interactions et les responsables commerciaux pour garder une vision complète de votre portefeuille.",
    points: ["Fiches détaillées", "Historique d’échanges", "Assignation par commercial"],
  },
  {
    title: "Gestion des contrats",
    description:
      "Créez, mettez à jour et archivez vos contrats avec un suivi des dates importantes pour éviter les oublis et mieux gérer les renouvellements.",
    points: ["Création et édition", "Archivage", "Suivi des signatures et renouvellements"],
  },
  {
    title: "Gestion des ventes",
    description:
      "Enregistrez vos ventes, suivez le chiffre d’affaires et visualisez les performances de votre activité depuis un tableau de bord clair.",
    points: ["Suivi du CA", "Performance commerciale", "Vision centralisée des ventes"],
  },
  {
    title: "Tâches et productivité",
    description:
      "Organisez le travail de votre équipe avec des tâches assignées, des statuts d’avancement et des notifications internes.",
    points: ["Tâches assignables", "À faire / en cours / terminé", "Notifications internes"],
  },
  {
    title: "Rapports & statistiques",
    description:
      "Mesurez votre croissance grâce à des indicateurs utiles : taux de conversion, classement des commerciaux et meilleurs clients.",
    points: ["KPI commerciaux", "Taux de conversion", "Classement clients/commerciaux"],
  },
];

const roles = [
  {
    title: "Admin",
    description: "Pilote l’ensemble de la plateforme, gère les utilisateurs, les accès et les paramètres globaux.",
  },
  {
    title: "Manager",
    description: "Supervise l’activité commerciale, suit les performances des équipes et contrôle les opérations.",
  },
  {
    title: "Commercial",
    description: "Travaille sur les prospects, les clients, les ventes et les tâches qui lui sont assignées.",
  },
];

const stats = [
  { value: "360°", label: "Vision complète de l’activité" },
  { value: "3", label: "Rôles utilisateurs sécurisés" },
  { value: "6+", label: "Modules métier intégrés" },
  { value: "100%", label: "Architecture API-ready" },
];

const techStack = [
  "Django",
  "Django REST Framework",
  "SimpleJWT",
  "SQLite / MySQL",
  "React.js",
  "TailwindCSS",
  "React Router",
  "Axios",
  "Postman",
  "Git & GitHub",
  "VSCode",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Flow<span className="text-cyan-400">Pilot</span>
            </h1>
            <p className="text-xs text-slate-400">CRM & Gestion d’Entreprise pour Startups</p>
          </div>

          <nav className="hidden gap-6 md:flex">
            <a href="#fonctionnalites" className="text-sm text-slate-300 transition hover:text-white">
              Fonctionnalités
            </a>
            <a href="#modules" className="text-sm text-slate-300 transition hover:text-white">
              Modules
            </a>
            <a href="#securite" className="text-sm text-slate-300 transition hover:text-white">
              Sécurité
            </a>
            <a href="#technologies" className="text-sm text-slate-300 transition hover:text-white">
              Technologies
            </a>
          </nav>

          <div className="flex gap-3">
            <Link
              to="/login"
              className="rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-cyan-400 hover:text-white"
            >
              Connexion
            </Link>
            <Link
              to="/dashboard"
              className="rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Voir la démo
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.18),transparent_30%),radial-gradient(circle_at_left,rgba(59,130,246,0.14),transparent_25%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-300">
              Plateforme SaaS de gestion commerciale
            </span>

            <h2 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">
              Centralisez vos prospects, clients, ventes et opérations dans une seule plateforme.
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              FlowPilot est une application web moderne conçue pour les startups et petites entreprises
              qui veulent structurer leur activité commerciale, améliorer leur productivité et suivre
              leur croissance avec une architecture professionnelle basée sur Django REST et React.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/dashboard"
                className="rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                Explorer la plateforme
              </Link>
              <a
                href="#fonctionnalites"
                className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400"
              >
                Découvrir les fonctionnalités
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl font-bold text-cyan-300">{stat.value}</div>
                  <div className="mt-1 text-sm text-slate-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl shadow-cyan-950/30 backdrop-blur">
              <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Dashboard FlowPilot</p>
                    <h3 className="text-xl font-bold">Vue globale de l’activité</h3>
                  </div>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-300">
                    En ligne
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-slate-800/60 p-4">
                    <p className="text-sm text-slate-400">Prospects actifs</p>
                    <p className="mt-2 text-3xl font-bold">128</p>
                    <p className="mt-2 text-xs text-emerald-300">+12% ce mois</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-800/60 p-4">
                    <p className="text-sm text-slate-400">Chiffre d’affaires</p>
                    <p className="mt-2 text-3xl font-bold">4.8M FCFA</p>
                    <p className="mt-2 text-xs text-emerald-300">Performance en hausse</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-800/60 p-4">
                    <p className="text-sm text-slate-400">Taux de conversion</p>
                    <p className="mt-2 text-3xl font-bold">24%</p>
                    <p className="mt-2 text-xs text-slate-400">Prospects vers clients</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-slate-800/60 p-4">
                    <p className="text-sm text-slate-400">Tâches en cours</p>
                    <p className="mt-2 text-3xl font-bold">37</p>
                    <p className="mt-2 text-xs text-slate-400">Équipe commerciale</p>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-white/10 bg-slate-800/40 p-4">
                  <p className="text-sm text-slate-400">Pourquoi FlowPilot ?</p>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    Une seule interface pour piloter les relations commerciales, les ventes, les
                    contrats et la productivité de l’équipe avec un socle API sécurisé et évolutif.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section id="fonctionnalites" className="border-t border-white/10 bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Présentation
            </p>
            <h3 className="mt-4 text-3xl font-bold md:text-4xl">
              Une plateforme pensée pour structurer la croissance des startups
            </h3>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Beaucoup de petites entreprises gèrent encore leurs prospects, clients, contrats et
              ventes avec des fichiers dispersés, des messages perdus et des suivis incomplets.
              Résultat : mauvaise visibilité, baisse de productivité et pertes d’opportunités.
              FlowPilot répond à ce problème avec une plateforme centralisée, claire et professionnelle.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <h4 className="text-xl font-semibold">{feature.title}</h4>
                <p className="mt-4 text-sm leading-7 text-slate-300">{feature.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-slate-400">
                  {feature.points.map((point) => (
                    <li key={point}>• {point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Modules métier
              </p>
              <h3 className="mt-4 text-3xl font-bold md:text-4xl">
                Tous les éléments essentiels d’un CRM opérationnel
              </h3>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                FlowPilot n’est pas juste une interface jolie. Le vrai intérêt, c’est la cohérence
                fonctionnelle. Prospects, clients, contrats, ventes et tâches ne sont pas isolés :
                ils sont reliés pour offrir une vraie logique métier.
              </p>

              <div className="mt-8 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h4 className="font-semibold">Pipeline commercial structuré</h4>
                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    Suivi progressif des prospects jusqu’à la conversion, avec attribution claire
                    par commercial et meilleure traçabilité des actions.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h4 className="font-semibold">Cycle client et contractuel unifié</h4>
                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    Une fois le prospect converti, FlowPilot permet de poursuivre le suivi via les
                    fiches clients, les contrats et les ventes associées.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <h4 className="font-semibold">Pilotage par la donnée</h4>
                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    Les rapports et statistiques donnent une lecture claire des performances et
                    permettent aux managers de décider avec plus de rigueur.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-8">
              <h4 className="text-2xl font-bold">Ce que la plateforme permet concrètement</h4>

              <div className="mt-8 space-y-6">
                <div className="border-l-2 border-cyan-400 pl-4">
                  <h5 className="font-semibold">Mieux organiser l’activité commerciale</h5>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    Chaque commercial sait quoi suivre, quels prospects relancer et quelles tâches traiter.
                  </p>
                </div>

                <div className="border-l-2 border-cyan-400 pl-4">
                  <h5 className="font-semibold">Réduire la perte d’informations</h5>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    Les données sont centralisées dans un système unique au lieu d’être dispersées.
                  </p>
                </div>

                <div className="border-l-2 border-cyan-400 pl-4">
                  <h5 className="font-semibold">Améliorer la visibilité managériale</h5>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    Les managers suivent la performance des équipes et identifient rapidement les points faibles.
                  </p>
                </div>

                <div className="border-l-2 border-cyan-400 pl-4">
                  <h5 className="font-semibold">Préparer une montée en charge propre</h5>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    L’architecture modulaire facilite l’évolution de la plateforme vers des besoins plus avancés.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security / roles */}
      <section id="securite" className="border-t border-white/10 bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Sécurité & rôles
            </p>
            <h3 className="mt-4 text-3xl font-bold md:text-4xl">
              Une base sérieuse pour une application professionnelle
            </h3>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Une plateforme de gestion d’entreprise sans sécurité propre, c’est du bricolage.
              FlowPilot repose sur une authentification sécurisée par JWT, des permissions basées sur
              les rôles et une logique d’accès adaptée aux responsabilités des utilisateurs.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {roles.map((role) => (
              <div key={role.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <h4 className="text-xl font-semibold text-cyan-300">{role.title}</h4>
                <p className="mt-4 text-sm leading-7 text-slate-300">{role.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-white/10 bg-slate-950 p-8">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="text-xl font-semibold">Authentification sécurisée</h4>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  L’accès à la plateforme est protégé via JSON Web Tokens avec SimpleJWT pour gérer
                  proprement la connexion, les sessions et les appels API authentifiés.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-semibold">Permissions basées sur le rôle</h4>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Les utilisateurs n’ont accès qu’aux ressources qui correspondent à leur niveau de
                  responsabilité, ce qui renforce la sécurité fonctionnelle de l’application.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section id="technologies" className="bg-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Technologies utilisées
              </p>
              <h3 className="mt-4 text-3xl font-bold md:text-4xl">
                Un projet qui démontre de vraies compétences full stack
              </h3>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                FlowPilot met en avant une stack moderne orientée API, sécurité, modularité et
                expérience utilisateur. Ce n’est pas juste un mini CRUD. C’est un projet crédible
                pour démontrer une capacité à concevoir une application métier structurée.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {techStack.map((tech) => (
                <div
                  key={tech}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm font-medium text-slate-200"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-white/10 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
            FlowPilot
          </p>
          <h3 className="mt-4 text-3xl font-bold md:text-5xl">
            Une plateforme CRM moderne conçue pour rendre la gestion commerciale plus claire, plus rapide et plus fiable.
          </h3>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Prospects, clients, contrats, ventes, tâches, rapports et sécurité : tout est pensé
            pour offrir une base solide aux startups et petites entreprises qui veulent grandir avec méthode.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/dashboard"
              className="rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              Accéder à la démo
            </Link>
            <Link
              to="/login"
              className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400"
            >
              Se connecter
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h4 className="text-lg font-bold">
              Flow<span className="text-cyan-400">Pilot</span>
            </h4>
            <p className="text-sm text-slate-400">
              Plateforme CRM & Gestion d’Entreprise pour Startups
            </p>
          </div>

          <div className="text-sm text-slate-500">
            Projet full stack • Django REST • React • API sécurisée
          </div>
        </div>
      </footer>
    </div>
  );
}