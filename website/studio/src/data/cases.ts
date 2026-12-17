// Studio case studies: /realisations/ (index) and /realisations/<slug>/.
// Screenshots, metrics, stack and store links come from the freelance case studies (../../../src/data/projects.ts);
// the text here is written for the studio (context → what we did → results) so the two sites don't duplicate each other.
// Honesty rule: these projects were delivered by the founder; each page says so ("Réalisé par").
// Lydia / Sumeria is NOT here: that work was done inside Lydia's own team, not as a studio project.
import { projects, type Project } from '../../../src/data/projects';

export type StudioCase = {
  slug: string;
  /** Short sector label for the eyebrow. */
  sector: string;
  title: string;
  /** Card text and meta description. */
  summary: string;
  context: string;
  done: string[];
  results: string;
  services: string[];
  by: string;
  p: Project;
};

const P = (slug: string) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project ${slug}`);
  return p;
};

export const cases: StudioCase[] = [
  {
    slug: 'app-m-pokora-linkfan',
    sector: 'Musique & divertissement · Flutter',
    title: 'L’app officielle de M. Pokora',
    summary: 'Un club de fans privé et payant pour M. Pokora : contenus exclusifs, lives, chat et abonnement in-app sur iOS et Android. Plus de 1 000 fans abonnés chaque mois.',
    context: 'LinkFan édite des applications de fan club en marque blanche : une même base, déclinée pour chaque artiste avec sa marque, ses contenus et sa communauté. L’app de M. Pokora en est la vitrine, avec un enjeu clair : donner envie de payer chaque mois.',
    done: [
      'Développement de l’app Flutter iOS & Android à partir d’une base marque blanche, une build par artiste.',
      'Fil de contenus exclusifs, lives vidéo avec chat en direct, messagerie communautaire, playlists et agenda.',
      'Abonnement mensuel et achats in-app sur l’App Store et Google Play.',
      'Développement et tests accélérés par des agents IA, chaque changement relu avant publication.',
    ],
    results: 'Plus de 1 000 fans paient chaque mois pour l’app, publiée et maintenue sur les deux stores.',
    services: ['Applications iOS & Android', 'Maintenance & évolutions'],
    by: 'Tiago Dicquemare, fondateur du studio, développeur Flutter de l’app depuis octobre 2024.',
    p: P('app-m-pokora-linkfan'),
  },
  {
    slug: 'beonstage-reseau-social-musique',
    sector: 'Réseau social musical · Flutter',
    title: 'BeOnStage, le réseau social des artistes de demain',
    summary: 'Un réseau social où artistes, fans et professionnels de la musique se rencontrent : fil vidéo, classements, lives et mise en relation avec les labels. De zéro aux stores en six mois.',
    context: 'BeOnStage voulait offrir aux artistes émergents une scène et un accès direct aux professionnels (labels, tourneurs, programmateurs), avec trois types de comptes aux parcours très différents.',
    done: [
      'Application Flutter iOS & Android construite de zéro, jusqu’à la publication sur l’App Store et Google Play.',
      'Trois parcours : artistes (publication de vidéos et de morceaux), fans (découverte, suivi, soutien), professionnels (repérage).',
      'Fil vidéo vertical, classements d’artistes, lives, messagerie, notifications push, abonnement in-app, modération.',
      'Architecture propre (Clean Architecture, BLoC, base locale drift) et tests générés pour chaque fonctionnalité.',
    ],
    results: 'Application publiée sur les deux stores en novembre 2026, six mois après la première ligne de code.',
    services: ['Applications iOS & Android', 'IA dans vos produits'],
    by: 'Tiago Dicquemare, fondateur du studio, développeur Flutter de l’app de juin à novembre 2026.',
    p: P('beonstage-reseau-social-musique'),
  },
  {
    slug: 'mj-fleet-app-terrain-assainissement',
    sector: 'Industrie & services terrain · Android',
    title: 'MJ Fleet, l’app terrain des entreprises d’assainissement',
    summary: 'Reprise et stabilisation de l’app Android utilisée par les équipes terrain d’entreprises d’assainissement partout en France : missions, rapports, scans QR et cartes, même sans réseau.',
    context: 'L’app était utilisée chaque jour sur le terrain mais instable : pertes de données hors-ligne, écrans vieillissants, publications manuelles. L’objectif : la fiabiliser sans tout réécrire, pendant que les clients continuaient de l’utiliser.',
    done: [
      'Audit du code existant puis plan de stabilisation par étapes, sans interruption de service.',
      'Synchronisation hors-ligne fiable (Room, WorkManager) pour les zones sans réseau.',
      'Migration progressive des écrans vers Jetpack Compose et publication automatisée avec fastlane.',
      'Reproduction des tickets sur émulateur et correctifs testés avec des agents IA, chaque changement relu.',
    ],
    results: 'Une app stable, déployée chez plusieurs entreprises d’assainissement en France (SERAMM, Labat Assainissement, Gesset Assainissement…) : trois fois plus de clients et environ 50 000 rapports en 2026.',
    services: ['Audit & reprise d’application', 'Maintenance & évolutions'],
    by: 'Tiago Dicquemare, fondateur du studio, ingénieur Android de l’app depuis octobre 2024.',
    p: P('mj-fleet-app-terrain-assainissement'),
  },
  {
    slug: 'wisecure-app-securite',
    sector: 'Sécurité & services · Produit complet',
    title: 'Wisecure, un produit complet de l’UI au serveur',
    summary: 'Une app client, une app pour les agents de sécurité et un dashboard d’administration : nouvelle interface conçue dans Figma et backend migré de Firebase vers NestJS.',
    context: 'Wisecure met en relation des particuliers et des professionnels de la sécurité. Le produit avait besoin d’une interface modernisée, d’une architecture assainie et d’un backend capable de suivre la croissance.',
    done: [
      'Conception de la nouvelle interface dans Figma, puis développement de l’app client et de l’app agents en Flutter.',
      'Migration du backend de Firebase vers NestJS (Prisma, Stripe), dashboard d’administration.',
      'Mise en place d’analytics (Matomo) et de tableaux de bord pour piloter le produit avec des chiffres.',
      'Rôle de Product & Tech Owner : priorités, roadmap et arbitrages techniques.',
    ],
    results: 'Deux applications et un back-office en production, sur une base technique que l’équipe maîtrise.',
    services: ['Design produit UX/UI', 'Backend, API & back-office', 'Applications iOS & Android'],
    by: 'Tiago Dicquemare, fondateur du studio, Product & Tech Owner de Wisecure depuis juin 2025.',
    p: P('wisecure-app-securite'),
  },
  {
    slug: 'vmb-academy-app-entrainement',
    sector: 'Sport · Flutter',
    title: 'VMB Academy, l’app d’entraînement des sportifs de haut niveau',
    summary: 'Une app d’entraînement pour sportifs de haut niveau (programme quotidien, exercices, feed d’athlètes), construite de zéro et publiée sur l’App Store et Google Play en un mois.',
    context: 'VMB Academy devait mettre rapidement entre les mains de ses athlètes un programme d’entraînement quotidien, sans sacrifier la capacité à faire évoluer l’app ensuite.',
    done: [
      'Application Flutter construite de zéro, publiée sur les deux stores en un mois.',
      'Programme quotidien, bibliothèque d’exercices et feed d’athlètes.',
      'Architecture Clean Architecture + BLoC pour faire évoluer l’app sans régressions.',
      'Mises à jour rapides et régulières jusqu’à la version finale.',
    ],
    results: 'Première version sur les stores en un mois, version finale atteinte en deux mois.',
    services: ['Applications iOS & Android'],
    by: 'Tiago Dicquemare, fondateur du studio, développeur Flutter de l’app.',
    p: P('vmb-academy-app-entrainement'),
  },
];

/** The three cases shown on the studio home page. */
export const featured = ['app-m-pokora-linkfan', 'wisecure-app-securite', 'mj-fleet-app-terrain-assainissement'].map((s) => cases.find((c) => c.slug === s)!);
