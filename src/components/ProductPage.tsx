import React, { useMemo, useState } from 'react';
import {
  buildWhatsAppUrl,
  COUNTDOWN_DURATION_MS,
  formatSom,
  getProductBySlug,
  MEDIA,
  PRODUCTS,
  SIZE_GUIDE_CLOTHING,
  SIZE_GUIDE_SHOES,
} from '../data/storefront';
import { useCountdown, useStore } from '../context/StoreContext';
import {
  IconBell,
  IconClose,
  IconHeart,
  IconPlus,
  IconRuler,
  IconWhatsApp,
} from './Icons';
import { ProductCard } from './ProductCard';
import { SafeImage } from './SafeImage';

export const ProductPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { locale, t, addToCart, navigate, wishlist, toggleWishlist, subscribeRestock } = useStore();
  const product = getProductBySlug(slug);
  const { days, hours, mins, secs } = useCountdown(COUNTDOWN_DURATION_MS);

  const colors = useMemo(() => {
    if (!product) return [];
    const seen = new Map<string, { name: string; labelKg: string; hex: string }>();
    for (const v of product.variants) {
      if (!seen.has(v.color)) {
        seen.set(v.color, { name: v.color, labelKg: v.colorKg, hex: v.colorHex });
      }
    }
    return Array.from(seen.values());
  }, [product]);

  const [selectedColor, setSelectedColor] = useState(() => colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(() => {
    if (!product) return '';
    const firstAvail = product.variants.find((v) => v.available);
    return firstAvail?.size || product.variants[0]?.size || '';
  });
  const [secondSize, setSecondSize] = useState('');
  const [installmentMonths, setInstallmentMonths] = useState<3 | 6>(6);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [restockContact, setRestockContact] = useState('');
  const [restockDone, setRestockDone] = useState(false);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [openAcc, setOpenAcc] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!product) {
    return (
      <main id="main" className="section">
        <div className="container" style={{ textAlign: 'center', padding: '80px 0' }}>
          <h1 style={{ marginBottom: 16 }}>Товар не найден</h1>
          <button type="button" className="btn" onClick={() => navigate('#/collection')}>
            {t.collection.all}
          </button>
        </div>
      </main>
    );
  }

  const colorVariants = product.variants.filter((v) => v.color === (selectedColor || colors[0]?.name));
  const activeVariant =
    colorVariants.find((v) => v.size === selectedSize) || colorVariants[0] || product.variants[0];

  const mainImage =
    (product.colorImages && selectedColor && activeImgIdx === 0 && product.colorImages[selectedColor]) ||
    product.images[activeImgIdx] ||
    product.images[0];

  const otherAvailableSizes = colorVariants.filter(
    (v) => v.available && v.size !== activeVariant?.size && v.size !== 'One size'
  );

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
  const title = locale === 'kg' ? product.nameKg : product.name;
  const wished = wishlist.includes(product.id);
  const monthlyPayment = Math.round(product.price / installmentMonths);
  const isSoldOut = !activeVariant?.available;
  const isShoes = product.type === 'Обувь';

  const whatsappMsg = [
    `Здравствуйте! Хочу заказать в Atelier Бишкек:`,
    `Модель: ${product.name} (${product.sku})`,
    `Цвет: ${activeVariant?.color || selectedColor}`,
    `Размер: ${activeVariant?.size || selectedSize}${secondSize ? ` (+ ${secondSize} на примерку)` : ''}`,
    `Количество: ${qty}`,
    `Цена: ${formatSom(product.price * qty)}`,
  ].join('\n');

  const handleRestockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!restockContact.trim()) return;
    subscribeRestock(product.id, `${activeVariant?.color} / ${activeVariant?.size}`, restockContact);
    setRestockDone(true);
    setRestockContact('');
  };

  return (
    <main id="main" className="product-page">
      <div className="container">
        <div className="breadcrumb">
          <a href="#/" onClick={(e) => { e.preventDefault(); navigate('#/'); }}>
            {t.collection.home}
          </a>
          <span>/</span>
          <a href="#/collection" onClick={(e) => { e.preventDefault(); navigate('#/collection'); }}>
            {t.collection.title}
          </a>
          <span>/</span>
          <span>{title}</span>
        </div>

        <div className="product-layout">
          <div className="product-thumbs" role="tablist">
            {product.images.map((img, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={activeImgIdx === i}
                onClick={() => setActiveImgIdx(i)}
              >
                <SafeImage image={img} />
              </button>
            ))}
          </div>

          <div className="product-main-img">
            <SafeImage image={mainImage} loading="eager" />
          </div>

          <div className="product-info">
            <div className="vendor">{t.product.vendor}</div>
            <h1>{title}</h1>

            <div className="price">
              <span>{formatSom(product.price)}</span>
              {product.compareAtPrice && <s>{formatSom(product.compareAtPrice)}</s>}
            </div>

            {product.price >= 5000 && (
              <div className="pdp-installment">
                <span>
                  {t.product.installmentTitle}-{installmentMonths}:{' '}
                  <strong>{formatSom(monthlyPayment)} / мес</strong>
                </span>
                <div className="pdp-installment__toggle">
                  <button
                    type="button"
                    className={installmentMonths === 3 ? 'is-active' : ''}
                    onClick={() => setInstallmentMonths(3)}
                  >
                    3 мес
                  </button>
                  <button
                    type="button"
                    className={installmentMonths === 6 ? 'is-active' : ''}
                    onClick={() => setInstallmentMonths(6)}
                  >
                    6 мес
                  </button>
                </div>
              </div>
            )}

            <p className="tax">{t.product.tax}</p>

            {colors.length > 0 && (
              <div>
                <div className="opt-label">
                  {t.product.color}:{' '}
                  <strong>
                    {colors.find((c) => c.name === selectedColor)?.[locale === 'kg' ? 'labelKg' : 'name'] ||
                      selectedColor}
                  </strong>
                </div>
                <div className="color-dots">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      className={`swatch${(selectedColor || colors[0].name) === c.name ? ' is-active' : ''}`}
                      style={{ backgroundColor: c.hex, width: 22, height: 22 }}
                      aria-label={c.name}
                      onClick={() => {
                        setSelectedColor(c.name);
                        setActiveImgIdx(0);
                        setSecondSize('');
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            <div>
              <div className="size-head-row">
                <div className="opt-label">
                  {t.product.size}: <strong>{activeVariant?.size}</strong>
                </div>
                <button
                  type="button"
                  className="size-guide-btn"
                  onClick={() => setSizeGuideOpen(true)}
                >
                  <IconRuler size={13} />
                  {t.product.sizeGuide}
                </button>
              </div>
              <div className="size-row">
                {colorVariants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    className={`${v.size === activeVariant?.size ? 'is-active' : ''}${
                      !v.available ? ' is-disabled' : ''
                    }`}
                    onClick={() => {
                      setSelectedSize(v.size);
                      setRestockDone(false);
                      if (secondSize === v.size) setSecondSize('');
                    }}
                  >
                    {v.size}
                  </button>
                ))}
              </div>
            </div>

            {!isSoldOut && otherAvailableSizes.length > 0 && (
              <div className="second-size-box">
                <label htmlFor="second-size-select">{t.product.secondSizeLabel}</label>
                <select
                  id="second-size-select"
                  value={secondSize}
                  onChange={(e) => setSecondSize(e.target.value)}
                >
                  <option value="">{t.product.secondSizeNone}</option>
                  {otherAvailableSizes.map((v) => (
                    <option key={v.id} value={v.size}>
                      {v.size} ({v.color}) — бесплатно
                    </option>
                  ))}
                </select>
              </div>
            )}

            {isSoldOut ? (
              <div className="restock-box">
                <div className="restock-box__title">
                  <IconBell size={14} />
                  <span>{t.product.restockTitle} ({activeVariant?.size})</span>
                </div>
                {restockDone ? (
                  <p style={{ fontSize: 13, color: '#164e2f' }}>{t.product.restockSaved}</p>
                ) : (
                  <form onSubmit={handleRestockSubmit}>
                    <input
                      type="text"
                      required
                      value={restockContact}
                      onChange={(e) => setRestockContact(e.target.value)}
                      placeholder={t.product.restockPlaceholder}
                    />
                    <button type="submit">{t.product.restockBtn}</button>
                  </form>
                )}
              </div>
            ) : (
              <>
                <div className="buy-row">
                  <div className="qty-box" aria-label={t.product.qty}>
                    <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                      −
                    </button>
                    <span>{qty}</span>
                    <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))}>
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="btn"
                    onClick={() =>
                      activeVariant &&
                      addToCart(product.id, activeVariant.id, qty, true, secondSize || undefined)
                    }
                  >
                    {t.product.addToCart}
                  </button>
                </div>

                <div className="pdp-actions-row">
                  <button
                    type="button"
                    className="btn btn--accent"
                    onClick={() =>
                      activeVariant &&
                      addToCart(product.id, activeVariant.id, qty, true, secondSize || undefined)
                    }
                  >
                    {t.product.buyNow}
                  </button>
                  <button
                    type="button"
                    className={`pdp-wish-btn${wished ? ' is-active' : ''}`}
                    aria-label={wished ? 'Убрать из избранного' : 'В избранное'}
                    onClick={() => toggleWishlist(product.id)}
                  >
                    <IconHeart size={18} filled={wished} />
                  </button>
                </div>
              </>
            )}

            <a
              href={buildWhatsAppUrl(whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <IconWhatsApp size={17} />
              <span>{t.product.whatsappBtn}</span>
            </a>

            <div className="product-meta">
              <div>
                <span>SKU:</span>
                <strong>{product.sku}</strong>
              </div>
              <div>
                <span>Тип:</span>
                <strong>{locale === 'kg' ? product.typeKg : product.type}</strong>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <span>Статус:</span>
                <strong>{activeVariant?.available ? t.product.inStock : t.product.soldOut}</strong>
              </div>
            </div>

            <div className="accordion">
              {product.details.map((row, idx) => (
                <div className="accordion__item" key={row.label}>
                  <button
                    type="button"
                    className="accordion__head"
                    onClick={() => setOpenAcc(openAcc === idx ? null : idx)}
                  >
                    <span>{locale === 'kg' ? row.labelKg : row.label}</span>
                    <IconPlus size={14} />
                  </button>
                  {openAcc === idx && (
                    <div className="accordion__body">{locale === 'kg' ? row.bodyKg : row.body}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hurry countdown */}
      <section className="section hurry">
        <div className="container">
          <div className="section__head">
            <h2 className="section__title">{t.product.hurry}</h2>
            <div className="hurry__timer">
              <div>
                <b>{days}</b>
                <small>{t.announcement.days}</small>
              </div>
              <div>
                <b>{String(hours).padStart(2, '0')}</b>
                <small>{t.announcement.hours}</small>
              </div>
              <div>
                <b>{String(mins).padStart(2, '0')}</b>
                <small>{t.announcement.mins}</small>
              </div>
              <div>
                <b>{String(secs).padStart(2, '0')}</b>
                <small>{t.announcement.secs}</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="section section--flush-top">
        <div className="container">
          <div className="section__head">
            <h2 className="section__title">{t.product.storiesHeading}</h2>
          </div>
          <div className="stories__grid">
            <a
              href="#/collection?c=women"
              className="stories__item"
              onClick={(e) => {
                e.preventDefault();
                navigate('#/collection?c=women');
              }}
            >
              <SafeImage image={{ src: MEDIA.oliveSuit, alt: 'Лёгкие слои', className: 'img-pos-top' }} />
              <div>
                <small>Капсула</small>
                <h3>Лёгкие слои</h3>
              </div>
            </a>
            <a
              href="#/collection?c=men"
              className="stories__item"
              onClick={(e) => {
                e.preventDefault();
                navigate('#/collection?c=men');
              }}
            >
              <SafeImage image={{ src: MEDIA.charcoalCoat, alt: 'Городской комплект', className: 'img-pos-top' }} />
              <div>
                <small>Капсула</small>
                <h3>Городской комплект</h3>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--flush-top">
        <div className="container">
          <div className="faq">
            <div className="section__head">
              <h2 className="section__title">{t.product.faqHeading}</h2>
            </div>
            <div className="accordion">
              {t.product.faq.map((item, idx) => (
                <div className="accordion__item" key={item.label}>
                  <button
                    type="button"
                    className="accordion__head"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  >
                    <span>{item.label}</span>
                    <IconPlus size={14} />
                  </button>
                  {openFaq === idx && <div className="accordion__body">{item.body}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="section section--flush-top">
        <div className="container">
          <div className="section__head">
            <h2 className="section__title">{t.product.related}</h2>
          </div>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={t.product.sizeGuide}
          onClick={() => setSizeGuideOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-card__head">
              <h3>{t.product.sizeGuide}</h3>
              <button type="button" onClick={() => setSizeGuideOpen(false)} aria-label="Закрыть">
                <IconClose size={20} />
              </button>
            </div>

            {isShoes ? (
              <div className="size-table-wrap">
                <table className="size-table">
                  <thead>
                    <tr>
                      <th>EU</th>
                      <th>Длина стопы (см)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_GUIDE_SHOES.map((row) => (
                      <tr key={row.eu}>
                        <td><strong>{row.eu}</strong></td>
                        <td>{row.footCm} см</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="size-table-wrap">
                <table className="size-table">
                  <thead>
                    <tr>
                      <th>Размер</th>
                      <th>RU</th>
                      <th>Грудь</th>
                      <th>Талия</th>
                      <th>Бёдра</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_GUIDE_CLOTHING.map((row) => (
                      <tr key={row.size}>
                        <td><strong>{row.size}</strong></td>
                        <td>{row.ru}</td>
                        <td>{row.chest} см</td>
                        <td>{row.waist} см</td>
                        <td>{row.hips} см</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <p style={{ fontSize: 13, color: 'var(--muted)' }}>
              Сомневаетесь между двумя размерами? Выберите второй размер на карточке товара — курьер по Бишкеку привезёт оба на бесплатную примерку.
            </p>
          </div>
        </div>
      )}
    </main>
  );
};
