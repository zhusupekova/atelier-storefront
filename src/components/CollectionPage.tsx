import React, { useMemo, useState } from 'react';
import { COLLECTIONS, PRODUCTS } from '../data/storefront';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

export const CollectionPage: React.FC = () => {
  const { locale, t, route, navigate } = useStore();
  const initialCat = route.params.get('c') || 'all';
  const initialSale = route.params.get('sale') === '1';

  const [sort, setSort] = useState('featured');
  const [limit, setLimit] = useState(8);

  const activeFilter = initialSale ? 'sale' : initialCat;

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (initialSale) {
      list = list.filter((p) => Boolean(p.compareAtPrice));
    } else if (initialCat && initialCat !== 'all') {
      list = list.filter((p) => p.collectionSlugs.includes(initialCat));
    }

    if (sort === 'title') {
      list.sort((a, b) =>
        (locale === 'kg' ? a.nameKg : a.name).localeCompare(locale === 'kg' ? b.nameKg : b.name, 'ru')
      );
    } else if (sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }
    return list;
  }, [initialCat, initialSale, sort, locale]);

  const visible = filtered.slice(0, limit);

  const activeHeading = initialSale
    ? t.collection.sale
    : initialCat !== 'all'
    ? COLLECTIONS.find((c) => c.slug === initialCat)?.[locale === 'kg' ? 'nameKg' : 'name'] || t.collection.title
    : t.collection.title;

  return (
    <main id="main" className="section" style={{ paddingTop: 32 }}>
      <div className="container">
        <div className="page-head">
          <div className="breadcrumb">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigate('#/');
              }}
            >
              {t.collection.home}
            </a>
            <span>/</span>
            <span>{activeHeading}</span>
          </div>
          <h1>{activeHeading}</h1>
        </div>

        <div className="collection-toolbar">
          <div className="collection-chips">
            <button
              type="button"
              className={`chip${activeFilter === 'all' ? ' is-active' : ''}`}
              onClick={() => {
                setLimit(8);
                navigate('#/collection');
              }}
            >
              {t.collection.all}
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.slug}
                type="button"
                className={`chip${activeFilter === col.slug ? ' is-active' : ''}`}
                onClick={() => {
                  setLimit(8);
                  navigate(`#/collection?c=${col.slug}`);
                }}
              >
                <img src={col.image.src} alt="" referrerPolicy="no-referrer" />
                {locale === 'kg' ? col.nameKg : col.name}
              </button>
            ))}
            <button
              type="button"
              className={`chip${activeFilter === 'sale' ? ' is-active' : ''}`}
              onClick={() => {
                setLimit(8);
                navigate('#/collection?sale=1');
              }}
            >
              {t.collection.sale}
            </button>
          </div>

          <label className="sort-box">
            <span>{t.collection.sortBy}</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {t.collection.sorts.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {visible.length === 0 ? (
          <div className="collection-empty">
            <p>{t.collection.empty}</p>
          </div>
        ) : (
          <div className="product-grid">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        {visible.length < filtered.length && (
          <div className="load-more">
            <button type="button" className="btn" onClick={() => setLimit((prev) => prev + 8)}>
              {t.collection.loadMore}
            </button>
          </div>
        )}
      </div>
    </main>
  );
};
