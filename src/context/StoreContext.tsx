import React, { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { Locale, PRODUCTS, PROMO_CODES, UI_COPY } from '../data/storefront';

export interface CartLine {
  productId: string;
  variantId: string;
  qty: number;
  secondSize?: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: string;
  paymentId?: string;
  promoCode?: string;
  discount?: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
  items: Array<{
    name: string;
    color: string;
    size: string;
    secondSize?: string;
    qty: number;
    price: number;
  }>;
}

export interface RestockAlert {
  productId: string;
  variantLabel: string;
  contact: string;
  createdAt: string;
}

export interface FittingBooking {
  id: string;
  name: string;
  phone: string;
  date: string;
  slot: string;
}

type CartAction =
  | { type: 'add'; productId: string; variantId: string; qty: number; secondSize?: string }
  | { type: 'setQty'; variantId: string; qty: number }
  | { type: 'remove'; variantId: string }
  | { type: 'clear' };

function cartReducer(state: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case 'add': {
      const existing = state.find((l) => l.variantId === action.variantId);
      if (existing) {
        return state.map((l) =>
          l.variantId === action.variantId
            ? {
                ...l,
                qty: Math.min(99, l.qty + action.qty),
                secondSize: action.secondSize !== undefined ? action.secondSize : l.secondSize,
              }
            : l
        );
      }
      return [
        ...state,
        {
          productId: action.productId,
          variantId: action.variantId,
          qty: action.qty,
          secondSize: action.secondSize,
        },
      ];
    }
    case 'setQty':
      if (action.qty <= 0) return state.filter((l) => l.variantId !== action.variantId);
      return state.map((l) =>
        l.variantId === action.variantId ? { ...l, qty: Math.min(99, action.qty) } : l
      );
    case 'remove':
      return state.filter((l) => l.variantId !== action.variantId);
    case 'clear':
      return [];
    default:
      return state;
  }
}

const CART_KEY = 'atelier-kg-cart-v1';
const ORDERS_KEY = 'atelier-kg-orders-v1';
const LOCALE_KEY = 'atelier-kg-locale-v1';
const COUNTDOWN_KEY = 'atelier-kg-countdown-v1';
const WISHLIST_KEY = 'atelier-kg-wishlist-v1';
const RESTOCK_KEY = 'atelier-kg-restock-v1';
const FITTINGS_KEY = 'atelier-kg-fittings-v1';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function loadCart(): CartLine[] {
  const parsed = loadJson<unknown>(CART_KEY, []);
  return Array.isArray(parsed)
    ? parsed.filter((x) => x && typeof x.productId === 'string' && typeof x.variantId === 'string' && x.qty > 0)
    : [];
}

function loadLocale(): Locale {
  try {
    return window.localStorage.getItem(LOCALE_KEY) === 'kg' ? 'kg' : 'ru';
  } catch {
    return 'ru';
  }
}

