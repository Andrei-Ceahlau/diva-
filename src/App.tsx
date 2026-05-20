import { useState, useEffect } from 'react';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './components/Pages/Home';
import About from './components/Pages/About';
import Catalog from './components/Pages/Catalog';
import Orders from './components/Pages/Orders';
import Contact from './components/Pages/Contact';
import Blog from './components/Pages/Blog';
import InstagramFloatingButton from './components/Layout/InstagramFloatingButton';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'catalog':
        return <Catalog onNavigate={setCurrentPage} />;
      case 'orders':
        return <Orders />;
      case 'contact':
        return <Contact />;
      case 'blog':
        return <Blog onNavigate={setCurrentPage} />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/80 to-amber-50/30">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
      <Footer onNavigate={setCurrentPage} />
      <InstagramFloatingButton />
    </div>
  );
}

export default App;
