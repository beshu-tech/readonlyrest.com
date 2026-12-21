export interface Quote {
  name: string;
  role: string;
  /** Organisation, used for the schema.org review author affiliation. */
  org: string;
  quote: string;
  avatar: string;
}

export const QUOTES: readonly Quote[] = [
  {
    name: 'Ulrich Schwickerath',
    role: 'Physicist, IT Department, CERN',
    org: 'CERN',
    quote:
      'Our largest shared cluster [...] consolidates about 17 different use cases on the same hardware, lowering the total cost.',
    avatar: '/images/testimonial-ulrich.jpg',
  },
  {
    name: 'Pierre Chesneau',
    role: 'Solution Architect, Top French Network Operator',
    org: 'Top French Network Operator',
    quote:
      'ReadonlyREST Enterprise is one of the few software I use or used professionally, and I would recommend it 200%.',
    avatar: '/images/testimonial-pierre.jpg',
  },
  {
    name: 'Justin Henderson',
    role: 'GSE, SANS Instructor, CEO at H/A Security Solutions',
    org: 'H/A Security Solutions',
    quote:
      "I baked ReadonlyREST Free into SEC455 SIEM Design and Implementation. I'm openly recommending it to students and highlighting its features.",
    avatar: '/images/testimonial-justin.jpg',
  },
  {
    name: 'Frederic Hosmann',
    role: 'Responsible of Platforms and Automation, Creos S.A.',
    org: 'Creos S.A.',
    quote:
      'ReadonlyREST was quick and easy to implement, that gave us more time to spend on other important tasks.',
    avatar: '/images/testimonial-frederic.jpg',
  },
];