export function useCountdown(durationMs: number) {
  const calc = (ms: number) => {
    let rem = Math.max(0, ms);
    const days = Math.floor(rem / 86400000);
    rem -= days * 86400000;
    const hours = Math.floor(rem / 3600000);
    rem -= hours * 3600000;
    const mins = Math.floor(rem / 60000);
    rem -= mins * 60000;
    const secs = Math.floor(rem / 1000);
    return { days, hours, mins, secs };
  };

  const [time, setTime] = useState(() => calc(durationMs));

  useEffect(() => {
    let target = Date.now() + durationMs;
    try {
      const saved = window.localStorage.getItem(COUNTDOWN_KEY);
      if (saved && Number.isFinite(Number(saved)) && Number(saved) > Date.now()) {
        target = Number(saved);
      } else {
        window.localStorage.setItem(COUNTDOWN_KEY, String(target));
      }
    } catch {
      // ignore storage errors
    }

    const tick = () => setTime(calc(target - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [durationMs]);

  return time;
}

export interface RouteState {
  path: string;
  params: URLSearchParams;
  hashAnchor?: string;
}

function parseHashRoute(): RouteState {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [routeAndQuery, anchor] = raw.split('#');
  const [pathname, queryStr] = (routeAndQuery || '/').split('?');
  return {
    path: pathname || '/',
    params: new URLSearchParams(queryStr || ''),
    hashAnchor: anchor,
  };
}

interface StoreContextValue {
  locale: Locale;
  toggleLocale: () => void;
  t: (typeof UI_COPY)['ru'];
  cart: CartLine[];
  cartCount: number;
  cartSubtotal: number;
  promoCode: string | null;
  promoDiscount: number;
  applyPromo: (code: string) => boolean;
  clearPromo: () => void;
  addToCart: (productId: string, variantId: string, qty?: number, openDrawer?: boolean, secondSize?: string) => void;
  setQty: (variantId: string, qty: number) => void;
  removeFromCart: (variantId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  restockAlerts: RestockAlert[];
  subscribeRestock: (productId: string, variantLabel: string, contact: string) => void;
  fittings: FittingBooking[];
  bookFitting: (data: Omit<FittingBooking, 'id'>) => FittingBooking;
  orders: OrderRecord[];
  placeOrder: (order: Omit<OrderRecord, 'id' | 'createdAt'>) => OrderRecord;
  route: RouteState;
  navigate: (href: string) => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  accountOpen: boolean;
  setAccountOpen: (v: boolean) => void;
  accountTab: 'orders' | 'wishlist';
  setAccountTab: (tab: 'orders' | 'wishlist') => void;
  quickViewId: string | null;
  setQuickViewId: (id: string | null) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  closeAllOverlays: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState<Locale>(loadLocale);
  const [cart, dispatch] = useReducer(cartReducer, [], loadCart);
  const [orders, setOrders] = useState<OrderRecord[]>(() => loadJson<OrderRecord[]>(ORDERS_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() => loadJson<string[]>(WISHLIST_KEY, []));
  const [restockAlerts, setRestockAlerts] = useState<RestockAlert[]>(() => loadJson<RestockAlert[]>(RESTOCK_KEY, []));
  const [fittings, setFittings] = useState<FittingBooking[]>(() => loadJson<FittingBooking[]>(FITTINGS_KEY, []));
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [route, setRoute] = useState<RouteState>(parseHashRoute);

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountTab, setAccountTab] = useState<'orders' | 'wishlist'>('orders');
  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try { window.localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
  }, [cart]);
  useEffect(() => {
    try { window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); } catch {}
  }, [orders]);
  useEffect(() => {
    try { window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist)); } catch {}
  }, [wishlist]);
  useEffect(() => {
    try { window.localStorage.setItem(RESTOCK_KEY, JSON.stringify(restockAlerts)); } catch {}
  }, [restockAlerts]);
  useEffect(() => {
    try { window.localStorage.setItem(FITTINGS_KEY, JSON.stringify(fittings)); } catch {}
  }, [fittings]);
  useEffect(() => {
    try { window.localStorage.setItem(LOCALE_KEY, locale); } catch {}
    document.documentElement.lang = locale === 'kg' ? 'ky' : 'ru';
  }, [locale]);

  useEffect(() => {
    const onHash = () => {
      const next = parseHashRoute();
      setRoute(next);
      if (next.hashAnchor) {
        window.setTimeout(() => {
          const el = document.getElementById(next.hashAnchor!);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const anyOpen = menuOpen || searchOpen || cartOpen || accountOpen || Boolean(quickViewId);
    document.body.style.overflow = anyOpen ? 'hidden' : '';
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
        setCartOpen(false);
        setAccountOpen(false);
        setQuickViewId(null);
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => {
      window.removeEventListener('keydown', onEsc);
      document.body.style.overflow = '';
    };
  }, [menuOpen, searchOpen, cartOpen, accountOpen, quickViewId]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const closeAllOverlays = () => {
    setMenuOpen(false);
    setSearchOpen(false);
    setCartOpen(false);
    setAccountOpen(false);
    setQuickViewId(null);
  };

  const navigate = (href: string) => {
    closeAllOverlays();
    if (href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')) {
      window.location.href = href;
      return;
    }
    const clean = href.startsWith('#') ? href : `#${href}`;
    if (window.location.hash === clean) {
      const next = parseHashRoute();
      setRoute(next);
      if (next.hashAnchor) {
        const el = document.getElementById(next.hashAnchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      window.location.hash = clean;
    }
  };

  const { cartCount, cartSubtotal } = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    for (const line of cart) {
      const p = PRODUCTS.find((item) => item.id === line.productId);
      if (p) {
        count += line.qty;
        subtotal += p.price * line.qty;
      }
    }
    return { cartCount: count, cartSubtotal: subtotal };
  }, [cart]);

  const promoDiscount = useMemo(() => {
    if (!promoCode) return 0;
    const rate = PROMO_CODES[promoCode];
    if (!rate) return 0;
    return Math.round(cartSubtotal * rate);
  }, [promoCode, cartSubtotal]);

  const t = UI_COPY[locale];

  const applyPromo = (code: string): boolean => {
    const normalized = code.trim().toUpperCase();
    if (PROMO_CODES[normalized]) {
      setPromoCode(normalized);
      showToast(`${t.cart.promoApplied}: ${normalized} (−${Math.round(PROMO_CODES[normalized] * 100)}%)`);
      return true;
    }
    showToast(t.cart.promoInvalid);
    return false;
  };

  const addToCart = (
    productId: string,
    variantId: string,
    qty = 1,
    openDrawer = false,
    secondSize?: string
  ) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    dispatch({ type: 'add', productId, variantId, qty, secondSize });
    showToast(`${locale === 'kg' ? product.nameKg : product.name} — ${t.cart.added}`);
    if (openDrawer) setCartOpen(true);
  };

  const toggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (product) {
        const name = locale === 'kg' ? product.nameKg : product.name;
        showToast(exists ? `${name} — удалено из избранного` : `${name} — в избранном`);
      }
      return exists ? prev.filter((id) => id !== productId) : [productId, ...prev];
    });
  };

  const subscribeRestock = (productId: string, variantLabel: string, contact: string) => {
    const record: RestockAlert = {
      productId,
      variantLabel,
      contact: contact.trim(),
      createdAt: new Date().toLocaleDateString('ru-RU'),
    };
    setRestockAlerts((prev) => [record, ...prev]);
    showToast(t.product.restockSaved);
  };

  const bookFitting = (data: Omit<FittingBooking, 'id'>): FittingBooking => {
    const record: FittingBooking = {
      ...data,
      id: `FIT-${100 + fittings.length}`,
    };
    setFittings((prev) => [record, ...prev]);
    showToast(`${t.showroom.successTitle}: ${data.date}, ${data.slot}`);
    return record;
  };

  const placeOrder = (orderData: Omit<OrderRecord, 'id' | 'createdAt'>): OrderRecord => {
    const num = 1042 + orders.length;
    const record: OrderRecord = {
      ...orderData,
      id: `KG-${num}`,
      createdAt: new Date().toLocaleDateString(locale === 'kg' ? 'ky-KG' : 'ru-RU', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
    };
    setOrders((prev) => [record, ...prev]);
    dispatch({ type: 'clear' });
    setPromoCode(null);
    return record;
  };

  const value: StoreContextValue = {
    locale,
    toggleLocale: () => setLocale((prev) => (prev === 'ru' ? 'kg' : 'ru')),
    t,
    cart,
    cartCount,
    cartSubtotal,
    promoCode,
    promoDiscount,
    applyPromo,
    clearPromo: () => setPromoCode(null),
    addToCart,
    setQty: (variantId, qty) => dispatch({ type: 'setQty', variantId, qty }),
    removeFromCart: (variantId) => dispatch({ type: 'remove', variantId }),
    clearCart: () => dispatch({ type: 'clear' }),
    wishlist,
    toggleWishlist,
    restockAlerts,
    subscribeRestock,
    fittings,
    bookFitting,
    orders,
    placeOrder,
    route,
    navigate,
    menuOpen,
    setMenuOpen,
    searchOpen,
    setSearchOpen,
    cartOpen,
    setCartOpen,
    accountOpen,
    setAccountOpen,
    accountTab,
    setAccountTab,
    quickViewId,
    setQuickViewId,
    toast,
    showToast,
    closeAllOverlays,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
