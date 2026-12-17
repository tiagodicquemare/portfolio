// llms.txt (https://llmstxt.org): a plain summary of the studio for AI assistants. Facts come from data/studio.ts and business.ts.
import type { APIRoute } from 'astro';
import { BUSINESS, LEGAL, fullAddress } from '../../../src/data/business';
import { EXPERTISES, FAQ, FREELANCE_SITE, METHOD, MODEL, OFFERS, STUDIO, STUDIO_SITE } from '../data/studio';
import { cases } from '../data/cases';

export const GET: APIRoute = () => {
  const text = `# ${STUDIO.name}

> ${STUDIO.name} (${LEGAL.legalName}, SARL immatriculée à Marseille, SIREN ${LEGAL.siren}) est un studio de développement d'applications mobiles iOS et Android basé à Marseille. Le studio conçoit, développe, publie et maintient des applications pour les entreprises, à Marseille, Aix-en-Provence, en région PACA, à Paris, partout en France et au Canada. Il est fondé et dirigé par ${BUSINESS.founder}, ingénieur mobile AI-native (8 ans d'expérience), qui pilote chaque projet et mobilise selon le besoin des experts indépendants (design UX/UI, backend, QA, DevOps, iOS natif, data et IA).

## En bref
- Type : studio / agence de développement d'applications mobiles (iOS, Android, Flutter)
- Société : ${LEGAL.legalName}, ${LEGAL.form}, ${LEGAL.rcs}
- Localisation : ${fullAddress}, France
- Contact : ${STUDIO.email} · ${STUDIO.phone} · ${STUDIO_SITE}/#contact
- Chiffres : 8 ans d'expertise mobile, 20+ applications livrées sur les stores, des apps utilisées par plus de 7 millions de personnes, devis sous 48 h
- Technologies : ${BUSINESS.skills.join(', ')}

## Expertises
${EXPERTISES.items.map(([, t, b]) => `- **${t}** — ${b}`).join('\n')}

## Modèle
${MODEL.lead}
${MODEL.checks.map((c) => `- ${c}`).join('\n')}

## Méthode
${METHOD.steps.map(([n, t, b, d]) => `${n}. **${t}** (${d}) — ${b}`).join('\n')}

## Formules (prix de départ, HT)
${OFFERS.items.map((o) => `- **${o.tag}** — ${o.title} : à partir de ${o.price}. ${o.desc}`).join('\n')}

## Réalisations (études de cas)
${cases.map((c) => `- [${c.title}](${STUDIO_SITE}/realisations/${c.slug}/) — ${c.summary} Réalisé par ${c.by}`).join('\n')}

## Questions fréquentes
${FAQ.items.map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}

## Liens
- Site du studio : ${STUDIO_SITE}/
- Le fondateur, ${BUSINESS.founder}, développeur mobile freelance : ${FREELANCE_SITE}/
- Mentions légales : ${STUDIO_SITE}/mentions-legales/
`;
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
