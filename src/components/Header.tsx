import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { IconBag, IconChevronDown, IconHeart, IconMenu, IconSearch, IconUser } from './Icons';

export const Header: React.FC = () => {
  const {
    t,
    route,
    navigate,
    cartCount,
    wishlist,
    setMenuOpen,
    setSearchOpen,
    setCartOpen,
    setAccountOpen,
    setAccountTab,
  } = useStore();
  const isHome = route.path === '/';
  const [stuck, setStuck] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [bump, setBump] = useState(false);
  const lastY = useRef(0);
  const prevCount = useRef(cartCount);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 140);
      if (y > 420 && y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y < 220) {
        setHidden(false);
      }
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (cartCount > prevCount.current) {
      setBump(true);
      const id = window.setTimeout(() => setBump(false), 380);
      return () => window.clearTimeout(id);
    }
    prevCount.current = cartCount;
  }, [cartCount]);

  const cls = [
    'site-header',
    !isHome ? 'site-header--solid' : '',
    isHome && stuck ? 'is-stuck' : '',
    isHome && stuck && hidden ? 'is-hidden' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={cls}>
      <div className="container site-header__inner">
        <div className="site-header__brand">
          <button type="button" className="burger" onClick={() => setMenuOpen(true)} aria-label="Открыть меню">
            <IconMenu size={18} />
          </button>
          <a
            href="#/"
            className="site-header__logo"
            onClick={(e) => {
              e.preventDefault();
              navigate('#/');
            }}
          >
            {t.brand}
          </a>
        </div>

        <nav className="main-nav" aria-label="Основная навигация">
          {t.nav.map((item) =>
            item.submenu ? (
              <div className="main-nav__item" key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.href);
                  }}
                >
                  {item.label}
                  <IconChevronDown size={10} />
                </a>
                <div className="main-nav__dropdown">
                  <div className="main-nav__panel">
                    {item.submenu.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(sub.href);
                        }}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.href);
                }}
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="site-header__icons">
          <button type="button" onClick={() => setSearchOpen(true)} aria-label="Поиск">
            <IconSearch size={20} />
          </button>
          <button
            type="button"
            onClick={() => {
              setAccountTab('wishlist');
              setAccountOpen(true);
            }}
            aria-label="Избранное"
          >
            <IconHeart size={19} filled={wishlist.length > 0} />
            {wishlist.length > 0 && <span className="cart-count">{wishlist.length}</span>}
          </button>
          <button
            type="button"
            onClick={() => {
              setAccountTab('orders');
              setAccountOpen(true);
            }}
            aria-label="Мои заказы"
          >
            <IconUser size={20} />
          </button>
          <button type="button" onClick={() => setCartOpen(true)} aria-label="Открыть корзину">
            <IconBag size={20} />
            {cartCount > 0 && <span className={`cart-count${bump ? ' bump' : ''}`}>{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
};
