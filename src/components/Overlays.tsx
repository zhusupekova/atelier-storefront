import React, { useMemo, useState } from 'react';
import {
  buildWhatsAppUrl,
  formatSom,
  FREE_DELIVERY_THRESHOLD,
  getProductById,
  KYRGYZ_CITIES,
  MBANK_PHONE,
  PRODUCTS,
} from '../data/storefront';
import { OrderRecord, useStore } from '../context/StoreContext';
import {
  IconCheck,
  IconClose,
  IconCopy,
  IconGlobe,
  IconMail,
  IconPhone,
  IconSearch,
  IconSocial,
  IconWhatsApp,
} from './Icons';
import { SafeImage } from './SafeImage';

const PaymentQRCode: React.FC<{ brand: 'mbank' | 'omoney'; orderId: string; total: number }> = ({
  brand,
  orderId,
  total,
}) => {
  const [copied, setCopied] = useState(false);

  const copyPhone = () => {
    try {
      navigator.clipboard?.writeText(MBANK_PHONE);
    } catch {}
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  // Deterministic crisp vector QR pattern matching order ID visual
  const modules = 15;
  const cells: Array<{ x: number; y: number }> = [];
  for (let y = 0; y < modules; y++) {
    for (let x = 0; x < modules; x++) {
      const inFinder =
        (x < 4 && y < 4) || (x >= modules - 4 && y < 4) || (x < 4 && y >= modules - 4);
      if (inFinder) {
        const lx = x >= modules - 4 ? x - (modules - 4) : x;
        const ly = y >= modules - 4 ? y - (modules - 4) : y;
        if (lx === 0 || ly === 0 || lx === 3 || ly === 3 || (lx === 1 && ly === 1) || (lx === 2 && ly === 2)) {
          cells.push({ x, y });
        }
      } else {
        const hash = Math.sin((x + 1) * 12.9898 + (y + 1) * 78.233 + total) * 43758.5453;
        if (hash - Math.floor(hash) > 0.48) cells.push({ x, y });
      }
    }
  }

  return (
    <div className="qr-card">
      <div className={`qr-card__brand${brand === 'omoney' ? ' qr-card__brand--omoney' : ''}`}>
        {brand === 'mbank' ? 'MBANK QR · Оплата заказа' : 'O!Money QR · Оплата заказа'} {orderId}
      </div>
      <svg
        width="144"
        height="144"
        viewBox={`0 0 ${modules} ${modules}`}
        style={{ margin: '0 auto', display: 'block', background: '#fff' }}
        role="img"
        aria-label={`QR-код оплаты ${formatSom(total)}`}
      >
        {cells.map((c, i) => (
          <rect
            key={i}
            x={c.x}
            y={c.y}
            width="0.92"
            height="0.92"
            fill={brand === 'mbank' ? '#12291c' : '#2d0b1e'}
          />
        ))}
      </svg>
      <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 8 }}>
        Сумма: <strong>{formatSom(total)}</strong>
      </div>
      <button type="button" className="qr-card__phone" onClick={copyPhone}>
        <span>{MBANK_PHONE}</span>
        {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
      </button>
    </div>
  );
};

