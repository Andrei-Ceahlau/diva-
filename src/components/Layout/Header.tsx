import React from 'react';
import { Menu, X, Phone, MapPin, Instagram } from 'lucide-react';
import { INSTAGRAM_URL } from '../../constants/social';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navigation = [
    { name: 'Acasă', id: 'home' },
    { name: 'Despre noi', id: 'about' },
    { name: 'Catalog', id: 'catalog' },
    { name: 'Blog', id: 'blog' },
    { name: 'Comenzi', id: 'orders' },
    { name: 'Contact', id: 'contact' }
  ];

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-gradient-to-r from-blue-900 via-red-600 to-yellow-400 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <div className="flex items-center space-x-1">
                <Phone className="w-4 h-4 shrink-0" />
                <span>0742 848 493</span>
              </div>
              <div className="flex items-center space-x-1 min-w-0">
                <MapPin className="w-4 h-4 shrink-0" />
                <span className="truncate sm:whitespace-normal">
                  Florǎria Diva, Strada Universității, Suceava 720225
                </span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 font-semibold text-white ring-1 ring-white/40 transition-colors hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Instagram className="h-4 w-4 shrink-0" />
                <span>@flori_suceava</span>
              </a>
              <div className="hidden text-right md:block">
                Program: Lun-Vin 8:00-19:30, Sâm 8:00-19:00, Dum 9:00-16:00
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div 
            className="cursor-pointer group"
            onClick={() => handleNavigate('home')}
          >
            <h1 className="text-3xl font-bold text-blue-800 font-playfair group-hover:text-red-600 transition-colors">
              Florăria Diva
            </h1>
            <p className="text-sm text-stone-500 -mt-1">Suceava</p>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-2 lg:gap-3">
            <div className="flex flex-wrap items-center justify-end gap-1 lg:gap-2">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`px-3 py-2 rounded-lg transition-all duration-300 font-medium lg:px-4 ${
                    currentPage === item.id
                      ? 'bg-blue-800 text-white'
                      : 'text-stone-700 hover:bg-yellow-50 hover:text-red-600'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#F77737] text-white shadow-md transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2"
              aria-label="Instagram @flori_suceava"
            >
              <Instagram className="h-5 w-5" strokeWidth={2.25} />
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                  currentPage === item.id
                    ? 'bg-blue-800 text-white'
                    : 'text-stone-700 hover:bg-yellow-50 hover:text-red-600'
                }`}
              >
                {item.name}
              </button>
            ))}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMenuOpen(false)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#833AB4] via-[#E1306C] to-[#F77737] px-4 py-3.5 text-center text-sm font-semibold text-white shadow-md transition-transform active:scale-[0.99]"
            >
              <Instagram className="h-5 w-5 shrink-0" />
              Instagram — @flori_suceava
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
