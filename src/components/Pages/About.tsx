import React from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';
import { Users, Award, Heart, MapPin } from 'lucide-react';

const About: React.FC = () => {
  usePageTitle('Despre noi - Florăria Diva Suceava');

  return (
    <main className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50">
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl font-bold text-stone-800 font-playfair leading-tight">
                Povestea <span className="text-rose-600">Florăriei Diva</span>
              </h1>
              <p className="text-xl text-stone-600 leading-relaxed">
                Din 2009, în inima orașului Suceava, creăm aranjamente florale care transformă 
                fiecare anotimp într-o sărbătoare. De la buchete de primăvară și aranjamente 
                de Paște, până la decoruri de nuntă — fiecare floare spune o poveste.
              </p>
            </div>
            <div className="relative">
              <img 
                src="/images/despre-noi-hero.jpg" 
                alt="Florăria Diva Suceava - Interior florărie cu aranjamente de primăvară"
                className="w-full h-[500px] object-contain rounded-2xl shadow-2xl bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-stone-800 font-playfair">
                  Misiunea Noastră
                </h2>
                <p className="text-stone-600 text-lg leading-relaxed">
                  Florăria Diva s-a născut din pasiunea pentru frumusețea naturii 
                  și dorința de a aduce bucurie în viața oamenilor din Suceava și împrejurimi.
                </p>
                <p className="text-stone-600 text-lg leading-relaxed">
                  Fiecare aranjament floral este conceput ca o operă de artă unică. 
                  În această primăvară, aducem cele mai proaspete flori de sezon pentru 
                  a colora Sărbătorile Pascale și toate momentele tale speciale.
                </p>
                <div className="flex items-center space-x-2 text-rose-600">
                  <MapPin className="w-5 h-5" />
                  <span className="font-semibold">Florǎria Diva, Strada Universității, Suceava 720225</span>
                </div>
              </div>
              <div className="relative">
                <img 
                  src="/images/misiunea-noastra.jpg" 
                  alt="Aranjamente florale artizanale create la Florăria Diva"
                  className="w-full h-[400px] object-contain rounded-2xl shadow-lg bg-white"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gradient-to-r from-rose-50 to-stone-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-stone-800 font-playfair mb-4">
              Valorile Noastre
            </h2>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              Principiile care ne ghidează în crearea celor mai frumoase buchete și aranjamente 
              florale de primăvară din Suceava
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-4">
                <Award className="w-12 h-12 text-rose-600" />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Calitate Superioară</h3>
              <p className="text-stone-600">
                Selectăm doar cele mai proaspete flori de la furnizori de încredere, 
                garantând durabilitatea și frumusețea fiecărui aranjament de sezon.
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-4">
                <Heart className="w-12 h-12 text-rose-600" />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Pasiune și Dedicație</h3>
              <p className="text-stone-600">
                Fiecare buchet este creat cu dragoste și atenție la detalii, 
                reflectând căldura și bucuria specifice primăverii.
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-4">
                <Users className="w-12 h-12 text-rose-600" />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-4">Servicii Personalizate</h3>
              <p className="text-stone-600">
                Ascultăm cu atenție nevoile fiecărui client și creăm aranjamente 
                unice, adaptate perfect la ocazie, preferințe și buget.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
