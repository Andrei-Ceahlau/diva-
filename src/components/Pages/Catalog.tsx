import React, { useEffect, useState } from 'react';
import { useSeo } from '../../hooks/useSeo';
import { PAGE_SEO } from '../../constants/seo';
import { products } from '../../data/products';
import { Product } from '../../types';

interface CatalogProps {
  onNavigate?: (page: string) => void;
}

const categoryLabels: Record<string, string> = {
  paste: 'Paște',
  nunta: 'Nunți',
  botez: 'Botez',
  iarna: 'Iarnă',
  'final de scoala': 'Final de școală',
  'back to school': 'Back to School',
};

const categoryDescriptions: Record<string, string> = {
  'buchete de zi':
    'Putem realiza buchete în funcție de starea ta de zi — veselă, romantică, calmă sau energică — și după felul omului: elegant, boem, clasic sau plin de culoare. Inspiră-te din modelele noastre și spune-ne la comandă ce simți; creăm aranjamente unice, proaspete, în Suceava.',
  'final de scoala':
    'Buchete și aranjamente festive pentru elevii premianți și absolvenți — combinații elegante în alb, auriu și culori vii, perfecte pentru festivitățile de sfârșit de an școlar. Personalizăm mesajul și dimensiunea după vârsta copilului și ocazia din Suceava.',
  'back to school':
    'Colecție de septembrie: aranjamente colorate pentru prima zi de școală, cadouri pentru profesori și învățătoare, cutii ABC, creioane florale și buchete ușor de ținut de copii. Personalizăm mesajul, dimensiunea și detaliile tematice — la Florăria Diva din Suceava.',
};

function getCategoryLabel(category: Product['category']): string {
  return (
    categoryLabels[category] ??
    category.charAt(0).toUpperCase() + category.slice(1)
  );
}

const Catalog: React.FC<CatalogProps> = ({ onNavigate }) => {
  useSeo({ ...PAGE_SEO.catalog, path: PAGE_SEO.catalog.path });

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);

  const categories = [
    { id: 'all', name: 'Toate produsele', count: products.length },
    {
      id: 'back to school',
      name: 'Back to School · Prima zi',
      count: products.filter(p => p.category === 'back to school').length,
    },
    { id: 'nunta', name: 'Nunți', count: products.filter(p => p.category === 'nunta').length },
    { id: 'botez', name: 'Botezuri', count: products.filter(p => p.category === 'botez').length },
    { id: 'aniversare', name: 'Aniversări', count: products.filter(p => p.category === 'aniversare').length },
    {
      id: 'final de scoala',
      name: 'Final de școală · Premianți',
      count: products.filter(p => p.category === 'final de scoala').length,
    },
    { id: 'cutii de flori', name: 'Cutii cu flori', count: products.filter(p => p.category === 'cutii de flori').length },
    { id: 'buchete de zi', name: 'Buchete de zi', count: products.filter(p => p.category === 'buchete de zi').length },
    { id: 'iarna', name: 'Iarnă', count: products.filter(p => p.category === 'iarna').length },
    { id: 'paste', name: 'Paște', count: products.filter(p => p.category === 'paste').length },
  ];

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === category));
    }
  };

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash === 'catalog/back-to-school') {
      handleCategoryChange('back to school');
    }
  }, []);

  const handleOrderClick = () => {
    if (onNavigate) {
      onNavigate('orders');
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50">
      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-5xl font-bold text-stone-800 font-playfair mb-4">
              Catalog <span className="text-red-600">Buchete</span>
            </h1>
            <p className="text-xl text-stone-600 max-w-2xl mx-auto">
              Descoperă colecția Florăriei Diva din Suceava — inclusiv noul Back to School pentru
              prima zi de școală și profesori, plus nunți, botezuri, aniversări și cadouri de zi.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-blue-800 text-white shadow-lg'
                    : 'bg-yellow-50 text-stone-700 hover:bg-blue-100 hover:text-blue-900'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
          {selectedCategory !== 'all' && categoryDescriptions[selectedCategory] && (
            <p className="mt-8 max-w-3xl mx-auto text-center text-stone-600 text-lg leading-relaxed px-4">
              {categoryDescriptions[selectedCategory]}
            </p>
          )}
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={`${product.name} - Florăria Diva Suceava`}
                    className="w-full h-64 object-contain bg-white hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-blue-800 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {getCategoryLabel(product.category)}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-stone-800 mb-2">{product.name}</h3>
                  <div className="flex justify-center">
                    <button 
                      onClick={handleOrderClick}
                      className="bg-blue-800 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-900 transition-colors"
                    >
                      Comandă
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-900 via-red-600 to-yellow-400">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white font-playfair mb-4">
            Nu ai găsit ce căutai?
          </h2>
          <p className="text-white text-xl mb-8 max-w-2xl mx-auto">
            Creăm aranjamente personalizate de vară pentru orice ocazie — nunți, petreceri și
            cadouri. Contactează-ne pentru o consultație gratuită!
          </p>
          <button 
            onClick={() => onNavigate && onNavigate('contact')}
            className="bg-white text-blue-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Contactează-ne
          </button>
        </div>
      </section>
    </main>
  );
};

export default Catalog;
