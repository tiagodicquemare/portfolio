// Studio (agency) site — dicquemare-solution.fr. All copy and studio facts live here.
// Company facts (legal name, SIREN, address, phone, prices) are shared with the freelance site: ../../../src/data/business.ts.
import { BUSINESS, PRICES } from '../../../src/data/business';

export const STUDIO_SITE = 'https://dicquemare-solution.fr';
/** The founder's freelance portfolio (moved from the apex to this subdomain). */
export const FREELANCE_SITE = 'https://tiago.dicquemare-solution.fr';

export const STUDIO = {
  name: BUSINESS.name,
  tagline: 'Studio de développement d’applications mobiles iOS & Android à Marseille',
  email: 'contact@dicquemare-solution.fr',
  phone: BUSINESS.phone,
  phoneE164: BUSINESS.phoneE164,
  calendly: BUSINESS.calendly,
  linkedin: BUSINESS.linkedin,
  malt: BUSINESS.malt,
  /** Matomo site 3 = studio (site 1 = freelance portfolio, site 2 = weekly AI-visibility probe). */
  matomoSiteId: '3',
} as const;

export const META = {
  title: 'Dicquemare Solution · Studio d’applications mobiles iOS & Android à Marseille',
  description:
    'Studio de développement mobile à Marseille : conception, développement, publication et maintenance d’applications iOS et Android (Flutter, Kotlin, Swift). Un lead technique senior, une équipe dimensionnée à votre projet, un seul contrat. Devis sous 48 h.',
};

export const NAV: [string, string][] = [
  ['Expertises', '#expertises'],
  ['Studio', '#studio'],
  ['Méthode', '#methode'],
  ['Réalisations', '#realisations'],
  ['Formules', '#formules'],
  ['FAQ', '#faq'],
];

export const HERO = {
  pill: 'Studio de développement mobile · iOS, Android & Flutter',
  h1: 'Votre application mobile, du cadrage au run.',
  lead: 'Dicquemare Solution conçoit, développe et maintient des applications iOS et Android pour les entreprises. Un lead technique senior pilote votre projet et mobilise designers, développeurs backend et QA selon vos besoins — un seul contrat, une seule équipe responsable.',
  trust: ['Devis sous 48 h', 'Contrat & facturation entreprise (SARL)', 'Code source qui vous appartient'],
  board: {
    eyebrow: 'Projet · App de réservation',
    sprint: 'Sprint 4 / 6',
    title: 'Votre équipe projet',
    roles: [
      ['Lead technique & chef de projet', 'Votre interlocuteur unique · cadrage, archi, code review', 'brand'],
      ['Designer UX/UI', 'Parcours, maquettes Figma, design system', 'accent'],
      ['Développeur·se backend', 'API, base de données, back-office', 'brand'],
      ['QA & publication', 'Tests, recette, App Store & Play Store', 'accent'],
    ] as [string, string, 'brand' | 'accent'][],
    progressLabel: 'Avancement',
    progress: '68 % · livraison 14/02',
  },
};

export const STATS: [string, string][] = [
  ['8 ans', 'd’expertise mobile en production'],
  ['20+', 'applications livrées sur les stores'],
  ['7M+', 'utilisateurs sur des apps que nous avons fait évoluer'],
  ['48 h', 'pour recevoir un devis détaillé'],
];

export type IconName = 'rocket' | 'layout' | 'server' | 'refresh' | 'lifebuoy' | 'bot' | 'shield' | 'globe' | 'check';

export const EXPERTISES = {
  eyebrow: 'Expertises',
  h2: 'Tout ce qu’il faut pour sortir — et faire vivre — votre app.',
  lead: 'De l’idée à la mise à jour du mois prochain : nous prenons en charge chaque étape, avec les bons profils au bon moment.',
  items: [
    ['rocket', 'Applications iOS & Android', 'Apps natives ou multiplateformes (Flutter, Kotlin, Swift), pensées pour durer et publiées sur les deux stores.', '20+ apps publiées'],
    ['layout', 'Design produit UX/UI', 'Ateliers, parcours, maquettes Figma et design system prêts à développer.', 'Maquettes cliquables en 2 semaines'],
    ['server', 'Backend, API & back-office', 'Node.js, NestJS, Firebase, Supabase, hébergement en France ou en Europe, dashboards d’administration.', 'Infra souveraine possible'],
    ['refresh', 'Maintenance & évolutions', 'Mises à jour iOS et Android, corrections, nouvelles fonctionnalités, suivi des crashs et support.', 'Abonnement mensuel'],
    ['lifebuoy', 'Audit & reprise d’application', 'Votre prestataire est parti ? Nous auditons, stabilisons et reprenons le code existant.', 'Rapport d’audit en 5 jours'],
    ['bot', 'IA dans vos produits', 'Assistants, recherche intelligente, automatisations : l’IA là où elle apporte une vraie valeur.', 'Prototype en quelques semaines'],
  ] as [IconName, string, string, string][],
};

