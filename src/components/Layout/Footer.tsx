import React from 'react';
import { Phone, MapPin, Clock, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-amber-400 font-playfair">Florăria Diva</h3>
            <p className="text-stone-300">
              Creăm aranjamente florale de excepție pentru momentele tale speciale din Suceava.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-6 h-6 text-amber-400 hover:text-white cursor-pointer transition-colors" />
              <Instagram className="w-6 h-6 text-amber-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-amber-400">Linkuri Rapide</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-stone-300 hover:text-white transition-colors">Acasă</a></li>
              <li><a href="#" className="text-stone-300 hover:text-white transition-colors">Despre noi</a></li>
              <li><a href="#" className="text-stone-300 hover:text-white transition-colors">Catalog</a></li>
              <li><a href="#" className="text-stone-300 hover:text-white transition-colors">Comenzi</a></li>
              <li><a href="#" className="text-stone-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-amber-400">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-amber-400" />
                <span className="text-stone-300">0742 848 493</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-amber-400" />
                <span className="text-stone-300">Florǎria Diva, Strada Universității, Suceava 720225</span>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-amber-400">Program</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-amber-400" />
                <div>
                  <p className="text-stone-300">Lun - Vin: 8:00 - 19:30</p>
                  <p className="text-stone-300">Sâmbătă: 8:00 - 19:00</p>
                  <p className="text-stone-300">Duminică: 9:00 - 16:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-700 mt-8 pt-6 text-center">
          <p className="text-stone-400">
            © 2024 Florăria Diva Suceava. Toate drepturile rezervate.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;