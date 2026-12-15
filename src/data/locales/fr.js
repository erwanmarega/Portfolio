export default {
  meta: {
    description:
      "Portfolio d'Erwan Marega, développeur web full stack à Paris : Vue.js, sens du produit et projets livrés.",
    titles: {
      home: "Erwan Marega | Portfolio Développeur Web Full Stack",
      now: "En ce moment — Erwan Marega",
      cv: "CV — Erwan Marega",
    },
  },
  nav: {
    ariaLabel: "Navigation principale",
    breadcrumb: "Fil d'Ariane",
    home: "Accueil",
    sections: {
      home: "À propos",
      projects: "Projets",
      journey: "Parcours",
      skills: "Stack",
      contact: "Contact",
    },
    pages: { now: "En ce moment", cv: "CV" },
  },
  header: {
    home: "Erwan Marega, accueil",
    menu: "Menu",
  },
  sidebar: {
    role: "Développeur web fullstack",
    location: "Paris · Alternance chez Cegedim",
    cv: "CV",
    newTab: "(nouvel onglet)",
    languageLabel: "Langue",
  },
  intro: {
    role: "Développeur web fullstack",
    skip: "Passer l'intro",
  },
  hero: {
    eyebrow: "Erwan Marega · Développeur web fullstack",
    titleStart: "Le code,",
    titleEmphasis: "et tout le reste.",
    subtitle:
      "Je choisis quoi construire, je soigne l'interface et je mets en ligne. En alternance chez Cegedim, à Paris.",
    cta: "Voir les projets",
  },
  home: {
    title: "À propos",
    p1: "Avec l'IA, écrire du code n'est plus la partie difficile. Ce qui m'intéresse, c'est le reste : **choisir quoi construire**, **soigner l'interface** et **aller jusqu'à la mise en ligne**.",
    p2: "Formé au **design et à l'UX** autant qu'au code, je développe en **Vue.js** chez **Cegedim Business Services** en alternance, et je **sors mes propres produits** à côté, comme SpotCalendar, Postulo ou Git Agent.",
  },
  projects: {
    title: "Projets",
    headline: { start: "Des produits,", emphasis: "pas des maquettes." },
    others: "Autres projets",
    studyToggle: "Étude de cas",
    newTab: "(nouvel onglet)",
    alt: "Capture d'écran du projet {title}",
    featured: "Projets phares",
    visit: "Voir le site",
    study: { problem: "Problème", role: "Mon rôle", result: "Résultat" },
    code: "Code source",
    contributions: {
      title: "Activité GitHub",
      total: "{count} contributions sur les 12 derniers mois",
      dayNone: "Aucune contribution · {date}",
      dayOne: "1 contribution · {date}",
      dayMany: "{count} contributions · {date}",
      profile: "Profil GitHub",
    },
    groups: {
      devops: "DevOps",
      fullstack: "Full-stack",
      frontend: "Front-end",
      tools: "Outils & IA",
    },
    items: {
      0: {
        description:
          "Suivi des sorties musicales avec une interface moderne connectée à l'API Spotify.",
        study: {
          problem:
            "Les nouveautés se perdent dans l'appli Spotify : impossible de voir d'un coup d'œil ce que mes artistes sortent cette semaine.",
          role: "Seul sur le projet, de la maquette à la mise en ligne : front React, API Express avec connexion Spotify (OAuth, jetons chiffrés), e-mail hebdomadaire automatique et extension Chrome.",
          result:
            "En ligne sur spotcalendar.fr : calendrier des sorties semaine par semaine, onglet Découvertes, application installable (PWA) et back-end couvert par des tests.",
        },
      },
      1: {
        description:
          "Assistant CLI qui génère messages de commit, noms de branches, et s'intègre à Jira et GitHub.",
      },
      2: {
        description: "Crée ton tableau de bord immobilier en moins d'une minute.",
        study: {
          problem:
            "Chercher un logement, c'est des annonces dispersées sur plusieurs sites, des prix qui bougent et aucun moyen simple de comparer.",
          role: "Seul sur le projet : l'application Nuxt et Supabase, le scraping des sites immobiliers (Leboncoin, SeLoger, Bien'ici…) pour importer une annonce depuis son lien, la comparaison et les alertes de prix, et toute la chaîne DevOps, des images Docker à la pipeline GitLab CI/CD.",
          result:
            "En ligne sur Railway : chaque commit passe lint, typage, tests et analyses de sécurité (SAST, secrets, scan de l'image) avant le déploiement en production.",
        },
      },
      3: {
        description:
          "Refonte complète du site de la société ADI, spécialisée dans l'agencement immobilier.",
      },
      4: {
        description:
          "Connecte vos étudiants à votre tableau de bord. Pour les CFA et écoles en recherche d'alternance.",
      },
      5: {
        description: "Site client d'un coach sportif : offres, boutique, partenaires et contact.",
      },
      6: {
        description:
          "Portfolio d'un photographe : galeries animées au scroll, clip vidéo et label musical.",
      },
      7: {
        description:
          "Portfolio éditorial d'un photographe : mise en page magazine, mosaïque animée et néon.",
      },
    },
  },
  journey: {
    title: "Parcours",
    headline: { start: "Un parcours", emphasis: "entre design et code." },
    ongoing: "En cours",
    items: {
      cegedim: {
        years: "2025 – 2027",
        title: "Ingénieur Développement — Alternance",
        institution: "Cegedim Business Services",
        description:
          "Teams RH, le SIRH de Cegedim (paie, temps de travail, portail RH), utilisé par des entreprises de quelques salariés à plusieurs dizaines de milliers.",
        tasks: [
          "Développement de fonctionnalités front-end en Vue.js, consommation d'API via Axios",
          "Migration de l'Options API vers la Composition API et des composants de la bibliothèque UI interne",
          "Tests unitaires avec Vitest, analyse et correction de bugs",
          "Intégration et déploiement automatisés via GitLab CI/CD",
          "Cérémonies agiles (daily, démos) et estimation en story points",
        ],
        tools:
          "Vue.js · Vitest · Axios · GitLab CI/CD · Cursor (un modèle rapide pour exécuter, un plus poussé pour analyser)",
      },
      efrei: {
        years: "2025 – 2027",
        title: "Mastère Dev Manager Full Stack",
        institution: "Efrei",
        place: "Villejuif",
        description:
          "Architecture logicielle, back-end et gestion de projet, en alternance avec Cegedim.",
      },
      "presence-verte": {
        years: "2024 – 2025",
        title: "Assistant Communication Web — Alternance",
        institution: "Présence Verte",
        tasks: [
          "Refonte du site web et de l'intranet (React, Vue.js, Node.js, WordPress)",
          "Gestion de projet web et maquettes Figma, dans le respect des exigences UX/UI",
        ],
        tools: "React · Vue.js · Node.js · Figma · WordPress",
      },
      "but-mmi": {
        years: "2022 – 2025",
        title: "BUT MMI",
        institution: "Université Gustave Eiffel",
        place: "Meaux",
        description:
          "Design, UX/UI et développement web. C'est là que j'ai appris à penser l'interface avant le code.",
      },
      "banque-palatine": {
        years: "2023",
        title: "Stage découverte DSI",
        institution: "Banque Palatine",
        description:
          "Deux mois au sein de la DSI : découverte de Java, développement d'API et optimisation du référencement (SEO).",
      },
      bac: {
        years: "2022",
        title: "Baccalauréat Technologique STI2D",
        institution: "Lycée Pierre de Coubertin",
        place: "Meaux",
      },
    },
  },
  skills: {
    title: "Stack",
    headline: { start: "Les outils", emphasis: "du quotidien." },
    groups: ["Front-End", "Back-End & Data", "Outils & IA"],
  },
  contact: {
    title: "Contact",
    headline: { start: "Construisons", emphasis: "quelque chose." },
    text: "Une opportunité, un projet ou une question ? Écris-moi, je réponds rapidement.",
  },
  now: {
    title: "En ce moment",
    headline: { start: "En ce", emphasis: "moment." },
    intro: "Ce qui m'occupe ces temps-ci.",
    updatedLabel: "Mis à jour :",
    updated: "Novembre 2026",
    rows: [
      {
        label: "Travail",
        text: "Ingénieur développement en alternance chez Cegedim Business Services, sur le front-end de Teams RH (SIRH : paie, temps de travail, portail RH). En ce moment : migrations vers la Composition API et tests unitaires.",
      },
      { label: "Études", text: "Mastère Dev Manager Full Stack à l'Efrei (2025 – 2027)." },
      { label: "À côté", text: "Une base de données simplifiée, en Rust et Astro." },
      {
        label: "J'apprends",
        text: "Astro pour le front, et Terraform côté DevOps.",
      },
    ],
  },
  cv: {
    print: "Télécharger en PDF",
    sections: {
      profile: "Profil",
      experience: "Expériences",
      education: "Formation",
      skills: "Compétences",
      projects: "Projets",
      more: "Langues et autres",
    },
    profile:
      "Développeur web fullstack, en alternance chez Cegedim Business Services (septembre 2025 – juillet 2027) en parallèle d'un Mastère Dev Manager Full Stack à l'Efrei. Formé au design et à l'UX autant qu'au code.",
    skills: [
      { label: "Front-End", text: "JavaScript, TypeScript, Vue.js, React, Angular, Tailwind CSS" },
      { label: "Back-End", text: "Node.js, PHP, Java, MySQL" },
      {
        label: "Outils et méthodes",
        text: "Figma, WordPress, Git, GitLab CI/CD, Vitest, gestion de projet, UX/UI",
      },
      { label: "IA", text: "Claude, Cursor, Kimi" },
    ],
    more: [
      { label: "Langues", text: "Français (langue maternelle), anglais (B2)" },
      { label: "Atouts", text: "Esprit d'équipe, curiosité, autonomie, résolution de problèmes" },
      { label: "Permis", text: "Permis B, véhiculé" },
    ],
  },
  notFound: {
    title: "Page introuvable | Erwan Marega",
    label: "Erreur 404",
    heading: "Page introuvable",
    text: "L'avion s'est posé au mauvais endroit : cette page n'existe pas, ou plus.",
    back: "Retour à l'accueil",
  },
  footer: {
    newTab: "(nouvel onglet)",
  },
};
