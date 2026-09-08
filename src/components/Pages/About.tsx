import React from 'react';
import { Users, Award, Heart, MapPin } from 'lucide-react';
import { useSeo } from '../../hooks/useSeo';
import { PAGE_SEO } from '../../constants/seo';

const About: React.FC = () => {
  useSeo({ ...PAGE_SEO.about, path: PAGE_SEO.about.path });

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50/60">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl font-bold text-stone-800 font-playfair leading-tight">
                Povestea <span className="text-red-600">Florăriei Diva</span>
              </h1>
              <p className="text-xl text-stone-600 leading-relaxed">
                Din 2009, în inima orașului Suceava, creăm aranjamente florale care înfrumusețează
                fiecare anotimp. Vară, toamnă sau iarnă — de la buchete de zi la decoruri de nuntă,
                fiecare floare spune o poveste.
              </p>
            </div>
            <div className="relative">
              <img
                src="/images/despre-noi-hero.jpg"
                alt="Florăria Diva Suceava — interior florărie cu aranjamente florale de vară"
                className="w-full h-[500px] object-contain rounded-2xl shadow-2xl bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-stone-800 font-playfair">Misiunea Noastră</h2>
                <p className="text-stone-600 text-lg leading-relaxed">
                  Florăria Diva s-a născut din pasiunea pentru frumusețea naturii și dorința de a
                  aduce bucurie în viața oamenilor din Suceava și împrejurimi.
                </p>
                <p className="text-stone-600 text-lg leading-relaxed">
                  Fiecare aranjament floral este conceput ca o operă de artă unică. În sezonul
                  cald, aducem flori proaspete, rezistente la căldere, pentru nunți în aer liber,
                  petreceri și cadouri de vară.
                </p>
                <div className="flex items-center space-x-2 text-blue-800">
                  <MapPin className="w-5 h-5" />
                  <span className="font-semibold">
                    Florǎria Diva, Strada Universității, Suceava 720225
                  </span>
                </div>
              </div>
              <div className="relative">
                <img
                  src="/images/misiunea-noastra.jpg"
                  alt="Aranjamente florale artizanale de vară create la Florăria Diva Suceava"
                  className="w-full h-[400px] object-contain rounded-2xl shadow-lg bg-white"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-blue-50 to-yellow-50/80">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-800 font-playfair mb-4">Valorile Noastre</h2>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              Principiile care ne ghidează în crearea celor mai frumoase buchete și aranjamente
              florale din Suceava
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-blue-100">
              <div className="flex justify-center mb-4">
                <Award className="w-12 h-12 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Calitate Superioară</h3>
              <p className="text-stone-600">
                Selectăm flori proaspete de la furnizori de încredere, potrivite sezonului de vară
                și evenimentului tău.
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-blue-100">
              <div className="flex justify-center mb-4">
                <Heart className="w-12 h-12 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Pasiune și Dedicație</h3>
              <p className="text-stone-600">
                Fiecare buchet este creat cu dragoste, reflectând energia și culoarea verii.
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-blue-100">
              <div className="flex justify-center mb-4">
                <Users className="w-12 h-12 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Servicii Personalizate</h3>
              <p className="text-stone-600">
                Ascultăm nevoile fiecărui client și creăm aranjamente unice, adaptate ocaziei și
                bugetului.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
