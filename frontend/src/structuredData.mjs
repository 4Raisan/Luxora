import { servicesFaq } from './servicesFaq.mjs'
import { publicPages, siteOrigin } from './siteRoutes.mjs'

export const structuredDataByPath = {
  [publicPages.home.path]: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteOrigin}/#organization`,
    name: 'Luxora',
    url: `${siteOrigin}/`,
    logo: `${siteOrigin}/luxora-logo.png`,
  },
  [publicPages.services.path]: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${siteOrigin}${publicPages.services.path}#faq`,
    mainEntity: servicesFaq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  },
}
