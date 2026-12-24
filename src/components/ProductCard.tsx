import React, { useMemo, useState } from 'react';
import { formatSom, getFirstAvailableVariant, Product } from '../data/storefront';
import { useStore } from '../context/StoreContext';
import { IconHeart } from './Icons';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { locale, t, addToCart, navigate, setQuickViewId, wishlist, toggleWishlist } = useStore();

  const colors = useMemo(() => {
    const seen = new Map<string, string>();
    for (const v of product.variants) {
      if (!seen.has(v.color)) seen.set(v.color, v.colorHex);
    }
    return Array.from(seen.entries()).map(([name, hex]) => ({ name, hex }));
  }, [product.variants]);

  const [activeColor, setActiveColor] = useState(colors[0]?.name || '');
  const firstAvail = getFirstAvailableVariant(product);
  const mainImg = (product.colorImages && product.colorImages[activeColor]) || product.images[0];
  const hoverImg = product.images[1] || mainImg;
  const title = locale === 'kg' ? product.nameKg : product.name;
  const wished = wishlist.includes(product.id);

  return (
    <article className="product-card">
      <div className="product-card__media">
        <a
          href={`#/product/${product.slug}`}
          className="product-card__link"
          onClick={(e) => {
            e.preventDefault();
            navigate(`#/product/${product.slug}`);
          }}
        >
          <SafeImage image={mainImg} className="product-card__img product-card__img--main" />
          <SafeImage image={hoverImg} className="product-card__img product-card__img--hover" />
        </a>

        <button
          type="button"
          className={`product-card__wish${wished ? ' is-active' : ''}`}
          aria-label={wished ? 'Убрать из избранного' : 'Добавить в избранное'}
          aria-pressed={wished}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
        >
          <IconHeart size={16} filled={wished} />
        </button>

        {product.badges.length > 0 && (
          <div className="product-card__badges">
            {product.badges.map((b, i) => (
              <span
                key={i}
                className={`badge${b.kind === 'sale' ? ' badge--sale' : ''}${b.kind === 'soldout' ? ' badge--soldout' : ''}`}
              >
                {locale === 'kg' ? b.labelKg : b.label}
              </span>
            ))}
          </div>
        )}

        <div className="product-card__quick">
          <button
            type="button"
            disabled={!firstAvail}
            onClick={() => firstAvail && addToCart(product.id, firstAvail.id, 1, true)}
          >
            {firstAvail ? t.product.quickAdd : t.product.soldOut}
          </button>
          <button type="button" onClick={() => setQuickViewId(product.id)}>
            {t.product.quickView}
          </button>
        </div>
      </div>

      <div className="product-card__info">
        <a
          href={`#/product/${product.slug}`}
          className="product-card__title"
          onClick={(e) => {
            e.preventDefault();
            navigate(`#/product/${product.slug}`);
          }}
        >
          {title}
        </a>

        <div className="product-card__price">
          <span>{formatSom(product.price)}</span>
          {product.compareAtPrice && <s>{formatSom(product.compareAtPrice)}</s>}
        </div>

        {colors.length > 1 && (
          <div className="product-card__swatches">
            {colors.map((c) => (
              <button
                key={c.name}
                type="button"
                className={`swatch${activeColor === c.name ? ' is-active' : ''}`}
                style={{ backgroundColor: c.hex }}
                aria-label={c.name}
                title={c.name}
                onClick={() => setActiveColor(c.name)}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
};
