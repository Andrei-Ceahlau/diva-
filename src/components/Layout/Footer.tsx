import React from 'react';
import { Phone, MapPin, Clock, Instagram } from 'lucide-react';
import { INSTAGRAM_URL } from '../../constants/social';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavigate = (page: string) => {
    if (onNavigate) onNavigate(page);
  };

  return (
    <footer className="bg-blue-950 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-yellow-400 font-playfair">Florăria Diva</h3>
            <p className="text-stone-300">
              Buchete și aranjamente florale create cu dragoste în Suceava — Back to School, nunți,
              botezuri și cadouri proaspete de sezon.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#833AB4]/30 via-[#E1306C]/30 to-[#F77737]/30 px-3 py-2 text-sm font-semibold text-yellow-300 ring-1 ring-yellow-400/50 transition-colors hover:bg-yellow-400/20 hover:text-white"
              >
                <Instagram className="h-5 w-5 shrink-0" />
                Instagram
              </a>
            </div>
            <p className="text-sm text-stone-400">
              Poze proaspete cu aranjamente pe{' '}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-yellow-300 underline decoration-yellow-400/60 underline-offset-2 hover:text-white"
              >
                @flori_suceava
              </a>
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-yellow-400">Linkuri Rapide</h4>
            <ul className="space-y-2">
              <li><button onClick={() => handleNavigate('home')} className="text-stone-300 hover:text-white transition-colors">Acasă</button></li>
              <li><button onClick={() => handleNavigate('about')} className="text-stone-300 hover:text-white transition-colors">Despre noi</button></li>
              <li><button onClick={() => handleNavigate('catalog')} className="text-stone-300 hover:text-white transition-colors">Catalog</button></li>
              <li><button onClick={() => handleNavigate('blog')} className="text-stone-300 hover:text-white transition-colors">Blog</button></li>
              <li><button onClick={() => handleNavigate('orders')} className="text-stone-300 hover:text-white transition-colors">Comenzi</button></li>
              <li><button onClick={() => handleNavigate('contact')} className="text-stone-300 hover:text-white transition-colors">Contact</button></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-yellow-400">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-yellow-400" />
                <span className="text-stone-300">0742 848 493</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-yellow-400" />
                <span className="text-stone-300">Florǎria Diva, Strada Universității, Suceava 720225</span>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-yellow-400">Program</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-yellow-400" />
                <div>
                  <p className="text-stone-300">Lun - Vin: 8:00 - 19:30</p>
                  <p className="text-stone-300">Sâmbătă: 8:00 - 19:00</p>
                  <p className="text-stone-300">Duminică: 9:00 - 16:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-900 mt-8 pt-6 text-center">
          <p className="text-stone-400">
            © 2026 Florăria Diva Suceava. Toate drepturile rezervate.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
