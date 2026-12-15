// JSON-LD (schema.org) graph: the business, its founder, the website and its offers. Read by search engines and AI assistants.
import { BUSINESS, COMPANY_SITE, LEGAL, ORG_ID, PRICES, SHOW_PRICES, SITE } from './business';

const ORG = ORG_ID; // the company's own site is the studio (apex); this site is the founder's
const PERSON = `${SITE}/#tiago`;

export type Offer = { tag: string; title: string; dur: string; items: readonly string[] };
const price = (tag: string) => PRICES[tag as keyof typeof PRICES];

export function businessGraph({ description, offers, faq }: { description: string; offers: readonly Offer[]; faq: readonly (readonly [string, string])[] }) {
  const a = BUSINESS.address;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': ORG,
        name: BUSINESS.name,
        legalName: LEGAL.legalName,
        vatID: LEGAL.vat,
        taxID: LEGAL.siren.replace(/ /g, ''),
        identifier: [{ '@type': 'PropertyValue', propertyID: 'SIREN', value: LEGAL.siren.replace(/ /g, '') }, { '@type': 'PropertyValue', propertyID: 'SIRET', value: LEGAL.siret.replace(/ /g, '') }],
        alternateName: `${BUSINESS.name} — ${BUSINESS.founder}`,
        slogan: BUSINESS.tagline,
        description,
        url: `${COMPANY_SITE}/`,
        logo: `${SITE}/apple-touch-icon.png`,
        image: `${SITE}/apple-touch-icon.png`,
        email: BUSINESS.email,
        telephone: BUSINESS.phoneE164,
        priceRange: '€€',
        currenciesAccepted: 'EUR',
        address: { '@type': 'PostalAddress', postalCode: a.postalCode, addressLocality: a.city, addressRegion: a.region, addressCountry: a.country },
        geo: { '@type': 'GeoCoordinates', latitude: BUSINESS.geo.lat, longitude: BUSINESS.geo.lng },
        areaServed: BUSINESS.areaServed.map((name) => ({ '@type': ['France', 'Europe', 'Canada'].includes(name) ? 'Place' : 'City', name })),
        knowsAbout: BUSINESS.skills,
        knowsLanguage: BUSINESS.languages,
        founder: { '@id': PERSON },
        sameAs: [BUSINESS.linkedin, BUSINESS.malt],
        openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '08:00', closes: '19:00' }, // same as Google Business Profile
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Développement et maintenance d’applications mobiles iOS & Android',
          itemListElement: offers.map((o) => ({
            '@type': 'Offer',
            name: `${o.tag} — ${o.title}`,
            description: `${o.dur}. ${o.items.join(', ')}.`,
            areaServed: 'FR',
            itemOffered: { '@type': 'Service', name: o.title, serviceType: 'Développement d’applications mobiles', provider: { '@id': ORG } },
            ...(SHOW_PRICES
              ? {
                  priceSpecification: {
                    '@type': price(o.tag).unit ? 'UnitPriceSpecification' : 'PriceSpecification',
                    minPrice: price(o.tag).amount,
                    priceCurrency: 'EUR',
                    valueAddedTaxIncluded: false,
                    ...(price(o.tag).unit ? { unitCode: price(o.tag).unit } : {}),
                  },
                }
              : {}),
          })),
        },
      },
      {
        '@type': 'Person',
        '@id': PERSON,
        name: BUSINESS.founder,
        jobTitle: BUSINESS.founderTitle,
        worksFor: { '@id': ORG },
        homeLocation: { '@type': 'City', name: 'Marseille' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Aix-Marseille Université (Master MIAGE)' },
        knowsAbout: BUSINESS.skills,
        sameAs: [BUSINESS.linkedin, BUSINESS.malt],
        image: `${SITE}/apple-touch-icon.png`,
      },
      { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: BUSINESS.name, inLanguage: 'fr-FR', publisher: { '@id': ORG } },
      {
        '@type': 'FAQPage',
        '@id': `${SITE}/#faq`,
        mainEntity: faq.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })),
      },
    ],
  };
}
