import { blogPosts } from '../data/blogPosts';

export const SITE_URL = 'https://florariadiva.ro';
export const SITE_NAME = 'Florăria Diva Suceava';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/buchete-personalizate-1.jpeg`;

export const DEFAULT_DESCRIPTION =
  'Florăria Diva Suceava — buchete personalizate după starea zilei și felul omului, nunți, premianți, botezuri și cadouri. Comenzi la 0742 848 493, Strada Universității.';

export const DEFAULT_KEYWORDS =
  'florărie Suceava, buchete personalizate, buchete de zi, buchet dupa stare, buchet dupa personalitate, buchete flori Suceava, buchete nuntă, buchet mireasă, final de scoala premianti, Florăria Diva, livrare flori Suceava';

export type SitePageId =
  | 'home'
  | 'about'
  | 'catalog'
  | 'orders'
  | 'contact'
  | 'blog';

export interface PageSeo {
  title: string;
  description: string;
  keywords?: string;
  path: string;
  priority: number;
  changefreq: 'weekly' | 'monthly';
}

export const PAGE_SEO: Record<SitePageId, PageSeo> = {
  home: {
    title: 'Florărie Suceava — buchete personalizate după stare și personalitate',
    description:
      'Florăria Diva din Suceava: buchete după starea zilei și felul omului, plus aranjamente pentru nunți, premianți și cadouri. Flori proaspete — Strada Universității, 0742 848 493.',
    keywords:
      'florărie Suceava, buchete personalizate, buchete de zi, buchet dupa stare, buchet dupa felul omului, Florăria Diva',
    path: '',
    priority: 1.0,
    changefreq: 'weekly',
  },
  about: {
    title: 'Despre noi — florărie de tradiție în Suceava',
    description:
      'Povestea Florăriei Diva din Suceava: peste 15 ani de aranjamente florale personalizate, nunți, botezuri și evenimente speciale.',
    path: 'about',
    priority: 0.7,
    changefreq: 'monthly',
  },
  catalog: {
    title: 'Catalog flori — buchete personalizate, nunți și premianți',
    description:
      'Catalog Florăria Diva: buchete după starea zilei și felul omului, mireasă, lumânări cununie, final de școală, botez și aniversări. Comandă în Suceava — 0742 848 493.',
    keywords:
      'catalog flori Suceava, buchete personalizate, buchete de zi, buchete nuntă, buchet mireasă, final de scoala premianti',
    path: 'catalog',
    priority: 0.9,
    changefreq: 'weekly',
  },
  orders: {
    title: 'Comenzi flori personalizate — telefon Suceava',
    description:
      'Comandă buchete personalizate la Florăria Diva: sună 0742 848 493 și descrie starea zilei sau personalitatea destinatarului — îți propunem aranjamente unice.',
    path: 'orders',
    priority: 0.8,
    changefreq: 'monthly',
  },
  contact: {
    title: 'Contact florărie Suceava — adresă, telefon, program',
    description:
      'Contact Florăria Diva: Strada Universității, Suceava 720225. Telefon 0742 848 493. Program L–V 8:00–19:30. Hartă Google Maps.',
    path: 'contact',
    priority: 0.8,
    changefreq: 'monthly',
  },
  blog: {
    title: 'Blog — buchete personalizate, nunți și sfaturi florale',
    description:
      'Articole Florăria Diva: buchete după stare și personalitate, flori pentru premianți, buchete de mireasă și idei de cadou în Suceava.',
    keywords:
      'blog florărie Suceava, buchete personalizate, buchet dupa stare, flori final de an scolar, buchet mireasă',
    path: 'blog',
    priority: 0.8,
    changefreq: 'weekly',
  },
};

export function pageUrl(path: string): string {
  return path ? `${SITE_URL}/#${path}` : `${SITE_URL}/`;
}

export function blogPostUrl(postId: string): string {
  return `${SITE_URL}/#blog/${postId}`;
}

export const SITEMAP_LASTMOD = '2026-07-13';

export const SITEMAP_ENTRIES: Array<{
  loc: string;
  lastmod: string;
  changefreq: PageSeo['changefreq'];
  priority: number;
}> = [
  ...Object.values(PAGE_SEO).map((page) => ({
    loc: pageUrl(page.path),
    lastmod: SITEMAP_LASTMOD,
    changefreq: page.changefreq,
    priority: page.priority,
  })),
  ...blogPosts.map((post) => ({
    loc: blogPostUrl(post.id),
    lastmod: post.date,
    changefreq: 'monthly' as const,
    priority: 0.6,
  })),
];
