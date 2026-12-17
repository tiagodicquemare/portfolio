// Content pages (Phase 2 of the AI SEO plan): local + technology pages, offers, guides, FR and EN.
// One entry = one page rendered by src/pages/[...path].astro. Each page opens with a factual 2-3 sentence summary
// (what AI assistants quote) and ends with a short FAQ (marked up as FAQPage). Facts must stay true: see data/business.ts.
import { PRICES } from './business';
import { projects } from './projects';

// "À partir de 4 000 € HT" -> "à partir de 4 000 € HT": lowercase only the first letter, keep "HT".
const lc = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export type Section = { h2: string; paras?: string[]; bullets?: string[] };
export type Page = {
  path: string; // with leading and trailing slash
  lang: 'fr' | 'en';
  kind: 'local' | 'tech' | 'offer' | 'guide';
  eyebrow: string;
  h1: string;
  metaTitle: string;
  description: string; // meta description
  summary: string; // first paragraph, quotable
  sections: Section[];
  faq: [string, string][];
  projects?: string[]; // project slugs shown as proof
  offer?: keyof typeof PRICES;
  alt?: string; // same page in the other language
  date?: string; // guides: published (ISO)
  serviceType?: string;
};

const P = PRICES;

export const pages: Page[] = [
  // ---------------------------------------------------------------- Local
  {
    path: '/developpeur-mobile-marseille/',
    lang: 'fr',
    kind: 'local',
    eyebrow: 'Marseille · Aix-en-Provence · PACA',
    h1: 'Développeur mobile à Marseille',
    metaTitle: 'Développeur mobile à Marseille · Apps iOS & Android | Dicquemare Solution',
    description:
      "Développeur mobile freelance basé à Marseille (13009) : création, publication et maintenance d'apps iOS et Android en Flutter ou Kotlin pour les entreprises de Marseille, Aix et de la région PACA.",
    summary:
      "Dicquemare Solution, c'est Tiago Dicquemare, développeur mobile AI-native basé à Marseille (quartier de Mazargues, 13009). Je crée, publie et maintiens des applications iOS et Android en Flutter ou en Kotlin pour les startups, PME et grands comptes de Marseille, d'Aix-en-Provence et de toute la région PACA, sur site ou à distance.",
    serviceType: "Développement d'applications mobiles",
    sections: [
      {
        h2: 'Un développeur mobile local, pour tout le cycle de votre app',
        paras: [
          "Je porte toute la boucle d'une application : cadrage produit, maquettes Figma, développement, tests, publication sur l'App Store et Google Play, analytics et backend. Vous avez un seul interlocuteur, joignable et disponible pour un rendez-vous à Marseille ou à Aix quand c'est utile.",
          "Je travaille depuis 8 ans sur des apps grand public et B2B, et j'ai été formé à Aix-Marseille Université (Master MIAGE).",
        ],
      },
      {
        h2: 'Ce que je fais pour les entreprises de Marseille et de PACA',
        bullets: [
          `Créer une nouvelle app iOS & Android (offre Launch) : une première version sur les stores en 2 à 4 semaines, ${lc(P.Launch.label)} (autour de 8 000 € HT pour une app plus complète, en 4 à 8 semaines).`,
          `Publier et maintenir votre app chaque mois (offre Run) : mises à jour iOS, Android et SDK, suivi des crashs, correctifs, ${lc(P.Run.label)}.`,
          `Auditer et reprendre une app existante (offre Rescue) : ${lc(P.Rescue.label)}, puis stabilisation sans tout réécrire.`,
          'Développer le backend derrière votre app (Node.js / NestJS, Firebase ou Supabase) et l’héberger chez Hetzner ou OVH avec Coolify.',
          'En complément de votre app : un site ou une web app en Flutter Web ou React Native.',
        ],
      },
      {
        h2: 'Basé à Marseille, des clients à Paris et au Canada',
        paras: [
          "Je suis installé à Marseille, mais je travaille aussi à distance pour des entreprises à Paris, ailleurs en France et au Canada : appels en visio, versions de test régulières et un point d'avancement chaque semaine. Pour le Canada, les créneaux de fin de journée en France tombent le matin à Montréal.",
        ],
      },
      {
        h2: 'Des apps en production, utilisées tous les jours',
        paras: [
          "Parmi mes réalisations : l'app officielle de M. Pokora, BeOnStage (réseau social musical construit de zéro en 6 mois), MJ Fleet (app terrain utilisée par des entreprises d'assainissement partout en France, dont SERAMM à Marseille) et l'app Lydia / Sumeria, utilisée par plus de 7 millions de personnes.",
        ],
      },
      {
        h2: 'Une méthode AI-native, avec un humain responsable',
        paras: [
          "Mes agents IA développent et testent en parallèle ; un agent QA vérifie chaque parcours sur simulateur iOS et émulateur Android. Je relis et valide chaque changement : l'IA accélère, je reste responsable de la qualité.",
        ],
      },
    ],
    projects: ['mj-fleet-app-terrain-assainissement', 'beonstage-reseau-social-musique', 'app-m-pokora-linkfan'],
    faq: [
      ['Où êtes-vous basé ?', "À Marseille, dans le quartier de Mazargues (13009). Je me déplace à Marseille, Aix-en-Provence et dans la région PACA, et je travaille à distance avec des entreprises partout en France et en Europe."],
      ['Combien coûte une application mobile à Marseille ?', `Chez moi, une nouvelle app iOS & Android démarre à ${P.Launch.amount.toLocaleString('fr-FR')} € HT, la maintenance à ${P.Run.amount} € HT par mois et l'audit d'une app existante à ${P.Rescue.amount} € HT. Le prix exact dépend des fonctionnalités : devis détaillé après un appel de 30 minutes.`],
      ['Peut-on se rencontrer ?', "Oui. Le premier échange se fait en visio (30 minutes, gratuit), puis on peut se voir à Marseille ou à Aix pour les ateliers de cadrage si vous le souhaitez."],
      ['Travaillez-vous avec des entreprises hors de Marseille ?', "Oui : je travaille à distance avec des clients à Paris, ailleurs en France et au Canada. Tout le projet peut se faire en visio, en français ou en anglais."],
    ],
  },

  // ---------------------------------------------------------------- Tech
  {
    path: '/developpeur-flutter-freelance/',
    lang: 'fr',
    kind: 'tech',
    eyebrow: 'Flutter · Dart · iOS & Android',
    h1: 'Développeur Flutter freelance',
    metaTitle: 'Développeur Flutter freelance à Marseille · Apps iOS & Android | Dicquemare Solution',
    description:
      'Développeur Flutter freelance basé à Marseille : apps iOS et Android avec une seule base de code, Clean Architecture, BLoC, publication sur les stores et maintenance.',
    summary:
      "Je développe des applications Flutter pour iOS et Android avec une seule base de code : de la première maquette à la publication sur l'App Store et Google Play, puis la maintenance. J'ai construit en Flutter BeOnStage (de zéro aux stores en 6 mois), VMB Academy (sur les stores en un mois) et je fais évoluer l'app officielle de M. Pokora.",
    serviceType: 'Développement Flutter',
    sections: [
      {
        h2: 'Pourquoi Flutter pour votre app',
        bullets: [
          'Une seule base de code pour iOS et Android : vous payez une app, pas deux.',
          'Des écrans fluides et identiques sur les deux plateformes, fidèles aux maquettes Figma.',
          'Des mises à jour rapides : une correction part sur les deux stores en même temps.',
        ],
      },
      {
        h2: 'Ma façon de construire une app Flutter',
        paras: [
          "Architecture Clean Architecture + BLoC, injection de dépendances, base locale (drift) quand l'app doit fonctionner hors-ligne, tests générés pour chaque fonctionnalité, CI/CD et publication automatisée.",
          "Mes agents IA écrivent le code et les tests en parallèle, un agent QA vérifie chaque parcours sur simulateur iOS et émulateur Android, et je relis chaque changement.",
        ],
      },
      {
        h2: 'Ce que j’ai construit en Flutter',
        bullets: [
          "BeOnStage : réseau social musical (artistes, fans, pros), fil vidéo, classements, lives, messagerie, abonnement in-app — de zéro aux stores en 6 mois.",
          "App officielle de M. Pokora (LinkFan) : club de fans payant, lives et chat in-app, plus de 1 000 abonnés chaque mois.",
          "VMB Academy : app d'entraînement de sportifs de haut niveau, sur les deux stores en un mois.",
          "Wisecure : app client et app agents, nouvelle UI dans Figma et architecture assainie.",
        ],
      },
    ],
    projects: ['beonstage-reseau-social-musique', 'app-m-pokora-linkfan', 'vmb-academy-app-entrainement'],
    faq: [
      ['Flutter est-il adapté à une app professionnelle ?', "Oui : les apps que je cite ci-dessus sont en production sur l'App Store et Google Play, avec paiements in-app, vidéo et temps réel. Pour une app qui dépend fortement du matériel ou d'un fonctionnement hors-ligne complexe, Kotlin natif peut être préférable : je pratique les deux."],
      ['Combien coûte une app Flutter ?', `À partir de ${P.Launch.amount.toLocaleString('fr-FR')} € HT pour une première version iOS & Android en 2 à 4 semaines (offre Launch), autour de 8 000 € HT pour une app plus complète. Devis précis après un appel de 30 minutes.`],
      ['Faites-vous aussi des sites web en Flutter ?', 'Oui : Flutter Web (ou React Native) permet de proposer un site ou une web app à partir du même code que votre application, quand c’est pertinent.'],
      ['Pouvez-vous reprendre une app Flutter existante ?', `Oui, avec l'offre Rescue : audit du code, de l'architecture et de la CI à partir de ${P.Rescue.amount} € HT, puis stabilisation étape par étape.`],
    ],
  },
  {
    path: '/developpeur-android-kotlin/',
    lang: 'fr',
    kind: 'tech',
    eyebrow: 'Kotlin · Jetpack Compose · Android',
    h1: 'Développeur Android Kotlin freelance',
    metaTitle: 'Développeur Android Kotlin freelance · Jetpack Compose | Dicquemare Solution',
    description:
      'Développeur Android Kotlin freelance basé à Marseille : apps natives Jetpack Compose, hors-ligne, Clean Architecture, reprise et stabilisation d’apps existantes.',
    summary:
      "Je développe des applications Android natives en Kotlin et Jetpack Compose depuis 2018. J'ai travaillé sur l'app Lydia / Sumeria (plus de 7 millions d'utilisateurs) et j'ai repris et stabilisé MJ Fleet, une app terrain hors-ligne utilisée par des entreprises d'assainissement partout en France.",
    serviceType: 'Développement Android natif',
    sections: [
      {
        h2: 'Quand choisir Android natif',
        bullets: [
          "Votre app doit fonctionner sans réseau sur le terrain (synchronisation hors-ligne fiable).",
          'Elle utilise beaucoup le matériel : appareil photo, scan QR, NFC, Bluetooth, GPS.',
          'Vous avez déjà une app Android native à faire évoluer ou à stabiliser.',
        ],
      },
      {
        h2: 'Mon expertise Android',
        bullets: [
          'Kotlin, Coroutines, Jetpack Compose, Room, WorkManager, Hilt.',
          'Kotlin Multiplatform et Compose Multiplatform : partager la logique, et même les écrans, entre Android et iOS.',
          'Clean Architecture / MVVM, tests unitaires, CI GitLab ou GitHub Actions, publication avec fastlane.',
          "Sécurité et grandes équipes : comptes, abonnements, reconnaissance faciale, authentification SIM et 2FA chez Lydia / Sumeria.",
        ],
      },
      {
        h2: 'Exemple : reprise d’une app terrain instable',
        paras: [
          "MJ Fleet était instable au moment de la reprise. Je l'ai stabilisée en un an sans tout réécrire : synchronisation hors-ligne reconstruite (Room + WorkManager), écrans migrés vers Jetpack Compose, publication automatisée. Résultat : trois fois plus d'entreprises clientes en 2026 et environ 50 000 rapports envoyés depuis l'app.",
        ],
      },
    ],
    projects: ['mj-fleet-app-terrain-assainissement', 'lydia-sumeria-fintech-android'],
    faq: [
      ['Faites-vous aussi l’iOS ?', "Oui : en Flutter, en Swift natif si le projet l'exige, ou en partant de votre app Android avec Kotlin Multiplatform / Compose Multiplatform pour partager le code avec iOS."],
      ['Pouvez-vous migrer une app vers Jetpack Compose ?', 'Oui, progressivement, écran par écran, sans bloquer les mises en production.'],
      ['Combien coûte une mission Android ?', `L'audit d'une app existante démarre à ${P.Rescue.amount} € HT, la maintenance à ${P.Run.amount} € HT par mois et une nouvelle app à ${P.Launch.amount.toLocaleString('fr-FR')} € HT.`],
    ],
  },
  {
    path: '/developpeur-ios/',
    lang: 'fr',
    kind: 'tech',
    eyebrow: 'iOS · App Store · Flutter',
    h1: 'Développeur iOS freelance : votre app sur l’App Store',
    metaTitle: 'Développeur iOS freelance · App iPhone & publication App Store | Dicquemare Solution',
    description:
      "Création d'apps iPhone avec Flutter, publication sur l'App Store, TestFlight, review Apple et mises à jour iOS : développeur mobile freelance basé à Marseille.",
    summary:
      "Je crée des applications iPhone en Flutter, publiées sur l'App Store en même temps que leur version Android, ou en Swift natif quand le projet l'exige, et je gère toute la publication : comptes Apple, TestFlight, review Apple et mises à jour à chaque nouvelle version d'iOS. L'app officielle de M. Pokora, BeOnStage et Wisecure sont disponibles sur l'App Store.",
    serviceType: 'Développement iOS',
    sections: [
      {
        h2: 'Une app iPhone et Android en une seule fois',
        paras: [
          "Avec Flutter, la même base de code produit l'app iPhone et l'app Android : les deux sortent ensemble, avec le même design et les mêmes fonctionnalités, pour le coût d'une seule app.",
        ],
      },
      {
        h2: 'Flutter, Swift natif ou Compose Multiplatform',
        bullets: [
          'Flutter par défaut : iOS et Android ensemble, pour le coût d’une seule app.',
          "Swift natif quand l'app exige le meilleur d'iOS : intégrations système poussées, widgets, performances.",
          'Compose Multiplatform / Kotlin Multiplatform pour décliner sur iOS une app Android native existante.',
        ],
      },
      {
        h2: 'La publication sur l’App Store, gérée de bout en bout',
        bullets: [
          'Création et configuration du compte Apple Developer, certificats et profils.',
          'Builds automatisés et distribution de test via TestFlight.',
          "Fiche App Store, captures d'écran et passage de la review Apple.",
          "Achats et abonnements in-app, notifications push.",
          "Mises à jour à chaque nouvelle version d'iOS (offre Run).",
        ],
      },
    ],
    projects: ['app-m-pokora-linkfan', 'beonstage-reseau-social-musique', 'wisecure-app-securite'],
    faq: [
      ['Développez-vous en Swift ?', "Oui, en natif quand c'est le bon choix. Par défaut, je recommande Flutter, qui livre iOS et Android ensemble ; on en décide ensemble dès l'appel de cadrage."],
      ['Pouvez-vous publier une app déjà développée sur l’App Store ?', 'Oui : configuration, build, TestFlight, fiche et review Apple. Le plus souvent dans le cadre de l’offre Run.'],
      ['Combien coûte une app iPhone ?', `À partir de ${P.Launch.amount.toLocaleString('fr-FR')} € HT pour une première version iOS & Android en 2 à 4 semaines (offre Launch).`],
    ],
  },

  // ---------------------------------------------------------------- Offers (FR)
  {
    path: '/offres/launch/',
    lang: 'fr',
    kind: 'offer',
    offer: 'Launch',
    alt: '/en/offers/launch/',
    eyebrow: 'Offre Launch',
    h1: 'Créer votre application mobile, de zéro aux stores',
    metaTitle: `Création d'application mobile iOS & Android · ${P.Launch.label} | Dicquemare Solution`,
    description: `Offre Launch : nouvelle app iOS & Android en Flutter ou natif, des maquettes Figma jusqu'à l'App Store et Google Play en 2 à 4 semaines. ${P.Launch.label} ; autour de 8 000 € HT pour une app plus complète.`,
    summary: `L'offre Launch crée votre application iOS & Android, des maquettes Figma jusqu'à la publication sur l'App Store et Google Play. Une première version sort en 2 à 4 semaines, ${lc(P.Launch.label)} ; une app plus complète, en 4 à 8 semaines, se situe plutôt autour de 8 000 € HT. Devis détaillé après un appel de 30 minutes.`,
    serviceType: "Création d'application mobile",
    sections: [
      {
        h2: 'Ce qui est inclus',
        bullets: [
          'Cadrage produit : objectifs, parcours utilisateurs, priorités de la première version.',
          'Maquettes Figma validées avec vous avant le développement.',
          'App Flutter (ou native) pour iOS et Android.',
          'Backend Node.js, Firebase ou Supabase si votre app en a besoin, hébergé chez Hetzner ou OVH avec Coolify.',
          "CI/CD et publication sur l'App Store et Google Play.",
          'Analytics dès le premier jour (Matomo ou Firebase).',
        ],
      },
      {
        h2: 'Comment ça se passe',
        bullets: [
          'Semaine 1 : appel de 30 min, cadrage et maquettes ; une première version testable dès la fin de la semaine.',
          'Semaines 2 à 3 : développement par mes agents IA, tests automatiques, relecture de chaque changement, versions de test régulières.',
          'Semaine 4 au plus tard : publication sur les stores, passation et suite possible avec l’offre Run.',
          'App plus complète (backend, paiements, temps réel…) : 4 à 8 semaines, autour de 8 000 € HT.',
        ],
      },
      {
        h2: 'Ce qui fait varier le prix',
        paras: [
          "Le nombre d'écrans et de fonctionnalités, la présence d'un backend, les paiements, la vidéo ou le temps réel, le fonctionnement hors-ligne et les intégrations (cartes, CRM, API existantes). Le devis détaille chaque étape : cadrage, design, développement, publication.",
        ],
      },
    ],
    projects: ['beonstage-reseau-social-musique', 'vmb-academy-app-entrainement'],
    faq: [
      ['Combien de temps pour lancer mon app ?', `2 à 4 semaines pour une première version publiée (${lc(P.Launch.label)}), avec une version testable dès la première semaine. Pour une app plus complète, comptez 4 à 8 semaines et plutôt autour de 8 000 € HT.`],
      ['Qui possède le code ?', 'Vous. Le code, les comptes stores et les accès sont à votre nom.'],
      ['Et après la mise en ligne ?', `L'offre Run prend le relais : releases, mises à jour iOS / Android et correctifs, ${lc(P.Run.label)}.`],
    ],
  },
  {
    path: '/offres/run/',
    lang: 'fr',
    kind: 'offer',
    offer: 'Run',
    alt: '/en/offers/run/',
    eyebrow: 'Offre Run',
    h1: 'Maintenance et releases de votre application mobile',
    metaTitle: `Maintenance d'application mobile · ${P.Run.label} | Dicquemare Solution`,
    description: `Offre Run : releases régulières sur les stores, mises à jour iOS / Android / SDK, suivi des crashs, correctifs et rapport analytics mensuel. ${P.Run.label}.`,
    summary: `L'offre Run publie et maintient votre application chaque mois : releases sur l'App Store et Google Play, mises à jour iOS, Android et SDK, suivi des crashs et des performances, correctifs et petites évolutions, rapport analytics. ${P.Run.label}.`,
    serviceType: "Maintenance d'application mobile",
    sections: [
      {
        h2: 'Ce qui est inclus chaque mois',
        bullets: [
          'Releases régulières sur les stores, sans que vous ayez à vous en occuper.',
          "Mises à jour pour chaque nouvelle version d'iOS et d'Android, et des SDK.",
          'Suivi des crashs et des performances (Crashlytics, Sentry).',
          'Correctifs et petites évolutions inclus.',
          'Rapport mensuel : chiffres clés, problèmes corrigés, prochaines priorités.',
        ],
      },
      {
        h2: 'Pourquoi c’est indispensable',
        paras: [
          "Une app qui n'est plus mise à jour finit par planter sur les nouveaux téléphones, et les stores peuvent la retirer si elle ne respecte plus leurs exigences. Run garde votre app à jour, stable et publiée.",
        ],
      },
    ],
    projects: ['mj-fleet-app-terrain-assainissement', 'app-m-pokora-linkfan'],
    faq: [
      ['Pouvez-vous maintenir une app que vous n’avez pas développée ?', `Oui. On commence en général par un audit (offre Rescue, ${lc(P.Rescue.label)}) pour connaître l'état de l'app.`],
      ['Y a-t-il un engagement ?', 'Le format et la durée sont fixés ensemble au devis.'],
      ['Où est hébergée la chaîne de publication ?', 'Dans votre environnement, ou entièrement gérée par moi : c’est vous qui choisissez.'],
    ],
  },
  {
    path: '/offres/rescue/',
    lang: 'fr',
    kind: 'offer',
    offer: 'Rescue',
    alt: '/en/offers/rescue/',
    eyebrow: 'Offre Rescue',
    h1: 'Audit et reprise d’une application mobile existante',
    metaTitle: `Audit et reprise d'application mobile · ${P.Rescue.label} | Dicquemare Solution`,
    description: `Offre Rescue : audit du code, de l'architecture et de la CI d'une app iOS / Android instable ou abandonnée en une semaine, plan de stabilisation priorisé. ${P.Rescue.label}.`,
    summary: `L'offre Rescue audite en une semaine une application mobile instable ou abandonnée (code, architecture, tests, CI) et livre un plan de stabilisation priorisé, puis je reprends l'app étape par étape sans tout réécrire. ${P.Rescue.label}.`,
    serviceType: "Audit et reprise d'application mobile",
    sections: [
      {
        h2: 'L’audit (une semaine)',
        bullets: [
          'Lecture du code et de l’architecture, dette technique et risques.',
          'Crashs, performances, dépendances et SDK obsolètes.',
          'Tests et chaîne de publication (CI/CD, stores).',
          'Livrable : un rapport clair et un plan de stabilisation priorisé, chiffré étape par étape.',
        ],
      },
      {
        h2: 'La reprise',
        paras: [
          "Je stabilise par étapes, en gardant l'app en production : tests automatisés et pipeline fiable d'abord, puis migration progressive (Jetpack Compose, Clean Architecture) des parties les plus fragiles, et une passation documentée.",
          "C'est ce que j'ai fait pour MJ Fleet : une app terrain instable, reprise et stabilisée en un an, aujourd'hui déployée chez trois fois plus d'entreprises clientes.",
        ],
      },
    ],
    projects: ['mj-fleet-app-terrain-assainissement', 'wisecure-app-securite'],
    faq: [
      ['Faut-il tout réécrire ?', "Presque jamais. Une réécriture complète coûte cher et bloque les évolutions ; je stabilise d'abord ce qui casse, puis je migre progressivement."],
      ['L’audit m’engage-t-il pour la suite ?', 'Non. Le rapport vous appartient : vous pouvez le confier à votre équipe ou à un autre prestataire.'],
      ['Quelles technos ?', 'Flutter, Android natif (Kotlin) et les backends Node.js / NestJS / Firebase.'],
    ],
  },

  // ---------------------------------------------------------------- Guides (FR)
  {
    path: '/guides/cout-application-mobile/',
    lang: 'fr',
    kind: 'guide',
    date: '2026-12-12',
    eyebrow: 'Guide · Budget',
    h1: 'Combien coûte une application mobile en 2026 ?',
    metaTitle: 'Combien coûte une application mobile en 2026 ? Prix et facteurs | Dicquemare Solution',
    description: "Prix d'une application mobile iOS et Android en 2026 : ce qui fait varier le budget, exemples de prix d'un développeur freelance, maintenance et pièges à éviter.",
    summary: `Le prix d'une application mobile dépend surtout de ses fonctionnalités, de la présence d'un backend et des intégrations. Chez Dicquemare Solution, une première version iOS & Android démarre à ${P.Launch.amount.toLocaleString('fr-FR')} € HT, la maintenance à ${P.Run.amount} € HT par mois et l'audit d'une app existante à ${P.Rescue.amount} € HT.`,
    sections: [
      {
        h2: 'Ce qui fait varier le prix',
        bullets: [
          "Le nombre d'écrans et de parcours (inscription, profil, paiement, administration…).",
          'Un backend ou non : comptes, base de données, API, tableau de bord.',
          'Les fonctionnalités lourdes : paiements et abonnements, vidéo, chat ou lives, temps réel, hors-ligne, cartes.',
          'Les intégrations avec vos outils (CRM, ERP, API existantes).',
          "Le design : reprise d'une charte existante ou création complète dans Figma.",
          'iOS seul, Android seul, ou les deux (Flutter permet les deux pour le prix d’une app).',
        ],
      },
      {
        h2: 'Exemples de budgets chez un développeur freelance',
        bullets: [
          `Première version simple (quelques écrans, connexion, données) : à partir de ${P.Launch.amount.toLocaleString('fr-FR')} € HT, en 2 à 4 semaines.`,
          'App plus complète (backend, paiements, vidéo ou temps réel) : en 4 à 8 semaines, plutôt autour de 8 000 € HT, et sur devis au-delà.',
          `Audit d'une app existante avant de décider : à partir de ${P.Rescue.amount} € HT.`,
        ],
        paras: ['Le devis détaille chaque étape (cadrage, design, développement, publication) pour que vous sachiez exactement ce que vous payez.'],
      },
      {
        h2: 'Le coût après la mise en ligne',
        paras: [
          `Une app doit être mise à jour à chaque nouvelle version d'iOS et d'Android, sinon elle finit par planter ou être retirée des stores. Prévoyez un budget de maintenance mensuel : chez moi, l'offre Run démarre à ${P.Run.amount} € HT par mois. Comptez aussi les comptes développeur (Apple : 99 $ par an ; Google : 25 $ une fois) et l'hébergement du backend (par exemple Hetzner ou OVH avec Coolify, ou Firebase / Supabase).`,
        ],
      },
      {
        h2: 'Comment réduire le budget sans sacrifier la qualité',
        bullets: [
          'Commencer par une première version centrée sur un seul parcours clé, puis itérer avec les chiffres.',
          'Choisir Flutter pour sortir iOS et Android avec une seule base de code.',
          "Travailler avec un développeur qui utilise des agents IA pour coder et tester : plus rapide, donc moins cher, si chaque changement est relu.",
        ],
      },
    ],
    projects: ['vmb-academy-app-entrainement', 'beonstage-reseau-social-musique'],
    faq: [
      ['Quel est le prix minimum d’une application mobile ?', `Chez Dicquemare Solution, une première version iOS & Android démarre à ${P.Launch.amount.toLocaleString('fr-FR')} € HT.`],
      ['Combien coûte la maintenance d’une app ?', `À partir de ${P.Run.amount} € HT par mois avec l'offre Run (releases, mises à jour, crashs, correctifs).`],
      ['Faut-il un devis ?', 'Oui : chaque app est différente. Un appel de 30 minutes suffit pour un devis détaillé.'],
    ],
  },
  {
    path: '/guides/flutter-ou-natif/',
    lang: 'fr',
    kind: 'guide',
    date: '2026-12-12',
    eyebrow: 'Guide · Technologie',
    h1: 'Flutter ou natif : comment choisir pour votre app ?',
    metaTitle: 'Flutter ou natif (Kotlin, Swift) : comment choisir en 2026 ? | Dicquemare Solution',
    description: 'Flutter ou développement natif pour votre application mobile : avantages, limites, coûts et cas d’usage, par un développeur qui pratique les deux depuis 8 ans.',
    summary:
      "Flutter permet de sortir une app iOS et Android avec une seule base de code, plus vite et moins cher ; le natif (Kotlin pour Android, Swift pour iOS) reste préférable quand l'app dépend fortement du matériel, du hors-ligne ou des toutes dernières fonctions du système. Je pratique les deux depuis 2018 et je recommande selon le produit, pas selon une préférence.",
    sections: [
      {
        h2: 'Choisissez Flutter si…',
        bullets: [
          'Vous voulez iOS et Android en même temps, pour le budget d’une seule app.',
          'Votre app est surtout faite d’écrans, de contenus, de comptes, de paiements, de vidéo ou de chat.',
          'Vous voulez itérer vite : une mise à jour part sur les deux stores ensemble.',
        ],
      },
      {
        h2: 'Choisissez le natif si…',
        bullets: [
          'Votre app tourne sur le terrain sans réseau et doit synchroniser des données de façon très fiable.',
          'Elle utilise intensivement le matériel (Bluetooth, NFC, capteurs, arrière-plan).',
          'Vous avez déjà une app native et une équipe native à faire évoluer.',
        ],
      },
      {
        h2: 'Deux exemples réels',
        paras: [
          "BeOnStage (réseau social musical : vidéo, lives, messagerie, abonnements) a été construit en Flutter et publié sur les deux stores en six mois. MJ Fleet (app terrain hors-ligne, scans QR, cartes) est en Kotlin natif, parce que la fiabilité hors-ligne y est critique.",
        ],
      },
      {
        h2: 'Et Kotlin Multiplatform / Compose Multiplatform ?',
        paras: [
          "C'est une voie intermédiaire : Kotlin Multiplatform partage la logique métier, et Compose Multiplatform permet de partager aussi les écrans. Intéressant quand une app Android native existe déjà et qu'on veut faire iOS sans tout refaire. Je pratique Flutter, Kotlin natif, Swift natif et Compose Multiplatform : je recommande selon le produit.",
        ],
      },
    ],
    projects: ['beonstage-reseau-social-musique', 'mj-fleet-app-terrain-assainissement'],
    faq: [
      ['Flutter est-il moins performant que le natif ?', "Pour la grande majorité des apps, la différence ne se voit pas. Elle compte pour les usages très intensifs en matériel ou en arrière-plan."],
      ['Peut-on passer de Flutter au natif plus tard ?', "Oui, mais c'est une réécriture. Mieux vaut bien choisir au départ : c'est l'objet de l'appel de cadrage."],
      ['Que recommandez-vous par défaut ?', 'Flutter pour une nouvelle app grand public ou B2B classique ; natif pour une app terrain critique ou très liée au matériel.'],
    ],
  },
  {
    path: '/guides/reprendre-application-mobile/',
    lang: 'fr',
    kind: 'guide',
    date: '2026-12-12',
    eyebrow: 'Guide · Reprise',
    h1: 'Reprendre une application mobile abandonnée ou instable',
    metaTitle: 'Reprendre une application mobile abandonnée ou instable : la méthode | Dicquemare Solution',
    description: "Votre prestataire a disparu ou votre app plante ? Méthode pour reprendre une application mobile existante : audit, stabilisation, migration progressive, sans tout réécrire.",
    summary: `Pour reprendre une application mobile abandonnée ou instable, il faut d'abord un audit (code, architecture, tests, publication), puis une stabilisation par étapes qui garde l'app en production, plutôt qu'une réécriture complète. L'audit Rescue de Dicquemare Solution prend une semaine et démarre à ${P.Rescue.amount} € HT.`,
    sections: [
      {
        h2: 'Les signes qu’une app doit être reprise',
        bullets: [
          'Les crashs augmentent ou les notes baissent sur les stores.',
          "L'app n'a pas été mise à jour depuis plusieurs versions d'iOS ou d'Android.",
          'Le prestataire ne répond plus, ou chaque évolution casse autre chose.',
          'Personne ne sait plus comment publier une nouvelle version.',
        ],
      },
      {
        h2: 'Étape 1 : récupérer les accès',
        bullets: [
          'Le code source (dépôt Git) et l’historique.',
          'Les comptes Apple Developer et Google Play Console, à votre nom.',
          'Les accès au backend, à la base de données et aux services (Firebase, paiements, notifications).',
        ],
      },
      {
        h2: 'Étape 2 : l’audit',
        paras: [
          "Une semaine pour lire le code et l'architecture, mesurer les crashs et les performances, vérifier les dépendances et la chaîne de publication. Le livrable : un plan de stabilisation priorisé, chiffré étape par étape.",
        ],
      },
      {
        h2: 'Étape 3 : stabiliser sans tout réécrire',
        paras: [
          "On sécurise d'abord : tests automatisés, pipeline de publication fiable, corrections des crashs les plus fréquents. Puis on migre progressivement les parties fragiles. C'est la méthode utilisée pour MJ Fleet, reprise instable et stabilisée en un an, aujourd'hui chez trois fois plus d'entreprises clientes.",
        ],
      },
    ],
    projects: ['mj-fleet-app-terrain-assainissement'],
    faq: [
      ['Mon prestataire a disparu sans me donner le code, que faire ?', "Vérifiez d'abord les comptes stores et le dépôt Git : ils sont souvent récupérables. Sans code source, il faut reconstruire l'app ; l'audit permet de chiffrer cette option."],
      ['Combien coûte une reprise ?', `L'audit démarre à ${P.Rescue.amount} € HT ; la stabilisation est chiffrée dans le plan livré à la fin de l'audit.`],
      ['Combien de temps pour stabiliser ?', 'Les premiers correctifs arrivent en quelques semaines ; une stabilisation complète prend souvent plusieurs mois, sans interruption du service.'],
    ],
  },

  // ---------------------------------------------------------------- Offers (EN)
  {
    path: '/en/offers/launch/',
    lang: 'en',
    kind: 'offer',
    offer: 'Launch',
    alt: '/offres/launch/',
    eyebrow: 'Launch',
    h1: 'Build your mobile app, from idea to the stores',
    metaTitle: `Mobile app development (iOS & Android) · from €${P.Launch.amount.toLocaleString('en-GB')} | Dicquemare Solution`,
    description: `Launch: a new iOS & Android app in Flutter or native, from Figma mockups to the App Store and Google Play in 2 to 4 weeks. From €${P.Launch.amount.toLocaleString('en-GB')} excl. VAT; around €8,000 for a fuller app.`,
    summary: `Launch builds your iOS & Android app, from Figma mockups to publication on the App Store and Google Play. A first release ships in 2 to 4 weeks, from €${P.Launch.amount.toLocaleString('en-GB')} excl. VAT; a fuller app takes 4 to 8 weeks and is closer to €8,000. Detailed quote after a 30-minute call.`,
    serviceType: 'Mobile app development',
    sections: [
      { h2: 'What is included', bullets: ['Product framing: goals, user journeys, first-release priorities.', 'Figma mockups approved with you before development.', 'Flutter (or native) app for iOS and Android.', 'Node.js, Firebase or Supabase backend if your app needs one, hosted on Hetzner or OVHcloud with Coolify.', 'CI/CD and publication on the App Store and Google Play.', 'Analytics from day one.'] },
      { h2: 'How it works', bullets: ['Week 1: 30-minute call, framing and mockups; a first testable build by the end of the week.', 'Weeks 2 to 3: development by my AI agents, automated tests, every change reviewed by me, regular test builds.', 'Week 4 at the latest: store release, handover, and optional follow-up with Run.', 'Fuller app (backend, payments, real time…): 4 to 8 weeks, around €8,000.'] },
      { h2: 'What drives the price', paras: ['Number of screens and features, backend, payments, video or real-time features, offline mode and integrations. The quote details every step.'] },
    ],
    projects: ['beonstage-reseau-social-musique', 'vmb-academy-app-entrainement'],
    faq: [
      ['How long does it take?', '2 to 4 weeks to a published first release, with a testable build in the first week; 4 to 8 weeks for a fuller app (around €8,000).'],
      ['Who owns the code?', 'You do: code, store accounts and access are in your name.'],
      ['Do you work with clients outside France?', 'Yes, remotely across Europe and in Canada, in English, French, Portuguese or Spanish.'],
    ],
  },
  {
    path: '/en/offers/run/',
    lang: 'en',
    kind: 'offer',
    offer: 'Run',
    alt: '/offres/run/',
    eyebrow: 'Run',
    h1: 'Monthly releases and maintenance for your mobile app',
    metaTitle: `Mobile app maintenance · from €${P.Run.amount}/month | Dicquemare Solution`,
    description: `Run: regular store releases, iOS / Android / SDK updates, crash monitoring, fixes and a monthly analytics report. From €${P.Run.amount} excl. VAT per month.`,
    summary: `Run releases and maintains your app every month: store releases, iOS, Android and SDK updates, crash and performance monitoring, fixes and small improvements, and an analytics report. From €${P.Run.amount} excl. VAT per month.`,
    serviceType: 'Mobile app maintenance',
    sections: [
      { h2: 'Included every month', bullets: ['Regular releases on the App Store and Google Play.', 'Updates for every new iOS and Android version and SDK.', 'Crash and performance monitoring (Crashlytics, Sentry).', 'Fixes and small improvements.', 'Monthly report: key numbers, fixes, next priorities.'] },
      { h2: 'Why it matters', paras: ['An app that is no longer updated ends up crashing on new phones, and stores can remove it. Run keeps your app up to date, stable and published.'] },
    ],
    projects: ['mj-fleet-app-terrain-assainissement', 'app-m-pokora-linkfan'],
    faq: [
      ['Can you maintain an app you did not build?', `Yes. We usually start with an audit (Rescue, from €${P.Rescue.amount} excl. VAT).`],
      ['Where does the release pipeline run?', 'In your environment or fully managed by me: your choice.'],
    ],
  },
  {
    path: '/en/offers/rescue/',
    lang: 'en',
    kind: 'offer',
    offer: 'Rescue',
    alt: '/offres/rescue/',
    eyebrow: 'Rescue',
    h1: 'Audit and takeover of an existing mobile app',
    metaTitle: `Mobile app audit and takeover · from €${P.Rescue.amount} | Dicquemare Solution`,
    description: `Rescue: a one-week audit of an unstable or abandoned iOS / Android app (code, architecture, CI) and a prioritised stabilisation plan. From €${P.Rescue.amount} excl. VAT.`,
    summary: `Rescue audits an unstable or abandoned mobile app in one week (code, architecture, tests, CI) and delivers a prioritised stabilisation plan; then I take the app over step by step, without a full rewrite. From €${P.Rescue.amount} excl. VAT.`,
    serviceType: 'Mobile app audit and takeover',
    sections: [
      { h2: 'The audit (one week)', bullets: ['Code and architecture review, technical debt and risks.', 'Crashes, performance, outdated dependencies and SDKs.', 'Tests and release pipeline.', 'Deliverable: a clear report and a prioritised, costed stabilisation plan.'] },
      { h2: 'The takeover', paras: ['I stabilise in steps while the app stays live: reliable tests and pipeline first, then progressive migration of the most fragile parts, and documented handover. That is how MJ Fleet, an unstable field app, was stabilised in a year and is now used by three times more companies.'] },
    ],
    projects: ['mj-fleet-app-terrain-assainissement', 'wisecure-app-securite'],
    faq: [
      ['Do we need a full rewrite?', 'Almost never. I fix what breaks first, then migrate progressively.'],
      ['Does the audit commit me to more?', 'No. The report is yours to use with any team.'],
    ],
  },
];

