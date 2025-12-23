import React from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';
import { Star, Heart, Award, Users } from 'lucide-react';

interface HomeProps {
  onNavigate?: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  usePageTitle('Acasă');

  const features = [
    {
      icon: <Star className="w-8 h-8 text-amber-600" />,
      title: "Calitate Premium",
      description: "Flori proaspete selecționate cu grijă din cele mai bune culturi"
    },
    {
      icon: <Heart className="w-8 h-8 text-amber-600" />,
      title: "Aranjamente Personalizate",
      description: "Fiecare buchet este creat special pentru momentul tău unic"
    },
    {
      icon: <Award className="w-8 h-8 text-amber-600" />,
      title: "Experiență de 15 ani",
      description: "Experiență îndelungată în domeniul floristic din Suceava"
    },
    {
      icon: <Users className="w-8 h-8 text-amber-600" />,
      title: "Clienți Mulțumiți",
      description: "Peste 5000 de clienți fericiți și evenimente reușite"
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-stone-50 to-amber-50">
      {/* Hero Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fadeIn">
              <h1 className="text-5xl lg:text-6xl font-bold text-stone-800 font-playfair leading-tight">
                Florăria <span className="text-amber-600">Diva</span>
              </h1>
              <p className="text-xl text-stone-600 leading-relaxed">
                Bun venit la cea mai elegantă florărie din Suceava! Creăm aranjamente florale 
                de excepție pentru momentele tale speciale, aducând frumusețea naturii în viața ta.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  className="bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
                  onClick={() => onNavigate && onNavigate('catalog')}
                >
                  Explorează Catalogul
                </button>
                <button
                  className="border-2 border-amber-600 text-amber-600 px-8 py-3 rounded-lg font-semibold hover:bg-amber-600 hover:text-white transition-colors"
                  onClick={() => onNavigate && onNavigate('contact')}
                >
                  Contactează-ne
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-200 to-yellow-200 rounded-2xl transform rotate-3"></div>
              <img 
                src="/images/buchet-hero.jpg" 
                alt="Buchet elegant de flori"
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
              Oferim servicii florale de cea mai înaltă calitate în Suceava, 
              cu atenție la detalii și pasiune pentru frumusețe.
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
      <section className="py-16 bg-gradient-to-r from-amber-50 to-stone-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-800 font-playfair mb-4">
              Serviciile Noastre
            </h2>
            <p className="text-stone-600 text-lg">
              Aranjamente florale pentru toate ocaziile speciale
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
                    alt={service.name}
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