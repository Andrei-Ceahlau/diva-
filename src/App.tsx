import { useState, useEffect, useCallback } from 'react';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Home from './components/Pages/Home';
import About from './components/Pages/About';
import Catalog from './components/Pages/Catalog';
import Orders from './components/Pages/Orders';
import Contact from './components/Pages/Contact';
import Blog from './components/Pages/Blog';
import InstagramFloatingButton from './components/Layout/InstagramFloatingButton';
import type { SitePageId } from './constants/seo';

const VALID_PAGES: SitePageId[] = [
  'home',
  'about',
  'catalog',
  'orders',
  'contact',
  'blog',
];

function pageFromHash(): SitePageId {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('blog')) return 'blog';
  if (hash.startsWith('catalog')) return 'catalog';
  return VALID_PAGES.includes(hash as SitePageId) ? (hash as SitePageId) : 'home';
}

function App() {
  const [currentPage, setCurrentPage] = useState<SitePageId>(pageFromHash);

  const navigate = useCallback((page: string) => {
    if (page.startsWith('blog/') || page.startsWith('catalog/')) {
      setCurrentPage(page.startsWith('blog') ? 'blog' : 'catalog');
      window.location.hash = page;
      return;
    }
    const next = VALID_PAGES.includes(page as SitePageId) ? (page as SitePageId) : 'home';
    setCurrentPage(next);
    if (next === 'home') {
      history.replaceState(null, '', window.location.pathname);
    } else {
      window.location.hash = next;
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => setCurrentPage(pageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigate} />;
      case 'about':
        return <About />;
      case 'catalog':
        return <Catalog onNavigate={navigate} />;
      case 'orders':
        return <Orders />;
      case 'contact':
        return <Contact />;
      case 'blog':
        return <Blog onNavigate={navigate} />;
      default:
        return <Home onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/90 via-white to-yellow-50/50">
      <Header currentPage={currentPage} onNavigate={navigate} />
      {renderPage()}
      <Footer onNavigate={navigate} />
      <InstagramFloatingButton />
    </div>
  );
}

export default App;
