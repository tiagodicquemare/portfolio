// JSON-LD (schema.org) for the studio home: the company (main entity), its founder, the website, the offers and the FAQ.
// The founder's own page is the freelance site; both sites use the same @id for him so search engines link the two.
import { BUSINESS, LEGAL, PRICES } from '../../../src/data/business';
import { FAQ, FREELANCE_SITE, META, OFFERS, STUDIO, STUDIO_SITE } from './studio';

const ORG = `${STUDIO_SITE}/#business`;
const PERSON = `${FREELANCE_SITE}/#tiago`;
const PRICE_KEYS = ['Launch', 'Run', 'Rescue'] as const;

export function studioGraph() {
  const a = BUSINESS.address;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': ORG,
        name: STUDIO.name,
        legalName: LEGAL.legalName,
        description: META.description,
        slogan: STUDIO.tagline,
        url: `${STUDIO_SITE}/`,
        logo: `${STUDIO_SITE}/apple-touch-icon.png`,
        image: `${STUDIO_SITE}/apple-touch-icon.png`,
        email: STUDIO.email,
        telephone: STUDIO.phoneE164,
        vatID: LEGAL.vat,
        taxID: LEGAL.siren.replace(/ /g, ''),
        identifier: [
          { '@type': 'PropertyValue', propertyID: 'SIREN', value: LEGAL.siren.replace(/ /g, '') },
          { '@type': 'PropertyValue', propertyID: 'SIRET', value: LEGAL.siret.replace(/ /g, '') },
        ],
        priceRange: '€€',
        currenciesAccepted: 'EUR',
        address: { '@type': 'PostalAddress', postalCode: a.postalCode, addressLocality: a.city, addressRegion: a.region, addressCountry: a.country },
        geo: { '@type': 'GeoCoordinates', latitude: BUSINESS.geo.lat, longitude: BUSINESS.geo.lng },
        areaServed: BUSINESS.areaServed.map((name) => ({ '@type': ['France', 'Europe', 'Canada'].includes(name) ? 'Place' : 'City', name })),
        knowsAbout: BUSINESS.skills,
        knowsLanguage: BUSINESS.languages,
        founder: { '@id': PERSON },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Conception, développement et maintenance d’applications mobiles iOS & Android',
          itemListElement: OFFERS.items.map((o, i) => {
            const p = PRICES[PRICE_KEYS[i]];
            return {
              '@type': 'Offer',
              name: `${o.tag} — ${o.title}`,
              description: `${o.desc} ${o.items.join(', ')}.`,
              areaServed: 'FR',
              itemOffered: { '@type': 'Service', name: o.title, serviceType: 'Développement d’applications mobiles', provider: { '@id': ORG } },
              priceSpecification: {
                '@type': p.unit ? 'UnitPriceSpecification' : 'PriceSpecification',
                minPrice: p.amount,
                priceCurrency: 'EUR',
                valueAddedTaxIncluded: false,
                ...(p.unit ? { unitCode: p.unit } : {}),
              },
            };
          }),
        },
      },
      {
        '@type': 'Person',
        '@id': PERSON,
        name: BUSINESS.founder,
        jobTitle: `Fondateur et lead technique, ${STUDIO.name}`,
        worksFor: { '@id': ORG },
        url: `${FREELANCE_SITE}/`,
        sameAs: [BUSINESS.linkedin, BUSINESS.malt],
      },
      { '@type': 'WebSite', '@id': `${STUDIO_SITE}/#website`, url: `${STUDIO_SITE}/`, name: STUDIO.name, inLanguage: 'fr-FR', publisher: { '@id': ORG } },
      {
        '@type': 'FAQPage',
        '@id': `${STUDIO_SITE}/#faq`,
        mainEntity: FAQ.items.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })),
      },
    ],
  };
}
