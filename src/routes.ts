export const routes = {
  home: '/',
  experience: '/experience/',
  process: '/process/',
  heritage: '/heritage-sites/',
  cities: '/cities-and-tourism/',
  about: '/about/',
  contact: '/contact/',
  privacy: '/privacy/',
  accessibility: '/accessibility/',
} as const;

export type PageKey = keyof typeof routes;

export const contactEmail: string = import.meta.env.PUBLIC_CONTACT_EMAIL || 'hello@visualhistory.be';

/** Where meeting requests are POSTed. Empty means the forms open an email draft instead. */
export const formEndpoint: string = import.meta.env.PUBLIC_FORM_ENDPOINT || '';
