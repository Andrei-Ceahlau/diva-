import React from 'react';
import { Sun, Star, Heart, Award, Users, Flower2 } from 'lucide-react';
import { useSeo } from '../../hooks/useSeo';
import { PAGE_SEO } from '../../constants/seo';

interface HomeProps {
  onNavigate?: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  useSeo({ ...PAGE_SEO.home, path: PAGE_SEO.home.path });

  const features = [
    {
      icon: <Star className="w-8 h-8 text-teal-600" />,
      title: 'Calitate Premium',
      description:
        'Flori proaspete de vară, selecționate zilnic pentru fiecare aranjament',
    },
    {
      icon: <Heart className="w-8 h-8 text-teal-600" />,
      title: 'Aranjamente Personalizate',
      description:
        'Buchete după starea zilei și felul omului — unice, create special pentru tine',
    },
    {
      icon: <Award className="w-8 h-8 text-teal-600" />,
      title: 'Experiență de 15 ani',
      description: 'Peste 15 ani de tradiție florală în inima Sucevei',
    },
    {
      icon: <Users className="w-8 h-8 text-teal-600" />,
      title: 'Clienți Mulțumiți',
      description: 'Peste 5000 de clienți fericiți și evenimente memorabile',
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-50 via-amber-50/40 to-teal-50">
      {/* Summer banner */}
      <section className="bg-gradient-to-r from-teal-500 via-teal-400 to-amber-400 border-b border-teal-600/20">
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-white font-medium text-center text-sm sm:text-base">
            <Sun className="w-5 h-5 shrink-0 text-amber-100" aria-hidden />
            <span>
              Putem realiza buchete după starea zilei și felul omului — idei noi, flori proaspete
              la Florăria Diva Suceava!
            </span>
            <Flower2 className="w-5 h-5 shrink-0 text-amber-100 hidden sm:block" aria-hidden />
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fadeIn">
              <h1 className="text-5xl lg:text-6xl font-bold text-stone-800 font-playfair leading-tight">
                Florăria <span className="text-teal-600">Diva</span>
              </h1>
              <p className="text-xl text-stone-600 leading-relaxed">
                Vară strălucitoare la Florăria Diva din Suceava! Descoperă buchete colorate și
                aranjamente florale proaspete — perfecte pentru nunți de sezon, cadouri de
                aniversare și evenimente în aer liber.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors shadow-md shadow-teal-600/20"
                  onClick={() => onNavigate && onNavigate('catalog')}
                >
                  Explorează Catalogul
                </button>
                <button
                  className="border-2 border-teal-600 text-teal-600 px-8 py-3 rounded-lg font-semibold hover:bg-teal-600 hover:text-white transition-colors"
                  onClick={() => onNavigate && onNavigate('contact')}
                >
                  Contactează-ne
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-teal-200 to-amber-200 rounded-2xl transform rotate-3" />
              <img
                src="/images/hero-vara-diva.png?v=3"
                alt="Florăria Diva Suceava — Natură, Culoare, Viață, aranjamente florale de vară"
                className="relative z-10 w-full h-auto rounded-2xl shadow-2xl ring-1 ring-teal-100/80"
                width={1024}
                height={625}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Personalizare — buchete după stare și personalitate */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-800 font-playfair mb-4">
              Buchete după <span className="text-teal-600">starea zilei</span> și{' '}
              <span className="text-teal-600">felul omului</span>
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
                className="rounded-2xl overflow-hidden shadow-lg ring-1 ring-teal-100/80 bg-white"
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
              className="bg-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors"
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
              Aranjamente florale de vară, create cu pasiune pentru fiecare moment special din
              Suceava — de la buchete de zi la decoruri complete de nuntă.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-xl bg-gradient-to-b from-sky-50/80 to-white hover:shadow-lg transition-shadow border border-teal-100/60"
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
      <section className="py-16 bg-gradient-to-r from-sky-50 to-amber-50/60">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-800 font-playfair mb-4">
              Serviciile Noastre
            </h2>
            <p className="text-stone-600 text-lg">
              Aranjamente florale de vară pentru nunți, botezuri, aniversări și cadouri
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Nunți', image: '/images/nunti-servicii.jpg' },
              { name: 'Botezuri', image: '/images/botezuri-servicii.jpg' },
              { name: 'Aniversări', image: '/images/aniversari-servicii.jpg' },
              { name: 'Cutii cu flori', image: '/images/cutii-flori-servicii.jpg' },
            ].map((service, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg shadow-lg ring-2 ring-transparent group-hover:ring-teal-300/50 transition-all">
                  <img
                    src={service.image}
                    alt={`${service.name} — aranjamente florale de vară Florăria Diva Suceava`}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-900/70 to-transparent" />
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
