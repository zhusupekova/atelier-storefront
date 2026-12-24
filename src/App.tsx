import React, { useEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { CollectionPage } from './components/CollectionPage';
import { ProductPage } from './components/ProductPage';
import { Footer } from './components/Footer';
import { Overlays } from './components/Overlays';

const StorefrontShell: React.FC = () => {
  const { route, t, toast } = useStore();

  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-inview'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [route.path]);

  let content: React.ReactNode;
  if (route.path.startsWith('/collection')) {
    content = <CollectionPage />;
  } else if (route.path.startsWith('/product/')) {
    const slug = route.path.replace('/product/', '');
    content = <ProductPage key={slug} slug={slug} />;
  } else {
    content = <HomePage />;
  }

  return (
    <>
      <a href="#main" className="skip-link">
        {t.skipLink}
      </a>
      <AnnouncementBar />
      <Header />
      <div key={route.path} className="page-enter">
        {content}
      </div>
      <Footer />
      <Overlays />
      <div className={`toast${toast ? ' is-show' : ''}`} role="status" aria-live="polite">
        {toast || ''}
      </div>
    </>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}
