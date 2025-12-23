import React from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';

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
      <div className="bg-gradient-to-r from-amber-600 to-yellow-500 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Phone className="w-4 h-4" />
                <span>0742 848 493</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>Florǎria Diva, Strada Universității, Suceava 720225</span>
              </div>
            </div>
            <div className="hidden md:block">
              Program: Lun-Vin 8:00-19:30, Sâm 8:00-19:00, Dum 9:00-16:00
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div 
            className="cursor-pointer group"
            onClick={() => handleNavigate('home')}
          >
            <h1 className="text-3xl font-bold text-amber-600 font-playfair group-hover:text-amber-700 transition-colors">
              Florăria Diva
            </h1>
            <p className="text-sm text-stone-600 -mt-1">Suceava</p>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
                  currentPage === item.id
                    ? 'bg-amber-600 text-white'
                    : 'text-stone-700 hover:bg-amber-50 hover:text-amber-600'
                }`}
              >
                {item.name}
              </button>
            ))}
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
                    ? 'bg-amber-600 text-white'
                    : 'text-stone-700 hover:bg-amber-50 hover:text-amber-600'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;