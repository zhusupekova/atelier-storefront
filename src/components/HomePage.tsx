import React, { useEffect, useRef, useState } from 'react';
import {
  buildWhatsAppUrl,
  FITTING_SLOTS,
  formatSom,
  getProductById,
  MEDIA,
  SHOWROOM_2GIS_URL,
  WORD_SCROLL_ROWS,
} from '../data/storefront';
import { FittingBooking, useStore } from '../context/StoreContext';
import {
  IconArrowUpRight,
  IconChevronLeft,
  IconChevronRight,
  IconMapPin,
  IconPhone,
  IconWhatsApp,
} from './Icons';
import { ProductCard } from './ProductCard';
import { SafeImage } from './SafeImage';

function seededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 1831565813) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function useHeroEffects(
  heroRef: React.RefObject<HTMLElement | null>,
  canvasRef: React.RefObject<HTMLCanvasElement | null>
) {
  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rand = seededRandom(20260802);
    const particles = Array.from({ length: 72 }, () => ({
      x: rand(),
      y: rand(),
      r: 0.6 + rand() * 2.1,
      depth: 0.3 + rand() * 0.7,
      phase: rand() * Math.PI * 2,
      speed: 4e-4 + rand() * 8e-4,
      drift: 8e-6 + rand() * 3e-5,
    }));

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const draw = (time: number, px: number, py: number) => {
      ctx.clearRect(0, 0, w, h);
      const gx = w * (0.62 + 0.16 * Math.sin(time * 7e-5)) + px * w * 0.08;
      const gy = h * (0.3 + 0.1 * Math.cos(time * 5e-5)) + py * h * 0.08;
      const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(w, h) * 0.55);
      grad.addColorStop(0, 'rgba(255, 236, 200, 0.16)');
      grad.addColorStop(0.45, 'rgba(255, 222, 184, 0.05)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const bx = w * (0.5 + 0.35 * Math.sin(time * 45e-6 + 1.3)) + px * w * 0.05;
      ctx.save();
      ctx.translate(bx, h / 2);
      ctx.rotate(-0.42);
      const beam = ctx.createLinearGradient(-w * 0.09, 0, w * 0.09, 0);
      beam.addColorStop(0, 'rgba(255, 255, 255, 0)');
      beam.addColorStop(0.5, 'rgba(255, 240, 214, 0.1)');
      beam.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = beam;
      ctx.fillRect(-w, -h * 1.5, w * 2, h * 3);
      ctx.restore();

      for (const p of particles) {
        const pyNorm = ((p.y - time * p.drift) % 1 + 1) % 1;
        const pxNorm = p.x + 0.012 * Math.sin(time * 2e-4 + p.phase);
        const alpha = (0.06 + 0.26 * (0.5 + 0.5 * Math.sin(time * p.speed + p.phase))) * p.depth;
        const cx = pxNorm * w + px * 46 * p.depth;
        const cy = pyNorm * h + py * 30 * p.depth;

        ctx.beginPath();
        ctx.arc(cx, cy, p.r * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 244, 224, ${(alpha * 0.35).toFixed(3)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(cx, cy, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 244, 224, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0, 0, 0);
    };

    if (reduced) {
      resize();
      window.addEventListener('resize', resize);
      return () => window.removeEventListener('resize', resize);
    }

    const loop = (t: number) => {
      raf = 0;
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      hero.style.setProperty('--hero-px', current.x.toFixed(4));
      hero.style.setProperty('--hero-py', current.y.toFixed(4));
      draw(t, current.x, current.y);
      if (visible) raf = window.requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      target.x = (e.clientX - rect.left) / rect.width - 0.5;
      target.y = (e.clientY - rect.top) / rect.height - 0.5;
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible && !raf) raf = window.requestAnimationFrame(loop);
    });

    resize();
    raf = window.requestAnimationFrame(loop);
    io.observe(hero);
    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', resize);

    return () => {
      io.disconnect();
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', resize);
      if (raf) window.cancelAnimationFrame(raf);
      hero.style.removeProperty('--hero-px');
      hero.style.removeProperty('--hero-py');
    };
  }, [heroRef, canvasRef]);
}

