// Case studies: one entry = one carousel card on the home page + one page /realisations/<slug>.
// Order = carousel order (first = most eye-catching). Screenshots: src/assets (store listings for LinkFan and Wisecure).
import type { ImageMetadata } from 'astro';
import pokora1 from '../assets/pokora-1.jpg';
import pokora2 from '../assets/pokora-2.jpg';
import mj1 from '../assets/mjfleet-1.png';
import mjMap from '../assets/mjfleet-map.png';
import mj2 from '../assets/mjfleet-2.png';
import mj3 from '../assets/mjfleet-3.png';
import vmb1 from '../assets/vmb-1.png';
import vmb2 from '../assets/vmb-2.png';
import vmb3 from '../assets/vmb-3.png';
import lydia1 from '../assets/lydia-1.png';
import lydia2 from '../assets/lydia-2.png';
import lydia3 from '../assets/lydia-3.png';
import wisecure1 from '../assets/wisecure-1.jpg';
import wisecure2 from '../assets/wisecure-2.jpg';
import bos1 from '../assets/beonstage-1.jpg';
import bos2 from '../assets/beonstage-2.jpg';

export type Project = {
  slug: string;
  app: string; // app name used in the case page FAQ (same in FR and EN)
  client: string; // eyebrow
  title: string;
  short: string; // 1-2 lines on the card
  tags: string[]; // relevant skills, shown as chips
  shots: ImageMetadata[];
  shotsAlt: string;
  summary: string; // first paragraph of the case page (also its meta description)
  body: string[]; // case page paragraphs
  role: string;
  period: string;
  metrics: [string, string][];
  stack: string;
  stores: { appStore?: string; playStore?: string }; // public store listings (shown on the case page)
  accent: string; // card media background
  /** English version: home carousel (title, short) and /en/work/<slug>/ page. */
  en: { title: string; short: string; summary: string; body: string[]; role: string; period: string; metrics: [string, string][]; tags: string[]; shotsAlt: string; stack?: string };
};