export const MODEL = {
  eyebrow: 'Le studio',
  h2: 'Un studio resserré, piloté par un lead senior.',
  lead: 'Pas de commercial, pas de chaîne de sous-traitance opaque. Le fondateur cadre et code votre projet, puis s’entoure d’experts indépendants de confiance, sélectionnés pour chaque mission.',
  checks: [
    'Un interlocuteur unique, du devis à la mise en production',
    'Un seul contrat et une seule facture : Dicquemare Solution',
    'Une équipe dimensionnée à votre projet, sans frais de structure',
    'Le code, les comptes stores et les accès restent à vous',
  ],
  lead_card: { eyebrow: 'Fondateur · Lead technique', name: BUSINESS.founder, sub: 'Ingénieur mobile AI-native · 8 ans d’apps en production' },
  networkLabel: '+ Réseau d’experts mobilisés selon le projet',
  network: [
    ['Design UX/UI', 'Figma · design system'],
    ['Backend', 'Node.js · Supabase'],
    ['QA & recette', 'Tests manuels & auto'],
    ['DevOps', 'CI/CD · hébergement'],
    ['iOS natif', 'Swift · SwiftUI'],
    ['Data & IA', 'LLM · automatisation'],
  ] as [string, string][],
  note: 'Exemple de composition : 2 à 4 personnes sur un lancement d’app, 1 à 2 en maintenance.',
};

export const METHOD = {
  eyebrow: 'Méthode',
  h2: 'Un cadre clair, des livraisons toutes les deux semaines.',
  lead: 'Vous savez à chaque instant ce qui est fait, ce qui reste à faire et ce que ça coûte.',
  steps: [
    ['01', 'Cadrage', 'Atelier de lancement, périmètre, priorités, devis ferme et planning.', '1 à 2 semaines'],
    ['02', 'Design', 'Parcours utilisateurs et maquettes Figma validées avec vous avant le code.', '2 à 3 semaines'],
    ['03', 'Développement', 'Sprints de 2 semaines, démo à chaque fin de sprint, builds de test sur votre téléphone.', '4 à 12 semaines'],
    ['04', 'Lancement & run', 'Publication sur les stores, suivi des crashs et des avis, évolutions continues.', 'En continu'],
  ] as [string, string, string, string][],
};

export const WORK = {
  eyebrow: 'Réalisations',
  h2: 'Des apps en production, utilisées tous les jours.',
  items: [
    {
      client: 'LinkFan · M. Pokora · Flutter',
      title: 'L’app officielle de M. Pokora',
      body: 'Réseau social privé où plus de 1 000 fans paient chaque mois : contenus exclusifs, chat et lives in-app. App white-label, une build par artiste.',
      metrics: [['1 000+', 'fans payants / mois'], ['2 stores', 'iOS & Android']],
      stack: 'Flutter · Dart · Node.js · CI self-hosted',
    },
    {
      client: 'Wisecure · Produit complet',
      title: 'Un produit complet, de l’UI au serveur',
      body: 'App client, app agents et dashboard admin. Nouvelle UI dans Figma, architecture Flutter assainie, backend migré de Firebase vers NestJS.',
      metrics: [['2 apps', '+ dashboard admin'], ['NestJS', 'migré depuis Firebase']],
      stack: 'Flutter · NestJS · Prisma · Stripe · Docker',
    },
    {
      client: 'Fintech · Android',
      title: 'Une fintech à 7M+ utilisateurs',
      body: 'Au sein d’une squad de 15 : comptes, abonnements et sécurité (reconnaissance faciale, auth SIM, 2FA), et transition de marque livrée en 3 mois.',
      metrics: [['7M+', 'utilisateurs'], ['3 mois', 'transition']],
      stack: 'Kotlin · Compose · KMM',
    },
  ],
};

