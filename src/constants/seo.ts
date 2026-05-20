export const SITE_URL = 'https://florariadiva.ro';
export const SITE_NAME = 'Florăria Diva Suceava';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/buchet-hero.jpg`;

export const DEFAULT_DESCRIPTION =
  'Florăria Diva Suceava — buchete și aranjamente florale de vară: flori proaspete pentru nunți, botezuri, aniversări și cadouri. Comenzi rapide în Suceava.';

export const DEFAULT_KEYWORDS =
  'florărie Suceava, buchete vară, aranjamente florale vară, flori proaspete Suceava, buchete nuntă vară, botez, aniversări, livrare flori Suceava, Florăria Diva, flori de sezon';

export const PAGE_SEO: Record<
  string,
  { title: string; description: string; keywords?: string }
> = {
  home: {
    title: 'Florărie Suceava — buchete și aranjamente florale de vară',
    description:
      'Vara la Florăria Diva din Suceava: buchete colorate, aranjamente pentru nunți și evenimente în aer liber, flori proaspete de sezon. Comandă sau vizitează-ne pe Strada Universității.',
    keywords:
      'florărie Suceava vară, buchete flori vară, aranjamente nunți vară, flori cadou Suceava, Florăria Diva',
  },
  about: {
    title: 'Despre noi — florărie de tradiție în Suceava',
    description:
      'Povestea Florăriei Diva din Suceava: peste 15 ani de aranjamente florale, flori proaspete de sezon și servicii pentru nunți, botezuri și evenimente de vară.',
  },
  catalog: {
    title: 'Catalog buchete și aranjamente florale',
    description:
      'Catalog Florăria Diva: buchete de nuntă, botez, aniversări, cutii cu flori și aranjamente de vară. Vezi modelele și comandă în Suceava la 0742 848 493.',
    keywords:
      'catalog flori Suceava, buchete nuntă, aranjamente botez, cutii cu flori, buchete vară',
  },
  orders: {
    title: 'Comenzi flori — telefon și livrare Suceava',
    description:
      'Plasează comanda la Florăria Diva Suceava: sună 0742 848 493 pentru buchete, aranjamente de vară și consultanță florală personalizată.',
  },
  contact: {
    title: 'Contact florărie Suceava — adresă, telefon, program',
    description:
      'Contact Florăria Diva: Strada Universității, Suceava 720225. Telefon 0742 848 493. Program L–V 8:00–19:30. Harta și indicații pentru vizită.',
  },
  blog: {
    title: 'Blog — ghiduri flori, nunți și sezon de vară',
    description:
      'Articole Florăria Diva: sfaturi despre buchete de mireasă, flori de vară în Suceava, îngrijirea aranjamentelor la căldere și idei pentru evenimente în aer liber.',
    keywords:
      'blog florărie Suceava, buchet mireasă, flori vară, aranjamente nunți vară',
  },
};