export const projects: Project[] = [
  {
    slug: 'app-m-pokora-linkfan',
    app: 'M. Pokora (LinkFan)',
    client: 'LinkFan · M. Pokora · Flutter',
    title: "L'app officielle de M. Pokora",
    short: 'Club de fans privé et payant : contenus exclusifs, lives, chat et playlists.',
    tags: ['Flutter', 'iOS & Android', 'Lives & chat', 'Agents IA'],
    shots: [pokora1, pokora2],
    shotsAlt: "Écrans de l'app M. Pokora sur l'App Store",
    summary:
      "L'application officielle de M. Pokora est un réseau social privé où plus de 1 000 fans paient chaque mois pour suivre l'artiste : contenus exclusifs, lives et chat in-app, playlists. Je développe l'app Flutter iOS & Android en freelance.",
    body: [
      "LinkFan est une app white-label : une même base Flutter, déclinée pour chaque artiste avec sa marque, ses contenus et sa communauté. M. Pokora en est la vitrine.",
      "Fonctionnalités : fil de contenus exclusifs (backstage, répétitions, shootings), lives vidéo avec chat en direct, messagerie et communauté, playlists musicales, agenda, abonnement mensuel et achats in-app sur l'App Store et Google Play.",
      "Je travaille avec mes agents IA pour développer et tester plus vite, et je relis chaque changement avant publication.",
    ],
    role: 'Développeur mobile Flutter (freelance)',
    period: 'Mission freelance, depuis 10/2024',
    metrics: [['1 000+', 'fans payants / mois'], ['2 stores', 'iOS & Android']],
    stack: 'Flutter · Dart · Lives vidéo · Achats in-app · Node.js',
    stores: { appStore: 'https://apps.apple.com/fr/app/m-pokora/id6757488868', playStore: 'https://play.google.com/store/apps/details?id=com.linkfan.mpokora' },
    accent: 'linear-gradient(160deg, #2a0f1f, #0a0f1f)',
    en: { title: "M. Pokora's official app", short: 'A private, paid fan club: exclusive content, live video, chat and playlists. 1,000+ paying fans every month.', summary: "M. Pokora's official app is a private social network where more than 1,000 fans pay every month to follow the artist: exclusive content, in-app live video and chat, playlists. I develop the Flutter iOS & Android app as a freelancer.", body: ["LinkFan is a white-label app: one Flutter codebase, branded for each artist with their own content and community. M. Pokora is its flagship.", "Features: exclusive content feed (backstage, rehearsals, photo shoots), live video with real-time chat, messaging and community, music playlists, calendar, monthly subscription and in-app purchases on the App Store and Google Play.", "I work with my AI agents to build and test faster, and I review every change before release."], role: "Flutter mobile developer (freelance)", period: "Freelance mission, since 10/2024", metrics: [["1,000+", "paying fans / month"], ["2 stores", "iOS & Android"]], tags: ["Flutter", "iOS & Android", "Live & chat", "AI agents"], shotsAlt: "Screens of the M. Pokora app on the App Store" , stack: "Flutter · Dart · Live video · In-app purchases · Node.js" },
  },
  {
    slug: 'beonstage-reseau-social-musique',
    app: 'BeOnStage',
    client: 'BeOnStage · MyJungly · Flutter',
    title: 'Le réseau social des artistes de demain',
    short: 'Artistes, fans et pros de la musique : vidéos, classements et mise en relation avec les labels.',
    tags: ['Flutter', 'BLoC', 'Vidéo', 'Agents IA'],
    shots: [bos1, bos2],
    shotsAlt: "Écrans de l'app BeOnStage sur l'App Store",
    summary:
      "BeOnStage est un réseau social musical où les artistes publient leur musique, fédèrent des fans et gagnent en visibilité auprès de professionnels certifiés (labels, tourneurs, programmateurs). J'ai développé l'app Flutter iOS & Android de zéro, jusqu'à sa sortie sur l'App Store et Google Play.",
    body: [
      "Trois types de comptes avec chacun leur parcours : les artistes publient vidéos et morceaux, les fans les découvrent, les suivent et les soutiennent, les pros les repèrent et les accompagnent.",
      "Fonctionnalités : fil vidéo vertical, profils et classements d'artistes qui montent avec leur communauté, lives, messagerie, notifications push, abonnement in-app, modération et signalements.",
      "Architecture Flutter propre (Clean Architecture, BLoC, base locale drift) et développement accéléré par mes agents IA, avec des tests générés pour chaque fonctionnalité : de la première ligne de code à la publication sur les stores en six mois.",
    ],
    role: 'Développeur mobile Flutter (freelance)',
    period: 'Juin 2026 — sortie sur les stores en novembre 2026',
    metrics: [['6 mois', 'de zéro aux stores'], ['3 profils', 'artistes, fans, pros']],
    stack: 'Flutter · Clean Architecture · BLoC · drift · Vidéo · Achats in-app',
    stores: { appStore: 'https://apps.apple.com/fr/app/beonstage/id6780401680', playStore: 'https://play.google.com/store/apps/details?id=com.myjungly.beonstage' },
    accent: 'linear-gradient(160deg, #3a1450, #0a0f1f)',
    en: { title: "The social network for tomorrow's artists", short: 'Artists, fans and music pros: video feed, rankings and a direct line to labels. Built from scratch, on both stores in 6 months.', summary: "BeOnStage is a music social network where artists publish their music, build a fan base and gain visibility with certified industry professionals (labels, bookers, programmers). I built the Flutter iOS & Android app from scratch, all the way to its release on the App Store and Google Play.", body: ["Three account types, each with its own journey: artists post videos and tracks, fans discover, follow and support them, and pros scout and support them.", "Features: vertical video feed, artist profiles and rankings that climb with their community, live video, messaging, push notifications, in-app subscription, moderation and reporting.", "Clean Flutter architecture (Clean Architecture, BLoC, drift local database) and development accelerated by my AI agents, with tests generated for every feature: from the first line of code to the stores in six months."], role: "Flutter mobile developer (freelance)", period: "June 2026 — released on the stores in November 2026", metrics: [["6 months", "from zero to the stores"], ["3 profiles", "artists, fans, pros"]], tags: ["Flutter", "BLoC", "Video", "AI agents"], shotsAlt: "Screens of the BeOnStage app on the App Store" , stack: "Flutter · Clean Architecture · BLoC · drift · Video · In-app purchases" },
  },
  {
    slug: 'mj-fleet-app-terrain-assainissement',
    app: 'MJ Fleet',
    client: 'MJ Fleet · Android',
    title: "L'app terrain des entreprises d'assainissement",
    short: 'Missions, rapports, scans QR et cartes pour les équipes terrain partout en France, même hors-ligne.',
    tags: ['Kotlin', 'Jetpack Compose', 'Hors-ligne', 'Agents IA'],
    shots: [mj1, mjMap, mj2, mj3],
    shotsAlt: "Captures de l'app MJ Fleet",
    summary:
      "MJ Fleet est l'app Android utilisée par les équipes terrain d'entreprises d'assainissement partout en France, comme SERAMM, Labat Assainissement ou Gesset Assainissement : missions, véhicules, rapports, scans QR et cartes, y compris sans réseau. J'ai repris une app instable et l'ai stabilisée en un an.",
    body: [
      "L'app était instable au moment de la reprise. Je l'ai stabilisée étape par étape, sans tout réécrire : synchronisation hors-ligne fiable (Room + WorkManager), écrans migrés vers Jetpack Compose, publication automatisée avec fastlane.",
      "Une même app, déployée chez plusieurs entreprises d'assainissement en France (SERAMM, Labat Assainissement, Gesset Assainissement…) : trois fois plus de clients en 2026, et Android est désormais en avance sur iOS sur certaines fonctionnalités.",
      "Mes agents IA reproduisent les tickets sur émulateur, proposent des correctifs et les testent ; je relis et valide chaque changement.",
    ],
    role: 'Ingénieur mobile Android (freelance)',
    period: 'Mission freelance, depuis 10/2024',
    metrics: [['×3', 'clients en 2026'], ['~50 000', 'rapports en 2026']],
    stack: 'Kotlin · Room · WorkManager · Compose · fastlane',
    stores: { playStore: 'https://play.google.com/store/apps/details?id=com.myjungly.mj_fleet' },
    accent: 'linear-gradient(160deg, #3b5bfd, #1d2a7a)',
    en: { title: 'The field app for sanitation companies', short: 'Missions, reports, QR scans and maps for field teams across France, even offline. Taken over and stabilised in a year.', summary: "MJ Fleet is the Android app used by the field teams of sanitation companies across France, such as SERAMM, Labat Assainissement and Gesset Assainissement: missions, vehicles, reports, QR scans and maps, even without network. I took over an unstable app and stabilised it within a year.", body: ["The app was unstable when I took it over. I stabilised it step by step, without a full rewrite: reliable offline sync (Room + WorkManager), screens migrated to Jetpack Compose, automated releases with fastlane.", "One app, deployed at several sanitation companies in France (SERAMM, Labat Assainissement, Gesset Assainissement…): three times more clients in 2026, and Android is now ahead of iOS on some features.", "My AI agents reproduce tickets on an emulator, propose fixes and test them; I review and approve every change."], role: "Android mobile engineer (freelance)", period: "Freelance mission, since 10/2024", metrics: [["×3", "clients in 2026"], ["~50,000", "reports in 2026"]], tags: ["Kotlin", "Jetpack Compose", "Offline", "AI agents"], shotsAlt: "Screenshots of the MJ Fleet app" },
  },
  {
    slug: 'vmb-academy-app-entrainement',
    app: 'VMB Academy',
    client: 'VMB Academy · Flutter',
    title: "L'app d'entraînement des sportifs de haut niveau",
    short: "Construite de zéro et publiée sur l'App Store et Google Play en un mois.",
    tags: ['Flutter', 'BLoC', 'Publication stores'],
    shots: [vmb1, vmb2, vmb3],
    shotsAlt: "Captures de l'app VMB Academy",
    summary:
      "VMB Academy est l'app d'entraînement de sportifs de haut niveau : programme quotidien, exercices et feed d'athlètes. Construite de zéro en Flutter, publiée sur les deux stores en un mois.",
    body: [
      "Première version sur l'App Store et le Play Store en un mois, puis version finale atteinte en deux mois grâce à des mises à jour rapides et régulières.",
      'Architecture propre (Clean Architecture + BLoC) pour pouvoir faire évoluer le programme, les exercices et le feed sans tout casser.',
    ],
    role: 'Développeur mobile Flutter (freelance)',
    period: 'Mission freelance, depuis 10/2024',
    metrics: [['1 mois', "jusqu'aux stores"], ['2 mois', 'version finale']],
    stack: 'Flutter · Clean Architecture · BLoC',
    stores: { appStore: 'https://apps.apple.com/fr/app/vmb/id6733243226', playStore: 'https://play.google.com/store/apps/details?id=com.myjungly.vmb' },
    accent: 'linear-gradient(160deg, #1f3a2a, #0a0f1f)',
    en: { title: 'The training app for elite athletes', short: 'Built from scratch and published on the App Store and Google Play in one month.', summary: "VMB Academy is a training app for elite athletes: daily programme, exercises and an athletes' feed. Built from scratch in Flutter and published on both stores in one month.", body: ["First version on the App Store and Google Play within a month, then the final version reached in two months thanks to fast, regular updates.", "Clean architecture (Clean Architecture + BLoC) so the programme, exercises and feed can evolve without breaking anything."], role: "Flutter mobile developer (freelance)", period: "Freelance mission, since 10/2024", metrics: [["1 month", "to the stores"], ["2 months", "final version"]], tags: ["Flutter", "BLoC", "Store publication"], shotsAlt: "Screenshots of the VMB Academy app" },
  },
  {
    slug: 'lydia-sumeria-fintech-android',
    app: 'Lydia / Sumeria',
    client: 'Lydia / Sumeria · Android',
    title: 'La fintech aux 7M+ utilisateurs',
    short: 'Comptes, abonnements et sécurité (reconnaissance faciale, 2FA) dans une squad de 15.',
    tags: ['Kotlin', 'Compose', 'KMM', 'Sécurité'],
    shots: [lydia1, lydia2, lydia3],
    shotsAlt: "Captures de l'app Lydia",
    summary:
      "Chez Lydia / Sumeria (plus de 7 millions d'utilisateurs), j'ai travaillé dans une squad de 15 sur les comptes, les abonnements et la sécurité : reconnaissance faciale, authentification SIM et 2FA.",
    body: [
      "J'ai participé à la transition de Lydia vers Sumeria, livrée en 3 mois.",
      "Travail en grande équipe : revues de code, bonnes pratiques partagées, et une attention constante à la sécurité et à la fiabilité d'une app bancaire.",
    ],
    role: 'Développeur Android',
    period: '2021 — 2022 · 2024',
    metrics: [['7M+', 'utilisateurs'], ['3 mois', 'transition']],
    stack: 'Kotlin · Compose · KMM',
    stores: { appStore: 'https://apps.apple.com/fr/app/sumeria-compte-bancaire/id575913704', playStore: 'https://play.google.com/store/apps/details?id=com.lydia' },
    accent: 'linear-gradient(160deg, #0b3a5c, #0a0f1f)',
    en: { title: 'The fintech app with 7M+ users', short: 'Accounts, subscriptions and security (face recognition, 2FA) in a 15-person squad.', summary: "At Lydia / Sumeria (more than 7 million users), I worked in a 15-person squad on accounts, subscriptions and security: face recognition, SIM authentication and 2FA.", body: ["I took part in the transition from Lydia to Sumeria, delivered in 3 months.", "Working in a large team: code reviews, shared best practices, and constant attention to the security and reliability of a banking app."], role: "Android developer", period: "2021 — 2022 · 2024", metrics: [["7M+", "users"], ["3 months", "transition"]], tags: ["Kotlin", "Compose", "KMM", "Security"], shotsAlt: "Screenshots of the Lydia app" },
  },
  {
    slug: 'wisecure-app-securite',
    app: 'Wisecure',
    client: 'Wisecure · Product & Tech Owner',
    title: "Un produit complet, de l'UI au serveur",
    short: 'App client, app agents et dashboard admin : nouvelle UI et backend NestJS.',
    tags: ['Flutter', 'NestJS', 'Product Owner', 'Agents IA'],
    shots: [wisecure1, wisecure2],
    shotsAlt: "Écrans de l'app Wisecure sur l'App Store",
    summary:
      "Wisecure met en relation particuliers et professionnels de la sécurité. En tant que Product & Tech Owner, je porte l'app client, l'app agents et le dashboard admin, du design au serveur.",
    body: [
      "Nouvelle UI conçue dans Figma, architecture Flutter assainie, backend migré de Firebase vers NestJS (Prisma, Stripe).",
      'Analytics Matomo et tableaux de bord pour décider avec des chiffres ; développement et tests accélérés par mes agents IA, chaque changement relu.',
    ],
    role: 'Product & Tech Owner',
    period: "Depuis 06/2025",
    metrics: [['2 apps', '+ dashboard admin'], ['NestJS', 'depuis Firebase']],
    stack: 'Flutter · NestJS · Prisma · Stripe',
    stores: { appStore: 'https://apps.apple.com/fr/app/wisecure/id6448725655', playStore: 'https://play.google.com/store/apps/details?id=com.wisecure.wisecureapp' },
    accent: 'linear-gradient(160deg, #10325a, #0a0f1f)',
    en: { title: 'A complete product, from UI to server', short: 'Client app, field-agent app and admin dashboard: new UI and a NestJS backend.', summary: "Wisecure connects households with security professionals. As Product & Tech Owner, I own the client app, the field-agent app and the admin dashboard, from design to server.", body: ["New UI designed in Figma, cleaned-up Flutter architecture, backend migrated from Firebase to NestJS (Prisma, Stripe).", "Matomo analytics and dashboards to decide with numbers; development and testing accelerated by my AI agents, every change reviewed."], role: "Product & Tech Owner", period: "Since 06/2025", metrics: [["2 apps", "+ admin dashboard"], ["NestJS", "from Firebase"]], tags: ["Flutter", "NestJS", "Product Owner", "AI agents"], shotsAlt: "Screens of the Wisecure app on the App Store" },
  },
];