export const Overlays: React.FC = () => {
  const {
    locale,
    t,
    cart,
    cartSubtotal,
    promoCode,
    promoDiscount,
    applyPromo,
    clearPromo,
    setQty,
    removeFromCart,
    addToCart,
    wishlist,
    toggleWishlist,
    orders,
    placeOrder,
    navigate,
    menuOpen,
    searchOpen,
    cartOpen,
    accountOpen,
    accountTab,
    setAccountTab,
    quickViewId,
    closeAllOverlays,
    toggleLocale,
    showToast,
  } = useStore();

  const [query, setQuery] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+996 ');
  const [city, setCity] = useState('Бишкек');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('mbank');

  const quickProduct = quickViewId ? getProductById(quickViewId) : undefined;
  const [qvVariantId, setQvVariantId] = useState<string>('');

  const anyOpen = menuOpen || searchOpen || cartOpen || accountOpen || Boolean(quickViewId);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.nameKg.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
    );
  }, [query]);

  const discountedSubtotal = Math.max(0, cartSubtotal - promoDiscount);
  const deliveryFee =
    city === 'Бишкек' && discountedSubtotal >= FREE_DELIVERY_THRESHOLD ? 0 : city === 'Бишкек' ? 200 : 350;
  const finalTotal = discountedSubtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - discountedSubtotal);
  const freeProgress = Math.min(100, (discountedSubtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 9 || !address.trim()) {
      showToast('Заполните имя, телефон +996 и адрес доставки');
      return;
    }
    const items = cart
      .map((line) => {
        const p = getProductById(line.productId);
        const v = p?.variants.find((item) => item.id === line.variantId);
        if (!p || !v) return null;
        return {
          name: locale === 'kg' ? p.nameKg : p.name,
          color: locale === 'kg' ? v.colorKg : v.color,
          size: v.size,
          secondSize: line.secondSize,
          qty: line.qty,
          price: p.price,
        };
      })
      .filter(Boolean) as OrderRecord['items'];

    const payLabel = t.cart.payments.find((p) => p.id === payment)?.label || payment;
    const order = placeOrder({
      customerName: name.trim(),
      phone: phone.trim(),
      city,
      address: address.trim(),
      paymentMethod: payLabel,
      paymentId: payment,
      promoCode: promoCode || undefined,
      discount: promoDiscount || undefined,
      subtotal: cartSubtotal,
      deliveryFee,
      total: finalTotal,
      items,
    });
    setConfirmedOrder(order);
    setCheckoutMode(false);
    showToast(`Заказ ${order.id} принят!`);
  };

  const resetCartView = () => {
    setCheckoutMode(false);
    setConfirmedOrder(null);
    closeAllOverlays();
  };

  const activeQvVariant = quickProduct
    ? quickProduct.variants.find((v) => v.id === qvVariantId) ||
      quickProduct.variants.find((v) => v.available) ||
      quickProduct.variants[0]
    : undefined;

  const wishProducts = wishlist.map(getProductById).filter(Boolean);

  return (
    <>
      <div
        className={`overlay-backdrop${anyOpen ? ' is-open' : ''}`}
        onClick={resetCartView}
        aria-hidden="true"
      />

      {/* MENU DRAWER */}
      <aside className={`drawer drawer--left${menuOpen ? ' is-open' : ''}`} aria-label="Меню">
        <div className="drawer__head">
          <h3>{t.brand}</h3>
          <button type="button" onClick={closeAllOverlays} aria-label="Закрыть меню">
            <IconClose size={20} />
          </button>
        </div>
        <div className="drawer__body">
          <nav className="menu-drawer__nav">
            {t.nav.map((item) => (
              <div className="menu-drawer__group" key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.href);
                  }}
                >
                  {item.label}
                </a>
                {item.submenu && (
                  <div className="menu-drawer__sub">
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
                )}
              </div>
            ))}
          </nav>

          <div className="menu-drawer__contact">
            <div>
              <span className="menu-drawer__contact-icon">
                <IconPhone size={15} />
              </span>
              <span>{t.footer.phoneValue}</span>
            </div>
            <div>
              <span className="menu-drawer__contact-icon">
                <IconMail size={15} />
              </span>
              <span>{t.footer.emailValue}</span>
            </div>
          </div>

          <div className="menu-drawer__social">
            <a href="#/" onClick={(e) => { e.preventDefault(); showToast('@atelier.bishkek'); }} aria-label="Instagram">
              <IconSocial icon="instagram" />
            </a>
            <a href="#/" onClick={(e) => { e.preventDefault(); showToast('@atelier_kg'); }} aria-label="Telegram">
              <IconSocial icon="telegram" />
            </a>
            <a href="#/" onClick={(e) => { e.preventDefault(); showToast('@atelier.kg'); }} aria-label="TikTok">
              <IconSocial icon="tiktok" />
            </a>
          </div>

          <button type="button" className="menu-drawer__locale" onClick={toggleLocale}>
            <IconGlobe size={15} />
            <span>{t.announcement.locale}</span>
          </button>
        </div>
      </aside>

      {/* CART & CHECKOUT DRAWER */}
      <aside className={`drawer drawer--right${cartOpen ? ' is-open' : ''}`} aria-label={t.cart.title}>
        <div className="drawer__head">
          <h3>{confirmedOrder ? `Заказ ${confirmedOrder.id}` : checkoutMode ? t.cart.orderTitle : t.cart.title}</h3>
          <button type="button" onClick={resetCartView} aria-label="Закрыть корзину">
            <IconClose size={20} />
          </button>
        </div>

        <div className="drawer__body">
          {confirmedOrder ? (
            <div className="order-confirmation">
              <h4>Заказ принят</h4>
              <p>
                Менеджер шоурума в Бишкеке свяжется с вами по WhatsApp <strong>{confirmedOrder.phone}</strong> для подтверждения времени доставки и примерки.
              </p>

              {(confirmedOrder.paymentId === 'mbank' || confirmedOrder.paymentId === 'omoney') && (
                <PaymentQRCode
                  brand={confirmedOrder.paymentId}
                  orderId={confirmedOrder.id}
                  total={confirmedOrder.total}
                />
              )}

              <div className="order-row">
                <span>Номер заказа</span>
                <strong>{confirmedOrder.id}</strong>
              </div>
              <div className="order-row">
                <span>Город</span>
                <strong>{confirmedOrder.city}</strong>
              </div>
              <div className="order-row">
                <span>Адрес</span>
                <strong>{confirmedOrder.address}</strong>
              </div>
              <div className="order-row">
                <span>Оплата</span>
                <strong>{confirmedOrder.paymentMethod}</strong>
              </div>
              {confirmedOrder.discount ? (
                <div className="order-row">
                  <span>Скидка ({confirmedOrder.promoCode})</span>
                  <strong>−{formatSom(confirmedOrder.discount)}</strong>
                </div>
              ) : null}
              <div className="order-row">
                <span>Итого к оплате</span>
                <strong>{formatSom(confirmedOrder.total)}</strong>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Здравствуйте! Я оформил(а) заказ ${confirmedOrder.id} на сумму ${formatSom(confirmedOrder.total)} (${confirmedOrder.city}, ${confirmedOrder.address}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
                style={{ marginTop: 14 }}
              >
                <IconWhatsApp size={16} />
                <span>Написать по заказу</span>
              </a>

              <button
                type="button"
                className="btn"
                style={{ width: '100%', marginTop: 10 }}
                onClick={resetCartView}
              >
                Продолжить покупки
              </button>
            </div>
          ) : checkoutMode ? (
            <form id="kg-checkout-form" className="checkout-form" onSubmit={handleCheckoutSubmit}>
              <button
                type="button"
                style={{
                  textAlign: 'left',
                  fontFamily: 'var(--mono)',
                  fontSize: 11,
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                }}
                onClick={() => setCheckoutMode(false)}
              >
                {t.cart.backToCart}
              </button>

              <div className="checkout-field">
                <label>{t.cart.nameLabel}</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Айгерим Токтогулова"
                />
              </div>

              <div className="checkout-field">
                <label>{t.cart.phoneLabel}</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+996000000000"
                />
              </div>

              <div className="checkout-field">
                <label>{t.cart.cityLabel}</label>
                <select value={city} onChange={(e) => setCity(e.target.value)}>
                  {KYRGYZ_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="checkout-field">
                <label>{t.cart.addressLabel}</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="ул. Киевская 114, кв. 18"
                />
              </div>

              <div className="checkout-field">
                <label>{t.cart.paymentLabel}</label>
                <div className="pay-options">
                  {t.cart.payments.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`pay-option${payment === p.id ? ' is-active' : ''}`}
                      onClick={() => setPayment(p.id)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="delivery-bar">
                {promoDiscount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, color: '#164e2f' }}>
                    <span>{t.cart.discount} ({promoCode})</span>
                    <strong>−{formatSom(promoDiscount)}</strong>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span>Доставка ({city})</span>
                  <strong>{deliveryFee === 0 ? 'Бесплатно' : formatSom(deliveryFee)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                  <span>Итого</span>
                  <span>{formatSom(finalTotal)}</span>
                </div>
              </div>
            </form>
          ) : cart.length === 0 ? (
            <div className="cart-empty">
              <h4>{t.cart.emptyTitle}</h4>
              <p>{t.cart.emptyBody}</p>
              <button
                type="button"
                className="btn"
                style={{ marginTop: 22 }}
                onClick={() => navigate('#/collection')}
              >
                {t.collection.all}
              </button>
            </div>
          ) : (
            <>
              <div className="delivery-bar">
                {remainingForFree === 0 ? (
                  <strong>{t.cart.freeDone}</strong>
                ) : (
                  <span>
                    {t.cart.freeLeft} <strong>{formatSom(remainingForFree)}</strong>
                  </span>
                )}
                <div className="delivery-bar__track">
                  <div className="delivery-bar__fill" style={{ width: `${freeProgress}%` }} />
                </div>
              </div>

              {cart.map((line) => {
                const p = getProductById(line.productId);
                if (!p) return null;
                const v = p.variants.find((item) => item.id === line.variantId);
                return (
                  <div className="cart-item" key={line.variantId}>
                    <SafeImage image={p.images[0]} />
                    <div>
                      <h4>{locale === 'kg' ? p.nameKg : p.name}</h4>
                      <div className="meta">
                        {v ? `${locale === 'kg' ? v.colorKg : v.color} · ${v.size}` : ''}
                        {line.secondSize ? ` (+ ${line.secondSize} на примерку)` : ''}
                      </div>
                      <div className="price">{formatSom(p.price * line.qty)}</div>
                      <div className="cart-item__actions">
                        <div className="qty">
                          <button type="button" onClick={() => setQty(line.variantId, line.qty - 1)}>
                            −
                          </button>
                          <span>{line.qty}</span>
                          <button type="button" onClick={() => setQty(line.variantId, line.qty + 1)}>
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          className="remove"
                          onClick={() => removeFromCart(line.variantId)}
                        >
                          {t.cart.remove}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div style={{ marginTop: 18 }}>
                {promoCode ? (
                  <div className="promo-applied">
                    <span>
                      {promoCode}: −{formatSom(promoDiscount)}
                    </span>
                    <button type="button" onClick={clearPromo}>
                      Убрать
                    </button>
                  </div>
                ) : (
                  <form
                    className="promo-box"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (applyPromo(promoInput)) setPromoInput('');
                    }}
                  >
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder={t.cart.promoPlaceholder}
                    />
                    <button type="submit">{t.cart.promoApply}</button>
                  </form>
                )}
              </div>
            </>
          )}
        </div>

        {!confirmedOrder && cart.length > 0 && (
          <div className="drawer__foot">
            <div className="totals">
              <span>{t.cart.subtotal}</span>
              <b>{formatSom(checkoutMode ? finalTotal : discountedSubtotal)}</b>
            </div>
            {checkoutMode ? (
              <button type="submit" form="kg-checkout-form" className="btn" style={{ width: '100%' }}>
                {t.cart.confirmOrder}
              </button>
            ) : (
              <button
                type="button"
                className="btn"
                style={{ width: '100%' }}
                onClick={() => setCheckoutMode(true)}
              >
                {t.cart.checkout}
              </button>
            )}
          </div>
        )}
      </aside>

      {/* QUICK VIEW DRAWER */}
      <aside
        className={`drawer drawer--right${quickProduct ? ' is-open' : ''}`}
        aria-label="Быстрый просмотр"
      >
        <div className="drawer__head">
          <h3>{t.product.quickView}</h3>
          <button type="button" onClick={closeAllOverlays} aria-label="Закрыть">
            <IconClose size={20} />
          </button>
        </div>
        {quickProduct && (
          <div className="drawer__body quick-view__body">
            <div className="quick-view__media">
              <SafeImage image={quickProduct.images[0]} />
            </div>
            <h4 className="quick-view__title">
              {locale === 'kg' ? quickProduct.nameKg : quickProduct.name}
            </h4>
            <div className="quick-view__price">
              <span>{formatSom(quickProduct.price)}</span>
              {quickProduct.compareAtPrice && <s>{formatSom(quickProduct.compareAtPrice)}</s>}
            </div>

            <div className="opt-label">{t.product.size} / {t.product.color}</div>
            <div className="size-row">
              {quickProduct.variants.slice(0, 6).map((v) => (
                <button
                  key={v.id}
                  type="button"
                  disabled={!v.available}
                  className={`${activeQvVariant?.id === v.id ? 'is-active' : ''}${!v.available ? ' is-disabled' : ''}`}
                  onClick={() => setQvVariantId(v.id)}
                >
                  {v.color} · {v.size}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn quick-view__add"
              disabled={!activeQvVariant?.available}
              onClick={() => {
                if (activeQvVariant) {
                  addToCart(quickProduct.id, activeQvVariant.id, 1, true);
                }
              }}
            >
              {activeQvVariant?.available ? t.product.addToCart : t.product.soldOut}
            </button>

            <a
              href={buildWhatsAppUrl(
                `Здравствуйте! Интересует модель ${quickProduct.name} (${activeQvVariant?.color || ''} / ${activeQvVariant?.size || ''}) за ${formatSom(quickProduct.price)}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <IconWhatsApp size={16} />
              <span>{t.product.whatsappBtn}</span>
            </a>

            <a
              href={`#/product/${quickProduct.slug}`}
              className="quick-view__details"
              onClick={(e) => {
                e.preventDefault();
                navigate(`#/product/${quickProduct.slug}`);
              }}
            >
              Подробнее о товаре
            </a>
          </div>
        )}
      </aside>

      {/* ACCOUNT / ORDERS & WISHLIST DRAWER */}
      <aside
        className={`drawer drawer--right${accountOpen ? ' is-open' : ''}`}
        aria-label={t.account.title}
      >
        <div className="drawer__head">
          <h3>{t.account.title}</h3>
          <button type="button" onClick={closeAllOverlays} aria-label="Закрыть">
            <IconClose size={20} />
          </button>
        </div>
        <div className="drawer__body">
          <div className="drawer-tabs">
            <button
              type="button"
              className={accountTab === 'orders' ? 'is-active' : ''}
              onClick={() => setAccountTab('orders')}
            >
              {t.account.ordersTab} ({orders.length})
            </button>
            <button
              type="button"
              className={accountTab === 'wishlist' ? 'is-active' : ''}
              onClick={() => setAccountTab('wishlist')}
            >
              {t.account.wishlistTab} ({wishProducts.length})
            </button>
          </div>

          {accountTab === 'wishlist' ? (
            wishProducts.length === 0 ? (
              <div className="cart-empty">
                <h4>{t.account.wishlistEmpty}</h4>
                <p>{t.account.wishlistHint}</p>
              </div>
            ) : (
              <div>
                {wishProducts.map((p) => (
                  <div className="cart-item" key={p!.id}>
                    <SafeImage image={p!.images[0]} />
                    <div>
                      <h4>{locale === 'kg' ? p!.nameKg : p!.name}</h4>
                      <div className="price">{formatSom(p!.price)}</div>
                      <div className="cart-item__actions">
                        <button
                          type="button"
                          className="remove"
                          style={{ color: 'var(--ink)' }}
                          onClick={() => navigate(`#/product/${p!.slug}`)}
                        >
                          Открыть
                        </button>
                        <button
                          type="button"
                          className="remove"
                          onClick={() => toggleWishlist(p!.id)}
                        >
                          {t.cart.remove}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : orders.length === 0 ? (
            <div className="cart-empty">
              <h4>{t.account.empty}</h4>
              <p>{t.account.hint}</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {orders.map((ord) => (
                <div className="order-confirmation" key={ord.id}>
                  <div className="order-row">
                    <strong>{ord.id}</strong>
                    <span>{ord.createdAt}</span>
                  </div>
                  <div className="order-row">
                    <span>{ord.city}</span>
                    <span>{ord.paymentMethod}</span>
                  </div>
                  <div className="order-row">
                    <span>Позиций: {ord.items.reduce((s, i) => s + i.qty, 0)}</span>
                    <strong>{formatSom(ord.total)}</strong>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>

      {/* SEARCH OVERLAY */}
      {searchOpen && (
        <div className="search-overlay" role="dialog" aria-modal="true" aria-label={t.search.title}>
          <div className="container search-overlay__inner">
            <div className="search-overlay__head">
              <h3>{t.search.title}</h3>
              <button type="button" onClick={closeAllOverlays} aria-label="Закрыть поиск">
                <IconClose size={24} />
              </button>
            </div>

            <div className="search-overlay__field">
              <IconSearch size={24} />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.search.placeholder}
              />
            </div>

            <div className="search-overlay__popular">
              <small>{t.search.popular}</small>
              <div>
                {t.search.terms.map((term) => (
                  <button key={term} type="button" className="chip" onClick={() => setQuery(term)}>
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div className="search-overlay__results">
              <small>{t.search.results}</small>
              {searchResults.length === 0 ? (
                <p className="search-overlay__empty">{t.search.empty}</p>
              ) : (
                <div>
                  {searchResults.map((p) => (
                    <a
                      key={p.id}
                      href={`#/product/${p.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`#/product/${p.slug}`);
                      }}
                    >
                      <SafeImage image={p.images[0]} />
                      <span className="search-overlay__name">
                        {locale === 'kg' ? p.nameKg : p.name}
                      </span>
                      <span className="search-overlay__price">{formatSom(p.price)}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
