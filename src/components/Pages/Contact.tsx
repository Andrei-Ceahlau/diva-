import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';
import { useSeo } from '../../hooks/useSeo';
import { PAGE_SEO } from '../../constants/seo';

const Contact: React.FC = () => {
  useSeo({ ...PAGE_SEO.contact, path: PAGE_SEO.contact.path });

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-stone-800 font-playfair mb-4">
              Contactează-ne
            </h1>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Vară sau iarnă — suntem aici cu flori proaspete! Sună pentru buchete de sezon,
              aranjamente de nuntă sau consultanță florală personalizată în Suceava.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow border border-blue-100">
              <div className="flex justify-center mb-4">
                <div className="bg-yellow-100 p-4 rounded-full">
                  <MapPin className="w-8 h-8 text-blue-800" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-4">Adresa</h3>
              <p className="text-stone-600 text-lg">
                Florǎria Diva
                <br />
                Strada Universității
                <br />
                Suceava 720225
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow border border-blue-100">
              <div className="flex justify-center mb-4">
                <div className="bg-yellow-100 p-4 rounded-full">
                  <Phone className="w-8 h-8 text-blue-800" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-4">Telefon</h3>
              <a
                href="tel:0742848493"
                className="text-blue-800 text-2xl font-bold hover:text-red-600 transition-colors"
              >
                0742 848 493
              </a>
              <p className="text-stone-600 mt-2">Comenzi de vară și consultanță florală</p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow border border-blue-100">
              <div className="flex justify-center mb-4">
                <div className="bg-yellow-100 p-4 rounded-full">
                  <Clock className="w-8 h-8 text-blue-800" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-stone-800 mb-4">Program</h3>
              <div className="text-stone-600 space-y-1">
                <p>Luni - Vineri: 8:00 - 19:30</p>
                <p>Sâmbătă: 8:00 - 19:00</p>
                <p>Duminică: 9:00 - 16:00</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-stone-800 font-playfair mb-4">
                Găsește-ne în Suceava
              </h2>
              <p className="text-stone-600 text-lg">
                Vino să alegi personal cele mai frumoase flori de vară, direct din florăria noastră
              </p>
            </div>
            <div className="aspect-video bg-stone-200 rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps?q=47.645189,26.242884&z=17&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localizare Florăria Diva Suceava - Strada Universității"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-blue-900 via-red-600 to-yellow-400">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white font-playfair mb-6">Vino să ne cunoști!</h2>
          <p className="text-white text-xl mb-8 max-w-3xl mx-auto">
            Suntem în inima orașului Suceava, gata să creăm aranjamente florale de vară pentru
            nunți, aniversări și cadouri memorabile.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="tel:0742848493">
              <button className="bg-white text-blue-800 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2">
                <Phone className="w-5 h-5" />
                <span>Sună acum: 0742 848 493</span>
              </button>
            </a>
            <a
              href="https://www.google.com/maps?um=1&ie=UTF-8&fb=1&gl=ro&sa=X&geocode=KWmuV3cp_DRHMVcVw95svV_0&daddr=Strada+Universit%C4%83%C8%9Bii,+Suceava+720225"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-800 transition-colors flex items-center space-x-2">
                <MapPin className="w-5 h-5" />
                <span>Vizitează-ne în Suceava</span>
              </button>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
