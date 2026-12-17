// Single source of truth for the business facts: used by the page, the JSON-LD, llms.txt and robots/sitemap.
// Keep these identical to Google Business Profile, Malt, LinkedIn and directories (NAP consistency matters for SEO and AI answers).

/** This site: the founder's freelance portfolio (moved from the apex to this subdomain when the studio site launched). */
export const SITE = 'https://tiago.dicquemare-solution.fr';
/** The company (studio) site, on the apex domain: studio/ in this project. */
export const COMPANY_SITE = 'https://dicquemare-solution.fr';
/** schema.org @id of the company, shared by both sites so search engines see one single entity. */
export const ORG_ID = `${COMPANY_SITE}/#business`;

export const BUSINESS = {
  name: 'Dicquemare Solution',
  tagline: 'Développeur mobile AI-native à Marseille · Flutter, iOS & Android',
  founder: 'Tiago Dicquemare',
  founderTitle: 'Ingénieur mobile AI-native',
  email: 'tdicquemare@gmail.com',
  phone: '+33 6 38 25 92 79',
  phoneE164: '+33638259279',
  // Neighbourhood only, no street address (owner's choice, privacy).
  address: { district: 'Quartier de Mazargues', postalCode: '13009', city: 'Marseille', region: "Provence-Alpes-Côte d'Azur", country: 'FR' },
  geo: { lat: 43.25, lng: 5.40 }, // approximate (~1 km), centre of the Mazargues area
  areaServed: ['Marseille', 'Aix-en-Provence', "Provence-Alpes-Côte d'Azur", 'Paris', 'France', 'Europe', 'Canada'],
  linkedin: 'https://www.linkedin.com/in/tiago-dicquemare-freelance/',
  malt: 'https://www.malt.fr/profile/tdicquemare',
  calendly: 'https://calendly.com/tdicquemare/30min',
  languages: ['fr', 'en', 'pt', 'es'],
  dayRate: 450,
  skills: ['Flutter', 'Dart', 'Kotlin', 'Jetpack Compose', 'Android', 'iOS', 'Swift (iOS natif)', 'Kotlin Multiplatform', 'Compose Multiplatform', 'React Native', 'Flutter Web', 'Node.js', 'NestJS', 'Firebase', 'Supabase', 'Hébergement Hetzner / OVHcloud avec Coolify', 'CI/CD mobile', 'fastlane', 'Publication App Store et Google Play', 'Figma', 'Matomo'],
} as const;

/** Set to true once the "à partir de" prices are validated: shows them on the page, in the JSON-LD and in llms.txt. */
export const SHOW_PRICES = true;

/** Starting prices, excl. VAT (validated by Tiago on 2026-12-09). */
export const PRICES = {
  Launch: { amount: 4000, unit: '', label: 'À partir de 4 000 € HT' },
  Run: { amount: 900, unit: 'MON', label: 'À partir de 900 € HT / mois' },
  Rescue: { amount: 800, unit: '', label: 'Audit à partir de 800 € HT' },
} as const;

/** Legal facts (registre / INSEE, checked on societe.com 2026-12-15). Shown on /mentions-legales/ and /en/legal-notice/.
 *  The full street address is ONLY on the legal pages (required by law and by directories such as La Fabrique du Net);
 *  everywhere else the site keeps the neighbourhood-level address above. */
export const LEGAL = {
  legalName: 'DICQUEMARE SOLUTION',
  form: 'SARL (société à responsabilité limitée)',
  formEn: 'SARL (French limited liability company)',
  capital: '1 000 €',
  siren: '903 261 253',
  siret: '903 261 253 00012',
  rcs: 'RCS Marseille 903 261 253',
  vat: 'FR16903261253',
  naf: '6202A (Conseil en systèmes et logiciels informatiques)',
  nafEn: '6202A (IT systems and software consultancy)',
  street: '693 avenue de Mazargues, Saint Germain B',
  postalCode: '13009',
  city: 'Marseille',
  director: 'Tiago Dicquemare, gérant',
  directorEn: 'Tiago Dicquemare, managing director',
  host: { name: 'OVH SAS', address: '2 rue Kellermann, 59100 Roubaix, France', phone: '+33 9 72 10 10 07', url: 'https://www.ovhcloud.com' },
} as const;
export const legalAddress = `${LEGAL.street}, ${LEGAL.postalCode} ${LEGAL.city}`;

export const fullAddress = `${BUSINESS.address.district}, ${BUSINESS.address.postalCode} ${BUSINESS.address.city}`;
