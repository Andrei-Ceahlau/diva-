import { blogPosts } from '../data/blogPosts';

export const SITE_URL = 'https://florariadiva.ro';
export const SITE_NAME = 'Florăria Diva Suceava';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/buchet-zi-colorat.jpeg`;

export const DEFAULT_DESCRIPTION =
  'Florăria Diva Suceava — Back to School, buchete personalizate, nunți, premianți și cadouri florale. Comenzi la 0742 848 493, Strada Universității.';

export const DEFAULT_KEYWORDS =
  'florărie Suceava, back to school, flori prima zi de scoala, cadou profesor, buchete flori, semnificatia culorilor florilor, buchete personalizate, buchete nuntă, buchet mireasă, final de scoala premianti, buchete de zi, cadouri flori Suceava, Florăria Diva, aranjamente florale';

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
    title: 'Florărie Suceava — buchete florale pentru orice ocazie',
    description:
      'Florăria Diva din Suceava: colecție Back to School, buchete personalizate, nunți, premianți și cadouri cu flori proaspete. Strada Universității, 0742 848 493.',
    keywords:
      'florărie Suceava, back to school, flori prima zi de scoala, cadou profesor, buchete flori, buchete personalizate, Florăria Diva',
    path: '',
    priority: 1.0,
    changefreq: 'weekly',
  },
  about: {
    title: 'Despre noi — florărie de tradiție în Suceava',
    description:
      'Povestea Florăriei Diva: peste 15 ani de aranjamente florale în Suceava — nunți, botezuri, premianți, buchete de zi și cadouri personalizate.',
    path: 'about',
    priority: 0.7,
    changefreq: 'monthly',
  },
  catalog: {
    title: 'Catalog flori — Back to School, nunți, premianți și cadouri',
    description:
      'Catalog Florăria Diva: Back to School · prima zi, buchete de mireasă, final de școală · premianți, buchete personalizate și cutii cu flori. Comandă în Suceava — 0742 848 493.',
    keywords:
      'catalog flori Suceava, back to school, flori prima zi de scoala, cadou profesor, buchete nuntă, buchet mireasă, final de scoala premianti, buchete personalizate',
    path: 'catalog',
    priority: 0.9,
    changefreq: 'weekly',
  },
  orders: {
    title: 'Comenzi flori — telefon și consultanță Suceava',
    description:
      'Comandă flori la Florăria Diva Suceava: 0742 848 493 pentru buchete personalizate, nunți, premianți, botezuri și aranjamente de cadou.',
    path: 'orders',
    priority: 0.8,
    changefreq: 'monthly',
  },
  contact: {
    title: 'Contact florărie Suceava — adresă, telefon, program',
    description:
      'Contact Florăria Diva: Strada Universității, Suceava 720225. Telefon 0742 848 493. Program L–V 8:00–19:30, Sâm 8:00–19:00, Dum 9:00–16:00.',
    path: 'contact',
    priority: 0.8,
    changefreq: 'monthly',
  },
  blog: {
    title: 'Blog floral — Back to School, culori, nunți și cadouri',
    description:
      'Articole Florăria Diva: flori Back to School pentru prima zi și profesori, semnificația culorilor, buchete personalizate, premianți și nunți în Suceava.',
    keywords:
      'blog florărie Suceava, back to school, flori prima zi de scoala, cadou profesor, semnificatia culorilor florilor, buchete personalizate, final de an scolar',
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

export const SITEMAP_LASTMOD = '2026-09-06';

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

/** Pentru Schema.org Blog — lista articolelor indexabile */
export const BLOG_SCHEMA_ITEMS = blogPosts.map((post) => ({
  '@type': 'BlogPosting' as const,
  headline: post.title,
  url: blogPostUrl(post.id),
  datePublished: post.date,
  image: `${SITE_URL}${post.image}`,
}));
