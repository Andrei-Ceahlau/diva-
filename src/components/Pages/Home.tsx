import React from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';
import { Star, Heart, Award, Users, Flower2 } from 'lucide-react';

interface HomeProps {
  onNavigate?: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  usePageTitle('Acasă - Flori de Paște și Primăvară');

  const features = [
    {
      icon: <Star className="w-8 h-8 text-rose-600" />,
      title: "Calitate Premium",
      description: "Flori proaspete de primăvară, selecționate cu grijă pentru fiecare aranjament"
    },
    {
      icon: <Heart className="w-8 h-8 text-rose-600" />,
      title: "Aranjamente Personalizate",
      description: "Buchete unice pentru Paște, create special pentru momentele tale"
    },
    {
      icon: <Award className="w-8 h-8 text-rose-600" />,
      title: "Experiență de 15 ani",
      description: "Peste 15 ani de tradiție florală în inima Sucevei"
    },
    {
      icon: <Users className="w-8 h-8 text-rose-600" />,
      title: "Clienți Mulțumiți",
      description: "Peste 5000 de clienți fericiți și evenimente memorabile"
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50">
      {/* Easter Banner */}
      <section className="bg-gradient-to-r from-rose-50 via-pink-50 to-emerald-50 border-b border-rose-100">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-center gap-3 text-rose-700 font-medium">
            <Flower2 className="w-5 h-5 text-rose-500" />
            <span>Sărbătorește Paștele cu flori proaspete de primăvară! Comenzi speciale pentru masa de Paște.</span>
            <Flower2 className="w-5 h-5 text-rose-500" />
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fadeIn">
              <h1 className="text-5xl lg:text-6xl font-bold text-stone-800 font-playfair leading-tight">
                Florăria <span className="text-rose-600">Diva</span>
              </h1>
              <p className="text-xl text-stone-600 leading-relaxed">
                Primăvara a sosit la Florăria Diva din Suceava! Descoperă aranjamentele noastre 
                florale de Paște și buchete proaspete de sezon, perfecte pentru masa festivă 
                și pentru cele mai frumoase cadouri de sărbători.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  className="bg-rose-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-rose-700 transition-colors"
                  onClick={() => onNavigate && onNavigate('catalog')}
                >
                  Explorează Catalogul
                </button>
                <button
                  className="border-2 border-rose-600 text-rose-600 px-8 py-3 rounded-lg font-semibold hover:bg-rose-600 hover:text-white transition-colors"
                  onClick={() => onNavigate && onNavigate('contact')}
                >
                  Contactează-ne
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-rose-200 to-pink-200 rounded-2xl transform rotate-3"></div>
              <img 
                src="/images/buchet-hero.jpg" 
                alt="Buchet elegant de flori de primăvară - Florăria Diva Suceava"
                className="relative z-10 w-full h-[500px] object-contain rounded-2xl shadow-2xl bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-800 font-playfair mb-4">
              De ce să alegi Florăria Diva?
            </h2>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              Aranjamente florale de Paște și primăvară, create cu pasiune și atenție 
              la detalii, pentru fiecare moment special din Suceava.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-stone-800 mb-2">{feature.title}</h3>
                <p className="text-stone-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 bg-gradient-to-r from-rose-50 to-stone-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-800 font-playfair mb-4">
              Serviciile Noastre
            </h2>
            <p className="text-stone-600 text-lg">
              Aranjamente florale pentru Paște, nunți, botezuri și toate ocaziile speciale
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Nunți", image: "/images/nunti-servicii.jpg" },
              { name: "Botezuri", image: "/images/botezuri-servicii.jpg" },
              { name: "Aniversări", image: "/images/aniversari-servicii.jpg" },
              { name: "Cutii cu flori", image: "/images/cutii-flori-servicii.jpg" }
            ].map((service, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg shadow-lg">
                  <img 
                    src={service.image} 
                    alt={`${service.name} - aranjamente florale Florăria Diva Suceava`}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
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
