/* JSON-LD builders. The Organization and WebSite have fixed @ids, so every page's data links back to them; a lesson's
   author is the Person who wrote it, its publisher the Organization. Built from src/lib/site.ts and the lessons, so the
   structured data always says what the page says. */
import { getUnit, sectionText, type Guide, type Person } from '@/content/guides';
import { absoluteUrl, siteConfig } from '@/lib/site';

type JsonLd = Record<string, unknown>;

const ORG_ID = absoluteUrl('/#organization');
const WEBSITE_ID = absoluteUrl('/#website');

/** Drops empty strings, undefined and empty arrays, so no blank field is published. */
function compact<T extends JsonLd>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== '' && v !== undefined && !(Array.isArray(v) && v.length === 0)),
  ) as T;
}

export function organizationJsonLd(): JsonLd {
  return compact({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: { '@type': 'ImageObject', url: absoluteUrl(siteConfig.logo.src), width: siteConfig.logo.width, height: siteConfig.logo.height },
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    sameAs: siteConfig.sameAs,
  });
}

export function websiteJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: { '@id': ORG_ID },
  };
}

function breadcrumbJsonLd(trail: { name: string; path: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.name, item: absoluteUrl(t.path) })),
  };
}

function faqJsonLd(faqs: { q: string; a: string }[], url: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

const person = (p: Person): JsonLd => ({ '@type': 'Person', name: p.name, jobTitle: p.role, sameAs: [p.linkedin], worksFor: { '@id': ORG_ID } });

/** A lesson: TechArticle (each section a part, the answer as its abstract, the author a Person) + FAQPage + BreadcrumbList. */
export function guideJsonLd(g: Guide): JsonLd[] {
  const path = `/guides/${g.slug}`;
  const url = absoluteUrl(path);
  const unit = getUnit(g.unit);
  const plain = (s: string) => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
  return [
    compact({
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      '@id': `${url}#article`,
      headline: g.h1,
      name: g.title,
      description: g.description,
      abstract: plain(g.answer),
      url,
      mainEntityOfPage: url,
      image: { '@type': 'ImageObject', url: absoluteUrl(g.image.src), width: g.image.width, height: g.image.height, caption: g.image.alt },
      datePublished: g.datePublished,
      dateModified: g.dateModified,
      inLanguage: siteConfig.language,
      keywords: g.keywords.join(', '),
      articleSection: unit.name,
      timeRequired: `PT${g.readMinutes}M`,
      educationalLevel: g.gradeBand,
      learningResourceType: 'Lesson',
      isAccessibleForFree: true,
      ...(g.ncertRef ? { educationalAlignment: { '@type': 'AlignmentObject', alignmentType: 'educationalSubject', targetName: g.ncertRef } } : {}),
      author: person(g.author),
      ...(g.reviewer ? { contributor: person(g.reviewer) } : {}),
      publisher: { '@id': ORG_ID },
      isPartOf: { '@id': WEBSITE_ID },
      hasPart: g.sections.map((s) => ({
        '@type': 'WebPageElement',
        name: s.title,
        url: `${url}#${s.id}`,
        text: plain(sectionText(s)).slice(0, 1000),
      })),
    }),
    faqJsonLd(g.faqs, url),
    breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
      { name: g.navLabel, path },
    ]),
  ];
}

/** /guides: the list of live lessons + breadcrumb. */
export function guidesIndexJsonLd(list: Guide[]): JsonLd[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Free electronics lessons',
      numberOfItems: list.length,
      itemListElement: list.map((g, i) => ({ '@type': 'ListItem', position: i + 1, url: absoluteUrl(`/guides/${g.slug}`), name: g.h1 })),
    },
    breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Guides', path: '/guides' },
    ]),
  ];
}