export const OFFERS = {
  eyebrow: 'Formules',
  h2: 'Trois façons de travailler avec le studio.',
  lead: 'Des prix de départ publics, un devis ferme après le cadrage. Tous les montants sont HT.',
  from: 'à partir de',
  cta: 'Demander un devis',
  items: [
    { tag: 'Lancement', title: 'Créer votre app', price: `${PRICES.Launch.amount.toLocaleString('fr-FR')} € HT`, desc: 'Première version publiée en 2 à 4 semaines ; 4 à 8 semaines ≈ 8 000 € HT.', items: ['Cadrage & maquettes', 'iOS + Android', 'Publication sur les stores', '1 mois de garantie'], type: 0, featured: false },
    { tag: 'Évolution & run', title: 'Faire grandir votre app', price: `${PRICES.Run.amount.toLocaleString('fr-FR')} € HT / mois`, desc: 'Une équipe disponible chaque mois pour maintenir et faire évoluer votre produit.', items: ['Mises à jour iOS & Android', 'Corrections prioritaires', 'Nouvelles fonctionnalités', 'Reporting mensuel'], type: 1, featured: true },
    { tag: 'Audit & reprise', title: 'Reprendre une app existante', price: `${PRICES.Rescue.amount.toLocaleString('fr-FR')} € HT`, desc: 'Audit complet du code, de l’architecture et des stores, puis plan de reprise.', items: ['Rapport d’audit en 5 jours', 'Plan d’action chiffré', 'Stabilisation rapide', 'Transfert des accès'], type: 2, featured: false },
  ],
};

export const COMMITMENTS = {
  eyebrow: 'Nos engagements',
  h2: 'Ce que vous signez avec Dicquemare Solution.',
  items: [
    ['check', 'Devis ferme', 'Après le cadrage, un prix et un planning engagés. Pas de dépassement surprise.'],
    ['shield', 'Propriété totale', 'Code source, comptes développeur et données : tout est à votre nom dès le premier jour.'],
    ['layout', 'Transparence', 'Démo toutes les deux semaines, suivi partagé, accès au dépôt de code.'],
    ['globe', 'Hébergement maîtrisé', 'Serveurs en France ou en Europe (OVHcloud, Hetzner), conformité RGPD.'],
  ] as [IconName, string, string][],
};

export const FAQ = {
  eyebrow: 'FAQ',
  h2: 'Questions fréquentes',
  lead: 'Une autre question ? Écrivez-nous, réponse sous 24 h ouvrées.',
  items: [
    ['Qui travaille concrètement sur mon projet ?', 'Le fondateur, Tiago Dicquemare, pilote et développe chaque projet. Selon le besoin, il s’entoure de designers, développeurs backend ou testeurs indépendants qu’il connaît et encadre. Vous connaissez les intervenants avant de signer.'],
    ['Avec qui je signe et qui me facture ?', 'Avec Dicquemare Solution uniquement (SARL immatriculée à Marseille) : un contrat, une facture, un responsable.'],
    ['Combien coûte une application mobile ?', `Une première version démarre à partir de ${PRICES.Launch.amount.toLocaleString('fr-FR')} € HT ; un projet de 4 à 8 semaines tourne autour de 8 000 € HT. Le devis est ferme après le cadrage.`],
    ['Pouvez-vous reprendre une application existante ?', `Oui : audit à partir de ${PRICES.Rescue.amount.toLocaleString('fr-FR')} € HT, rapport en 5 jours, puis reprise et maintenance si vous le souhaitez.`],
    ['Travaillez-vous hors de Marseille ?', 'Oui : le studio est basé à Marseille et travaille avec des clients à Aix-en-Provence, Paris, partout en France et au Canada, en visio.'],
  ] as [string, string][],
};

/** Values must match PROJECT_TYPES in public/api/contact.php. */
export const PROJECT_TYPES = ['Nouvelle app', 'Releases & maintenance', "Reprise d'app"] as const;

export const CONTACT = {
  eyebrow: 'Parlons de votre projet',
  h2: 'Un projet d’application ? Recevez un devis sous 48 h.',
  lead: '30 minutes d’échange pour comprendre votre besoin, puis une proposition chiffrée et un planning.',
  book: 'Réserver un appel',
  formTitle: 'Décrivez votre projet',
  types: ['Créer une app', 'Évolution & run', 'Audit & reprise'],
  name: 'Nom', namePh: 'Camille Martin',
  email: 'E-mail', emailPh: 'camille@entreprise.fr',
  company: 'Entreprise', companyPh: 'Nom de l’entreprise ou de l’app',
  message: 'Votre projet', messagePh: 'Objectif, utilisateurs, délais, budget indicatif…',
  send: 'Envoyer la demande',
  alt: 'Vous préférez un appel ? Réservez 30 minutes →',
};

export const FOOTER = {
  tagline: 'Studio de développement d’applications mobiles iOS & Android à Marseille.',
  freelance: 'Besoin d’un développeur mobile en régie ou en renfort d’équipe ? Le fondateur est aussi disponible en freelance.',
};
