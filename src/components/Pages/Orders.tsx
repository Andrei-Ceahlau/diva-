import React from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';

const Orders: React.FC = () => {
  usePageTitle('Comenzi buchete și aranjamente - Florăria Diva Suceava');

  return (
    <main className="min-h-screen bg-gradient-to-br from-stone-50 to-rose-50 flex flex-col items-center justify-center py-16">
      <section className="bg-white rounded-2xl shadow-xl p-10 max-w-2xl w-full flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 font-playfair mb-4 text-center">
          Comenzi Florăria <span className="text-rose-600">Diva</span>
        </h1>
        <p className="text-xl text-stone-700 mb-6 text-center">
          Comandă buchete festive de Paște sau aranjamente de primăvară! Sună-ne și îți oferim 
          consultanță rapidă și personalizată pentru orice ocazie.
        </p>
        <div className="mb-6 text-center">
          <div className="text-2xl font-bold text-rose-600 mb-2">📞 0742 848 493</div>
          <div className="text-stone-600 text-lg">Program: Luni-Vineri 8:00-19:30, Sâmbătă 8:00-19:00, Duminică 9:00-16:00</div>
        </div>
        <a href="tel:0742848493" className="block w-full">
          <button className="w-full bg-rose-600 text-white text-2xl font-semibold py-4 rounded-xl shadow-lg hover:bg-rose-700 transition-colors mb-4">
            Sună acum
          </button>
        </a>
        <div className="text-stone-500 text-center text-sm mb-4">
          Fără formulare, fără bătăi de cap – doar un telefon și buchetul tău preferat e pe drum!
        </div>
        <img 
          src="/images/buchet-hero.jpg" 
          alt="Buchet festiv de Paște - Florăria Diva Suceava"
          className="w-full max-w-md h-64 object-contain rounded-xl shadow-md bg-white mt-2"
        />
      </section>
    </main>
  );
};

export default Orders;