export const guides = pages.filter((p) => p.kind === 'guide');

/** Footer link columns (content pages). */
export function footerLinks(lang: 'fr' | 'en') {
  if (lang === 'en')
    return [
      { title: 'Offers', links: [['Launch: new app', '/en/offers/launch/'], ['Run: maintenance', '/en/offers/run/'], ['Rescue: audit & takeover', '/en/offers/rescue/']] as [string, string][] },
      { title: 'Site', links: [['Home (English)', '/en/'], ['Version française', '/'], ['Work', '/en/#realisations'], ['Legal notice', '/en/legal-notice/']] as [string, string][] },
      { title: 'Work', links: projects.map((p) => [p.en.title, `/en/work/${p.slug}/`] as [string, string]) },
    ];
  return [
    { title: 'Expertises', links: [['Développeur mobile à Marseille', '/developpeur-mobile-marseille/'], ['Développeur Flutter freelance', '/developpeur-flutter-freelance/'], ['Développeur Android Kotlin', '/developpeur-android-kotlin/'], ['Développeur iOS', '/developpeur-ios/']] as [string, string][] },
    { title: 'Offres', links: [['Launch : créer une app', '/offres/launch/'], ['Run : maintenance', '/offres/run/'], ['Rescue : audit et reprise', '/offres/rescue/']] as [string, string][] },
    { title: 'Guides', links: [...guides.map((g) => [g.h1, g.path] as [string, string]), ['Tous les guides', '/guides/']] },
    { title: 'Site', links: [['Accueil', '/'], ['Réalisations', '/#realisations'], ['English version', '/en/'], ['Mentions légales', '/mentions-legales/']] as [string, string][] },
  ];
}
