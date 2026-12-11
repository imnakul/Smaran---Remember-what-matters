import { BRAND, FAQ, LINKS, SITE_URL } from '@/lib/content';

/**
 * Structured data for search engines and AI answer engines.
 *
 * Describes Smaran as a free Android app, the FAQ shown on the page and its
 * author, so a search result or an assistant can quote accurate facts.
 * `<` is escaped so no string in the data can close the script tag early.
 */
const GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MobileApplication',
      '@id': `${SITE_URL}/#app`,
      name: BRAND.name,
      description: BRAND.tagline,
      url: SITE_URL,
      operatingSystem: 'Android',
      applicationCategory: 'LifestyleApplication',
      softwareVersion: BRAND.version,
      downloadUrl: LINKS.apk,
      license: 'https://opensource.org/licenses/MIT',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author: { '@id': `${SITE_URL}/#author` },
      sameAs: [LINKS.github],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#author`,
      name: 'Nakul Srivastava',
      url: 'https://github.com/imnakul',
      sameAs: ['https://peerlist.io/imnakul', 'https://x.com/NAKUL71632061'],
    },
  ],
} as const;

const SERIALIZED = JSON.stringify(GRAPH).replace(/</g, '\\u003c');

/** Renders the page's JSON-LD block. */
export function JsonLd(): React.JSX.Element {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SERIALIZED }} />;
}