function useMagnetic<T extends HTMLElement>(strength = 5) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2));
      const y = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2));
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    };
    const onLeave = () => {
      el.style.transform = '';
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [strength]);
  return ref;
}

function useParallax(sectionRef: React.RefObject<HTMLElement | null>, factor = 0.12) {
  const layerRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const sec = sectionRef.current;
    const layer = layerRef.current;
    if (!sec || !layer) return;
    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const delta = r.top + r.height / 2 - window.innerHeight / 2;
      layer.style.transform = `translateY(${(-delta * factor).toFixed(1)}px)`;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
      layer.style.transform = '';
    };
  }, [sectionRef, factor]);
  return layerRef;
}

export const HomePage: React.FC = () => {
  const { locale, t, navigate, bookFitting, showToast } = useStore();
  const [heroSlide, setHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [stmtIndex, setStmtIndex] = useState(0);
  const [curatedIdx, setCuratedIdx] = useState(0);
  const [curatedCols, setCuratedCols] = useState(3);
  const [testiIdx, setTestiIdx] = useState(0);
  const [testiCols, setTestiCols] = useState(3);

  useEffect(() => {
    const updateCols = () => {
      const w = window.innerWidth;
      if (w <= 560) {
        setCuratedCols(1);
        setTestiCols(1);
      } else if (w <= 900) {
        setCuratedCols(2);
        setTestiCols(2);
      } else {
        setCuratedCols(3);
        setTestiCols(3);
      }
    };
    updateCols();
    window.addEventListener('resize', updateCols);
    return () => window.removeEventListener('resize', updateCols);
  }, []);

  // Showroom booking state
  const [fitName, setFitName] = useState('');
  const [fitPhone, setFitPhone] = useState('+996 ');
  const [fitDate, setFitDate] = useState(() => {
    const d = new Date(Date.now() + 86400000);
    return d.toISOString().split('T')[0];
  });
  const [fitSlot, setFitSlot] = useState(FITTING_SLOTS[2]);
  const [lastBooking, setLastBooking] = useState<FittingBooking | null>(null);

  // Swipe / drag state for Curated carousel
  const curatedDrag = useRef<{ startX: number; dragging: boolean }>({ startX: 0, dragging: false });
  const curatedTrackRef = useRef<HTMLDivElement | null>(null);
  // Swipe / drag state for Testimonials carousel
  const testiDrag = useRef<{ startX: number; dragging: boolean }>({ startX: 0, dragging: false });

  const heroRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const magCtaRef = useMagnetic<HTMLSpanElement>(5);
  const magArrowsRef = useMagnetic<HTMLDivElement>(4);
  const promoSecRef = useRef<HTMLElement | null>(null);
  const promoParallaxRef = useParallax(promoSecRef, 0.12);
  const seasonSecRef = useRef<HTMLElement | null>(null);
  const seasonParallaxRef = useParallax(seasonSecRef, 0.1);
  const wordScrollRef = useRef<HTMLElement | null>(null);

  useHeroEffects(heroRef, canvasRef);

  const slideCount = t.hero.slides.length;
  const activeSlide = t.hero.slides[heroSlide];

  // Hero autoplay (6s, pauses on hover)
  useEffect(() => {
    if (heroPaused || slideCount <= 1) return;
    const id = window.setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % slideCount);
    }, 6000);
    return () => window.clearInterval(id);
  }, [heroPaused, slideCount, heroSlide]);

  // Rotating statement lines
  useEffect(() => {
    const id = window.setInterval(() => {
      setStmtIndex((prev) => (prev + 1) % t.statement.words.length);
    }, 1600);
    return () => window.clearInterval(id);
  }, [t.statement.words.length]);

  // Word-scroll horizontal parallax
  useEffect(() => {
    const sec = wordScrollRef.current;
    if (!sec) return;
    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rows = Array.from(sec.querySelectorAll<HTMLDivElement>('.word-scroll__row'));
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const progress = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      const centered = Math.max(-1, Math.min(1, (progress - 0.5) * 2));
      rows.forEach((row, i) => {
        const dir = i % 2 === 0 ? -1 : 1;
        row.style.transform = `translate3d(${(centered * dir * 48).toFixed(1)}px, 0, 0)`;
      });
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const trendProducts = ['p-cloud-cardigan', 'p-shadow-coat', 'p-dune-coat', 'p-eclipse-coat']
    .map(getProductById)
    .filter(Boolean);

  const curatedProducts = [
    'p-dune-coat',
    'p-noir-dress',
    'p-cloud-cardigan',
    'p-field-coords',
    'p-solstice-pullover',
    'p-eclipse-coat',
  ]
    .map(getProductById)
    .filter(Boolean);

  const trioMinis = ['p-dune-coat', 'p-signal-sweater'].map(getProductById).filter(Boolean);

  const vibeProducts = ['p-harbor-tote', 'p-stride-boots', 'p-archives-bag', 'p-column-pants']
    .map(getProductById)
    .filter(Boolean);

  const loungeProducts = ['p-signal-sweater', 'p-solstice-pullover']
    .map(getProductById)
    .filter(Boolean);

  const marqueeItems = (text: string) =>
    Array.from({ length: 12 }, (_, i) => <span key={i}>{text}</span>);

  const testiItems = t.testimonials.items;

  const maxCuratedIdx = Math.max(0, curatedProducts.length - curatedCols);
  const safeCuratedIdx = Math.min(curatedIdx, maxCuratedIdx);

  const onCuratedPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    curatedDrag.current = { startX: e.clientX, dragging: true };
    curatedTrackRef.current?.classList.add('is-dragging');
  };
  const onCuratedPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!curatedDrag.current.dragging) return;
    const dx = e.clientX - curatedDrag.current.startX;
    curatedDrag.current.dragging = false;
    curatedTrackRef.current?.classList.remove('is-dragging');
    if (dx < -45) {
      setCuratedIdx((prev) => Math.min(maxCuratedIdx, prev + 1));
    } else if (dx > 45) {
      setCuratedIdx((prev) => Math.max(0, prev - 1));
    }
  };

  const onTestiPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    testiDrag.current = { startX: e.clientX, dragging: true };
  };
  const onTestiPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!testiDrag.current.dragging) return;
    const dx = e.clientX - testiDrag.current.startX;
    testiDrag.current.dragging = false;
    if (dx < -45) {
      setTestiIdx((prev) => (prev + 1) % testiItems.length);
    } else if (dx > 45) {
      setTestiIdx((prev) => (prev - 1 + testiItems.length) % testiItems.length);
    }
  };

  const handleFittingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fitName.trim() || fitPhone.trim().length < 9) {
      showToast('Введите ваше имя и телефон +996');
      return;
    }
    const booking = bookFitting({
      name: fitName.trim(),
      phone: fitPhone.trim(),
      date: fitDate,
      slot: fitSlot,
    });
    setLastBooking(booking);
    setFitName('');
  };

  return (
    <main id="main">
      {/* 1. HERO SPLIT WITH AUTOPLAY */}
      <section
        className="hero"
        aria-label="Главная кампания"
        ref={heroRef}
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        <div className="hero__track">
          <div className="hero__slides" style={{ transform: `translateX(${-heroSlide * 100}%)` }}>
            {t.hero.slides.map((s, idx) => (
              <div className="hero__slide" key={idx} aria-hidden={idx !== heroSlide}>
                <SafeImage image={s.image} loading={idx === 0 ? 'eager' : 'lazy'} />
              </div>
            ))}
          </div>

          <div className="hero__arrows magnetic" ref={magArrowsRef}>
            <button
              type="button"
              className="arrow-btn arrow-btn--outline"
              aria-label="Следующий слайд"
              onClick={() => setHeroSlide((prev) => (prev + 1) % slideCount)}
            >
              <IconChevronRight size={18} />
            </button>
            <button
              type="button"
              className="arrow-btn arrow-btn--outline"
              aria-label="Предыдущий слайд"
              onClick={() => setHeroSlide((prev) => (prev - 1 + slideCount) % slideCount)}
            >
              <IconChevronLeft size={18} />
            </button>
          </div>
        </div>

        <canvas className="hero__fx" ref={canvasRef} aria-hidden="true" />

        <div className="hero__content">
          <span className="hero__look-code hero-anim" style={{ animationDelay: '0.05s' }}>
            LOOK {String(heroSlide + 1).padStart(2, '0')} / {String(slideCount).padStart(2, '0')} — {t.hero.lookCode}
          </span>
          <h1 className="hero__title hero-anim" key={heroSlide} style={{ animationDelay: '0.15s' }}>
            {activeSlide.titleLines.map((line, i) => (
              <span key={i}>{line}</span>
            ))}
          </h1>
          <span className="magnetic hero-anim" ref={magCtaRef} style={{ animationDelay: '0.35s' }}>
            <a
              href={activeSlide.href}
              className="btn btn--light"
              onClick={(e) => {
                e.preventDefault();
                navigate(activeSlide.href);
              }}
            >
              {activeSlide.cta}
            </a>
          </span>

          <div className="hero__collections hero-anim" style={{ animationDelay: '0.55s' }}>
            {t.hero.chips.map((chip) => (
              <a
                key={chip.label}
                href={chip.href}
                className="hero__chip"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(chip.href);
                }}
              >
                <SafeImage image={chip.image} />
                <div>
                  <strong>{chip.label}</strong>
                  <small>● {chip.sub}</small>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="hero__index" aria-hidden="true">
          {String(heroSlide + 1).padStart(2, '0')} / {String(slideCount).padStart(2, '0')}
        </div>

        {!heroPaused && (
          <div className="hero__progress" aria-hidden="true">
            <div key={heroSlide} className="hero__progress-bar" />
          </div>
        )}
      </section>

      {/* 2. TREND GRID */}
      <section className="section reveal">
        <div className="container">
          <div className="section__head">
            <h2 className="section__title">{t.trendHeading}</h2>
          </div>
          <div className="product-grid">
            {trendProducts.map((p) => (
              <ProductCard key={p!.id} product={p!} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. WORD SCROLL */}
      <section className="word-scroll" ref={wordScrollRef} aria-hidden="true">
        {WORD_SCROLL_ROWS.map((row, rIdx) => (
          <div className="word-scroll__row" key={rIdx}>
            {row.map((cell, cIdx) =>
              cell.type === 'text' ? (
                <span key={cIdx}>{locale === 'kg' ? cell.textKg : cell.text}</span>
              ) : (
                <SafeImage key={cIdx} image={cell.image} />
              )
            )}
          </div>
        ))}
      </section>

      {/* 4. CURATED LOOKS (Draggable / Swipeable Carousel) */}
      <section className="section reveal">
        <div className="container">
          <div className="section__head">
            <h2 className="section__title">{t.curatedHeading}</h2>
            <div className="section__nav">
              <button
                type="button"
                className="arrow-btn"
                aria-label="Предыдущие образы"
                onClick={() => setCuratedIdx((prev) => Math.max(0, prev - 1))}
              >
                <span aria-hidden="true">‹</span>
              </button>
              <button
                type="button"
                className="arrow-btn"
                aria-label="Следующие образы"
                onClick={() => setCuratedIdx((prev) => Math.min(maxCuratedIdx, prev + 1))}
              >
                <span aria-hidden="true">›</span>
              </button>
            </div>
          </div>
          <div className="curated">
            <div className="curated__cats">
              {t.curatedCats.map((cat) => (
                <a
                  key={cat.label}
                  href={cat.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(cat.href);
                  }}
                >
                  <SafeImage image={cat.image} />
                  <span>{cat.label}</span>
                </a>
              ))}
            </div>
            <div className="carousel">
              <div
                ref={curatedTrackRef}
                className="carousel__track"
                onPointerDown={onCuratedPointerDown}
                onPointerUp={onCuratedPointerUp}
                onPointerCancel={onCuratedPointerUp}
                style={{
                  transform: `translateX(calc(-${safeCuratedIdx} * (${100 / curatedCols}% + ${20 / curatedCols}px)))`,
                }}
              >
                {curatedProducts.map((p) => (
                  <div
                    key={p!.id}
                    className="curated-slide"
                    style={{
                      flex: `0 0 calc((100% - ${(curatedCols - 1) * 20}px) / ${curatedCols})`,
                    }}
                  >
                    <ProductCard product={p!} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TRIO */}
      <section className="section section--flush-top trio-section reveal">
        <div className="trio">
          <a
            href="#/collection?c=women"
            className="trio__img"
            onClick={(e) => {
              e.preventDefault();
              navigate('#/collection?c=women');
            }}
          >
            <SafeImage image={{ src: MEDIA.oliveSuit, alt: 'Оливковый костюм Atelier', className: 'img-pos-top' }} />
          </a>

          <div className="trio__center">
            <SafeImage image={{ src: MEDIA.heroAutumn, alt: 'Капсула Тихая роскошь', className: 'img-pos-center' }} />
            <div className="trio__offer">
              <span className="badge badge--sale">{t.trio.badge}</span>
              <h3>{t.trio.heading}</h3>
              <a
                href="#/collection?sale=1"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('#/collection?sale=1');
                }}
              >
                ● {t.trio.cta}
              </a>
            </div>
            <div className="trio__minis">
              {trioMinis.map((m) => (
                <a
                  key={m!.id}
                  href={`#/product/${m!.slug}`}
                  className="trio__mini"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`#/product/${m!.slug}`);
                  }}
                >
                  {m!.badges.length > 0 && (
                    <span
                      className={`badge${m!.badges[0].kind === 'sale' ? ' badge--sale' : ''}${
                        m!.badges[0].kind === 'soldout' ? ' badge--soldout' : ''
                      }`}
                    >
                      {locale === 'kg' ? m!.badges[0].labelKg : m!.badges[0].label}
                    </span>
                  )}
                  <SafeImage image={m!.images[0]} />
                  <div>
                    <strong>{locale === 'kg' ? m!.nameKg : m!.name}</strong>
                    <span>{formatSom(m!.price)}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <a
            href="#/collection?c=men"
            className="trio__img"
            onClick={(e) => {
              e.preventDefault();
              navigate('#/collection?c=men');
            }}
          >
            <SafeImage image={{ src: MEDIA.charcoalCoat, alt: 'Мужской образ Atelier', className: 'img-pos-top' }} />
          </a>
        </div>
      </section>

      {/* 6. PROMO BANNER */}
      <section className="promo-banner" ref={promoSecRef}>
        <div className="promo-banner__bg parallax-layer" ref={promoParallaxRef}>
          <SafeImage image={{ src: MEDIA.blackDress, alt: 'Бестселлеры Atelier', className: 'img-tone-dark img-pos-top' }} />
        </div>
        <div className="promo-banner__marquee marquee" aria-hidden="true">
          <div className="marquee__track">{marqueeItems(t.promo.marquee)}</div>
        </div>
        <div className="promo-banner__body">
          <div>
            <h2>{t.promo.heading}</h2>
            <p>{t.promo.body}</p>
          </div>
          <a
            href="#/collection?sale=1"
            className="btn btn--light"
            onClick={(e) => {
              e.preventDefault();
              navigate('#/collection?sale=1');
            }}
          >
            {t.promo.cta}
          </a>
        </div>
      </section>

      {/* 7. STATEMENT */}
      <section className="statement">
        <div className="statement__bg">
          <SafeImage image={{ src: MEDIA.heroAutumn, alt: 'Философия гардероба', className: 'img-pos-center' }} />
        </div>
        <div className="statement__words">
          {t.statement.words.map((word, idx) => (
            <span
              key={word}
              className={idx === stmtIndex ? 'is-active' : ''}
              onClick={() => setStmtIndex(idx)}
            >
              {word}
            </span>
          ))}
        </div>
        <div className="statement__side">
          <p>{t.statement.body}</p>
          <a
            href="#/collection"
            className="btn btn--light"
            onClick={(e) => {
              e.preventDefault();
              navigate('#/collection');
            }}
          >
            {t.statement.cta}
          </a>
        </div>
      </section>

      {/* 8. DUO */}
      <section className="section reveal">
        <div className="container">
          <div className="duo">
            <div className="duo__img">
              <SafeImage image={{ src: MEDIA.stripedSweater, alt: 'Полосатый свитер Signal', className: 'img-pos-top' }} />
            </div>
            <div className="duo__text">
              <h2>{t.duo.heading}</h2>
              <p>{t.duo.p1}</p>
              <p>{t.duo.p2}</p>
              <a
                href="#/collection"
                className="btn"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('#/collection');
                }}
              >
                {t.duo.cta}
              </a>
            </div>
            <div className="duo__img duo__img--right">
              <SafeImage image={{ src: MEDIA.heroSuit, alt: 'Чёрно-белый портрет', className: 'img-tone-bw img-pos-right' }} />
            </div>
          </div>
        </div>
      </section>

      {/* 9. VIBE */}
      <section className="section section--flush-top reveal">
        <div className="container">
          <div className="vibe">
            <div className="vibe__img">
              <SafeImage image={{ src: MEDIA.ochrePullover, alt: 'Кашемировый пуловер Solstice', className: 'img-pos-top' }} />
            </div>
            <div className="vibe__mid">
              <h2>{t.vibe.heading}</h2>
              <p>{t.vibe.body}</p>
              {t.vibe.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(l.href);
                  }}
                >
                  {l.label}
                  <IconArrowUpRight size={14} />
                </a>
              ))}
            </div>
            <div className="vibe__grid">
              {vibeProducts.map((p) => (
                <ProductCard key={p!.id} product={p!} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. SEASON */}
      <section className="season" ref={seasonSecRef}>
        <div className="parallax-layer" ref={seasonParallaxRef}>
          <SafeImage image={{ src: MEDIA.heroSuit, alt: 'Новая коллекция уже в шоуруме', className: 'img-pos-center' }} />
        </div>
        <h2>{t.seasonHeading}</h2>
      </section>

      {/* 11. EDITORIAL DARK */}
      <section className="editorial-dark reveal">
        <div className="container">
          <h2>{t.editorialDark.heading}</h2>
          <p>{t.editorialDark.p1}</p>
          <p>{t.editorialDark.p2}</p>
          <a
            href="#/collection"
            className="btn btn--light"
            onClick={(e) => {
              e.preventDefault();
              navigate('#/collection');
            }}
          >
            {t.editorialDark.cta}
          </a>
        </div>
      </section>

      {/* 12. STRIP MARQUEE */}
      <section className="strip-marquee" aria-hidden="true">
        <div className="marquee">
          <div className="marquee__track">{marqueeItems(t.stripMarquee)}</div>
        </div>
      </section>

      {/* 13. TWIN */}
      <section className="twin reveal">
        <div className="container">
          <div className="twin__grid">
            <a
              href="#/collection?c=accessories"
              className="twin__item"
              onClick={(e) => {
                e.preventDefault();
                navigate('#/collection?c=accessories');
              }}
            >
              <SafeImage image={{ src: MEDIA.toteBag, alt: 'Кожаная сумка Harbor', className: 'img-pos-center' }} />
              <span className="round-icon">
                <IconArrowUpRight size={20} />
              </span>
            </a>
            <a
              href="#/collection?c=accessories"
              className="twin__item"
              onClick={(e) => {
                e.preventDefault();
                navigate('#/collection?c=accessories');
              }}
            >
              <SafeImage image={{ src: MEDIA.ankleBoots, alt: 'Кожаные ботильоны Stride', className: 'img-pos-center' }} />
              <span className="round-icon">
                <IconArrowUpRight size={20} />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 14. LOOKBOOK */}
      <section className="section reveal" id="lookbook">
        <div className="container">
          <div className="section__head">
            <div>
              <h2 className="section__title">{t.lookbook.heading}</h2>
              <p style={{ maxWidth: 520, marginTop: 12, color: 'var(--muted)' }}>{t.lookbook.body}</p>
            </div>
          </div>

          <div className="lookbook">
            <div className="lookbook__item lookbook__item--hero">
              <SafeImage image={{ src: MEDIA.heroAutumn, alt: 'Главный кадр лукбука', className: 'img-pos-center' }} />
              <div className="lookbook__tag">
                <small>{t.lookbook.tagSmall}</small>
                <strong>{t.lookbook.tagStrong}</strong>
              </div>
            </div>
            <div className="lookbook__item">
              <SafeImage image={{ src: MEDIA.blackDress, alt: 'Лукбук образ 02', className: 'img-pos-top' }} />
              <span className="lookbook__num">02</span>
            </div>
            <div className="lookbook__item">
              <SafeImage image={{ src: MEDIA.oliveSuit, alt: 'Лукбук образ 03', className: 'img-pos-top' }} />
              <span className="lookbook__num">03</span>
            </div>
            <div className="lookbook__item">
              <SafeImage image={{ src: MEDIA.stripedSweater, alt: 'Лукбук образ 04', className: 'img-pos-top' }} />
              <span className="lookbook__num">04</span>
            </div>
            <div className="lookbook__item">
              <SafeImage image={{ src: MEDIA.ochrePullover, alt: 'Лукбук образ 05', className: 'img-pos-top' }} />
              <span className="lookbook__num">05</span>
            </div>
          </div>
        </div>
      </section>

      {/* 15. LOUNGE */}
      <section className="lounge reveal">
        <div className="container">
          <div className="lounge__grid">
            <div>
              <div className="lounge__kicker">{t.lounge.kicker}</div>
              <h2>{t.lounge.heading}</h2>
            </div>
            <div className="lounge__text">
              <p>{t.lounge.p1}</p>
              <p>{t.lounge.p2}</p>
              <a
                href="#/collection"
                className="btn btn--light"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('#/collection');
                }}
              >
                {t.lounge.cta}
              </a>
            </div>
          </div>

          <div className="lounge__products">
            {loungeProducts.map((p) => (
              <ProductCard key={p!.id} product={p!} />
            ))}
          </div>
        </div>
      </section>

      {/* 16. SHOWROOM BISHKEK + 2GIS + PRIVATE FITTING */}
      <section className="section showroom reveal" id="showroom">
        <div className="container">
          <div className="showroom__grid">
            <div className="showroom__info">
              <div className="showroom__kicker">{t.showroom.kicker}</div>
              <h2>{t.showroom.heading}</h2>

              <div className="showroom__meta">
                <div>
                  <IconMapPin size={18} />
                  <span>{t.showroom.address}</span>
                </div>
                <div>
                  <IconPhone size={18} />
                  <span>{t.showroom.phone} · {t.showroom.hours}</span>
                </div>
              </div>

              <div className="showroom__actions">
                <a
                  href={SHOWROOM_2GIS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  {t.showroom.mapBtn}
                  <IconArrowUpRight size={15} />
                </a>
                <a
                  href={buildWhatsAppUrl('Здравствуйте! Подскажите, как пройти в шоурум Atelier на Токтогула 125?')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--whatsapp showroom__wa-btn"
                >
                  <IconWhatsApp size={16} />
                  {t.showroom.waBtn}
                </a>
              </div>
            </div>

            <div className="showroom__form-card">
              {lastBooking ? (
                <div>
                  <h3>{t.showroom.successTitle}</h3>
                  <p>
                    Ждём вас <strong>{lastBooking.date}</strong> в <strong>{lastBooking.slot}</strong> по адресу ул. Токтогула 125. Напомним в WhatsApp на номер <strong>{lastBooking.phone}</strong>.
                  </p>
                  <button
                    type="button"
                    className="btn"
                    style={{ marginTop: 12 }}
                    onClick={() => setLastBooking(null)}
                  >
                    Записать ещё раз
                  </button>
                </div>
              ) : (
                <>
                  <h3>{t.showroom.formTitle}</h3>
                  <p>{t.showroom.formDesc}</p>
                  <form className="checkout-form" onSubmit={handleFittingSubmit}>
                    <div className="checkout-field">
                      <input
                        type="text"
                        required
                        value={fitName}
                        onChange={(e) => setFitName(e.target.value)}
                        placeholder={t.showroom.namePlaceholder}
                      />
                    </div>
                    <div className="checkout-field">
                      <input
                        type="tel"
                        required
                        value={fitPhone}
                        onChange={(e) => setFitPhone(e.target.value)}
                        placeholder={t.showroom.phonePlaceholder}
                      />
                    </div>
                    <div className="checkout-field">
                      <label>{t.showroom.dateLabel}</label>
                      <input
                        type="date"
                        value={fitDate}
                        onChange={(e) => setFitDate(e.target.value)}
                      />
                    </div>
                    <div className="checkout-field">
                      <label>{t.showroom.timeLabel}</label>
                      <div className="slot-grid">
                        {FITTING_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            className={`slot-btn${fitSlot === slot ? ' is-active' : ''}`}
                            onClick={() => setFitSlot(slot)}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button type="submit" className="btn" style={{ width: '100%' }}>
                      {t.showroom.submitBtn}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 17. TESTIMONIALS (Swipeable) */}
      <section className="section testimonials reveal">
        <div className="container">
          <div className="section__head">
            <h2 className="section__title">{t.testimonials.heading}</h2>
            <div className="section__nav">
              <button
                type="button"
                className="arrow-btn"
                aria-label="Предыдущий отзыв"
                onClick={() => setTestiIdx((prev) => (prev - 1 + testiItems.length) % testiItems.length)}
              >
                <span aria-hidden="true">‹</span>
              </button>
              <button
                type="button"
                className="arrow-btn"
                aria-label="Следующий отзыв"
                onClick={() => setTestiIdx((prev) => (prev + 1) % testiItems.length)}
              >
                <span aria-hidden="true">›</span>
              </button>
            </div>
          </div>

          <div
            className="carousel"
            onPointerDown={onTestiPointerDown}
            onPointerUp={onTestiPointerUp}
            onPointerCancel={onTestiPointerUp}
          >
            <div className="testimonial__track">
              {Array.from({ length: testiCols }, (_, offset) => {
                const item = testiItems[(testiIdx + offset) % testiItems.length];
                return (
                  <div className="testimonial-card" key={`${item.author}-${offset}`}>
                    {offset === 0 ? (
                      <div className="testimonial-card--img" style={{ marginBottom: 14 }}>
                        <SafeImage image={{ src: MEDIA.oliveSuit, alt: 'Клиенты Atelier Бишкек', className: 'img-pos-top' }} />
                      </div>
                    ) : null}
                    <div className="testimonial-card--text">
                      <h4>{item.heading}</h4>
                      <p>«{item.body}»</p>
                      <div className="testimonial-card__author">
                        <SafeImage image={item.avatar} />
                        <div>
                          <strong>{item.author}</strong>
                          <small>{item.role}</small>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
