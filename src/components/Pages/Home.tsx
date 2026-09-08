import React from 'react';
import { BookOpen, Star, Heart, Award, Users, Pencil, GraduationCap } from 'lucide-react';
import { useSeo } from '../../hooks/useSeo';
import { PAGE_SEO } from '../../constants/seo';

interface HomeProps {
  onNavigate?: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  useSeo({ ...PAGE_SEO.home, path: PAGE_SEO.home.path });

  const features = [
    {
      icon: <Star className="w-8 h-8 text-blue-800" />,
      title: 'Calitate Premium',
      description:
        'Flori proaspete de sezon, selecționate zilnic — inclusiv colecția Back to School',
    },
    {
      icon: <Heart className="w-8 h-8 text-red-600" />,
      title: 'Aranjamente Personalizate',
      description:
        'Buchete după starea zilei și felul omului — unice, create special pentru tine',
    },
    {
      icon: <Award className="w-8 h-8 text-blue-800" />,
      title: 'Experiență de 15 ani',
      description: 'Peste 15 ani de tradiție florală în inima Sucevei',
    },
    {
      icon: <Users className="w-8 h-8 text-blue-800" />,
      title: 'Clienți Mulțumiți',
      description: 'Peste 5000 de clienți fericiți și evenimente memorabile',
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-yellow-50/70 to-red-50/40">
      {/* Back to School banner */}
      <section className="bg-gradient-to-r from-blue-900 via-red-600 to-yellow-400 border-b border-blue-950/20">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-white font-medium text-center text-sm sm:text-base">
            <GraduationCap className="w-5 h-5 shrink-0 text-amber-100" aria-hidden />
            <span>
              Back to School 2026 — flori pentru prima zi de școală și cadouri pentru profesori, la
              Florăria Diva Suceava!
            </span>
            <Pencil className="w-5 h-5 shrink-0 text-amber-100 hidden sm:block" aria-hidden />
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fadeIn">
              <p className="inline-flex items-center gap-2 rounded-full bg-yellow-100 text-blue-900 px-4 py-1.5 text-sm font-semibold">
                <BookOpen className="w-4 h-4" aria-hidden />
                Colecție Back to School · Septembrie 2026
              </p>
              <h1 className="text-5xl lg:text-6xl font-bold text-stone-800 font-playfair leading-tight">
                Florăria <span className="text-red-600">Diva</span>
              </h1>
              <p className="text-xl text-stone-600 leading-relaxed">
                Început de an școlar la Florăria Diva din Suceava: aranjamente colorate pentru
                prima zi, cadouri pentru profesori și buchete ușor de ținut de copii — alături de
                nunțile, aniversările și florile de zi pe care le cunoști deja.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  className="bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-900 transition-colors shadow-md shadow-blue-800/20"
                  onClick={() => onNavigate && onNavigate('catalog/back-to-school')}
                >
                  Vezi Back to School
                </button>
                <button
                  className="border-2 border-blue-800 text-blue-800 px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 hover:text-white transition-colors"
                  onClick={() => onNavigate && onNavigate('contact')}
                >
                  Contactează-ne
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-200 via-red-200 to-yellow-200 rounded-2xl transform rotate-3" />
              <img
                src="/images/hero-vara-diva.png?v=3"
                alt="Florăria Diva Suceava — Natură, Culoare, Viață, aranjamente florale de vară"
                className="relative z-10 w-full h-auto rounded-2xl shadow-2xl ring-1 ring-blue-100/80"
                width={1024}
                height={625}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Back to School collection */}
      <section className="py-16 bg-gradient-to-b from-blue-50 via-white to-yellow-50/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-red-600 font-semibold tracking-wide uppercase text-sm mb-3">
              Înapoi la școală
            </p>
            <h2 className="text-4xl font-bold text-stone-800 font-playfair mb-4">
              Flori pentru <span className="text-red-600">prima zi</span> și pentru{' '}
              <span className="text-blue-800">profesori</span>
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed">
              Colecție nouă de septembrie: cutii ABC, creioane florale, pungi cu pensulă și
              buchete colorate, ușor de ținut de copii. Un cadou clar de început de an — nu un
              buchet generic — pregătit la Florăria Diva din Suceava.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto mb-8">
            <div className="rounded-2xl overflow-hidden shadow-lg ring-1 ring-blue-100 bg-white">
              <img
                src="/images/back-to-school-8.jpeg"
                alt="Aranjament Back to School cu semn roșu — Florăria Diva Suceava"
                className="w-full h-80 object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold text-stone-800 font-playfair">
                  Semn festiv Back to School
                </h3>
                <p className="text-stone-600 mt-1">
                  Aranjament cu mesaj clar de început de an — potrivit pe catedră sau acasă.
                </p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg ring-1 ring-blue-100 bg-white">
              <img
                src="/images/back-to-school-duo.jpeg"
                alt="Două cutii florale Back to School cu pix, pensulă și culori — Florăria Diva"
                className="w-full h-80 object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl font-semibold text-stone-800 font-playfair">
                  Cutii tematice cu pix și pensulă
                </h3>
                <p className="text-stone-600 mt-1">
                  Detalii de școală integrate în flori — cadou vesel pentru învățătoare.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                src: '/images/back-to-school-1.jpeg',
                title: 'Cutie albastră Back to School',
                alt: 'Aranjament în cutie albastră cu text Back to School — Florăria Diva Suceava',
              },
              {
                src: '/images/back-to-school-9.jpeg',
                title: 'Cutie ABC pentru profesor',
                alt: 'Cutie florală magenta cu literele ABC — cadou profesor Florăria Diva',
              },
              {
                src: '/images/back-to-school-11.jpeg',
                title: 'Pungă cu creion și pensulă',
                alt: 'Aranjament în pungă lime cu creion și pensulă — prima zi de școală',
              },
            ].map((item) => (
              <div
                key={item.src}
                className="rounded-2xl overflow-hidden shadow-lg ring-1 ring-blue-100 bg-white"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-64 object-cover"
                  loading="lazy"
                />
                <div className="p-5 text-center">
                  <h3 className="text-lg font-semibold text-stone-800 font-playfair">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <button
              className="bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-900 transition-colors"
              onClick={() => onNavigate && onNavigate('catalog/back-to-school')}
            >
              Toată colecția în catalog
            </button>
            <button
              className="border-2 border-red-600 text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-red-600 hover:text-white transition-colors"
              onClick={() =>
                onNavigate &&
                onNavigate('blog/flori-back-to-school-suceava-prima-zi-profesori')
              }
            >
              Citește ghidul Back to School
            </button>
          </div>
        </div>
      </section>

      {/* Personalizare — buchete după stare și personalitate */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-800 font-playfair mb-4">
              Buchete după <span className="text-red-600">starea zilei</span> și{' '}
              <span className="text-blue-800">felul omului</span>
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed">
              Putem realiza buchete în funcție de cum te simți azi — de zi, vesel, calm sau
              romantic — și după personalitatea celui care le primește: elegant, boem, clasic sau
              plin de culoare. Inspiră-te din noile idei de la Florăria Diva și spune-ne la comandă
              ce vrei să transmită aranjamentul tău.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                src: '/images/buchete-personalizate-1.jpeg',
                title: 'Buchet după starea zilei',
                alt: 'Buchet floral personalizat după starea zilei — Florăria Diva Suceava',
              },
              {
                src: '/images/buchete-personalizate-2.jpeg',
                title: 'Buchet după felul omului',
                alt: 'Buchet floral personalizat după personalitate — Florăria Diva Suceava',
              },
            ].map((item) => (
              <div
                key={item.src}
                className="rounded-2xl overflow-hidden shadow-lg ring-1 ring-yellow-200/80 bg-white"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-72 object-cover"
                  loading="lazy"
                />
                <div className="p-5 text-center">
                  <h3 className="text-lg font-semibold text-stone-800 font-playfair">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              className="bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-900 transition-colors"
              onClick={() => onNavigate && onNavigate('catalog')}
            >
              Vezi în catalog
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-800 font-playfair mb-4">
              De ce să alegi Florăria Diva?
            </h2>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              Aranjamente create cu pasiune pentru fiecare moment din Suceava — de la Back to
              School și buchete de zi până la decoruri complete de nuntă.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-gradient-to-b from-yellow-50/80 to-white hover:shadow-lg transition-shadow border border-blue-100/60"
              >
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-stone-800 mb-2">{feature.title}</h3>
                <p className="text-stone-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-yellow-50/70">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-800 font-playfair mb-4">
              Serviciile Noastre
            </h2>
            <p className="text-stone-600 text-lg">
              Back to School, nunți, botezuri, aniversări și cadouri — flori pentru tot anul
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { name: 'Back to School', image: '/images/back-to-school-5.jpeg', page: 'catalog/back-to-school' },
              { name: 'Nunți', image: '/images/nunti-servicii.jpg', page: 'catalog' },
              { name: 'Botezuri', image: '/images/botezuri-servicii.jpg', page: 'catalog' },
              { name: 'Aniversări', image: '/images/aniversari-servicii.jpg', page: 'catalog' },
              { name: 'Cutii cu flori', image: '/images/cutii-flori-servicii.jpg', page: 'catalog' },
            ].map((service, index) => (
              <div
                key={index}
                className="group cursor-pointer"
                onClick={() => onNavigate && onNavigate(service.page)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && onNavigate) onNavigate(service.page);
                }}
                role="button"
                tabIndex={0}
              >
                <div className="relative overflow-hidden rounded-lg shadow-lg ring-2 ring-transparent group-hover:ring-yellow-400/60 transition-all">
                  <img
                    src={service.image}
                    alt={`${service.name} — aranjamente florale Florăria Diva Suceava`}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/75 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-semibold text-lg">{service.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
