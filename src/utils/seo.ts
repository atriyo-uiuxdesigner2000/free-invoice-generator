import { SeoTemplateDefinition } from '../types/invoice';

function setOrCreateMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setOrCreateCanonical(url: string): void {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

function setOrCreateJsonLd(data: unknown): void {
  const scriptId = 'clearbill-seo-jsonld';
  let el = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.id = scriptId;
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export function applyTemplateSeoMetadata(template: SeoTemplateDefinition): void {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const path = template.slug ? `/template/${template.slug}` : '/';
  const canonicalUrl = `${origin}${path}`;

  document.title = template.metaTitle;
  setOrCreateMeta('name', 'description', template.metaDescription);
  setOrCreateMeta('property', 'og:title', template.metaTitle);
  setOrCreateMeta('property', 'og:description', template.metaDescription);
  setOrCreateMeta('property', 'og:url', canonicalUrl);
  setOrCreateMeta('name', 'twitter:title', template.metaTitle);
  setOrCreateMeta('name', 'twitter:description', template.metaDescription);
  setOrCreateCanonical(canonicalUrl);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: template.h1,
        url: canonicalUrl,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        description: template.metaDescription,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: template.prefill.currency,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: template.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  setOrCreateJsonLd(jsonLd);
}
