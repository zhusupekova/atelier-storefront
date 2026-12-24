import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { IconChevronRight, IconGlobe, IconMail, IconPhone, IconSocial } from './Icons';

export const Footer: React.FC = () => {
  const { t, navigate, toggleLocale, showToast } = useStore();
  const [email, setEmail] = useState('');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!ok) {
      showToast(t.newsletter.invalid);
      return;
    }
    showToast(t.newsletter.success);
    setEmail('');
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="newsletter">
          <h2>{t.newsletter.heading}</h2>
          <form onSubmit={onSubmit} noValidate>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.newsletter.placeholder}
              aria-label={t.newsletter.placeholder}
            />
            <button type="submit" aria-label="Подписаться">
              <IconChevronRight size={18} />
            </button>
          </form>
        </div>

        <div className="footer__cols">
          <div className="footer__brand">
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
            <p className="footer__address">{t.footer.address}</p>

            <div className="footer__contact">
              <div>
                <span className="round">
                  <IconMail size={16} />
                </span>
                <div>
                  <small>{t.footer.emailLabel}</small>
                  <strong>{t.footer.emailValue}</strong>
                </div>
              </div>
              <div>
                <span className="round">
                  <IconPhone size={16} />
                </span>
                <div>
                  <small>{t.footer.phoneLabel}</small>
                  <strong>{t.footer.phoneValue}</strong>
                </div>
              </div>
            </div>

            <h4>{t.footer.socialHeading}</h4>
            <div className="footer__social">
              <a href="#/" onClick={(e) => { e.preventDefault(); showToast('Instagram: @atelier.bishkek'); }} aria-label="Instagram">
                <IconSocial icon="instagram" />
              </a>
              <a href="#/" onClick={(e) => { e.preventDefault(); showToast('Telegram: @atelier_kg'); }} aria-label="Telegram">
                <IconSocial icon="telegram" />
              </a>
              <a href="#/" onClick={(e) => { e.preventDefault(); showToast('TikTok: @atelier.kg'); }} aria-label="TikTok">
                <IconSocial icon="tiktok" />
              </a>
              <a href="#/" onClick={(e) => { e.preventDefault(); showToast('YouTube: Atelier Bishkek'); }} aria-label="YouTube">
                <IconSocial icon="youtube" />
              </a>
            </div>
          </div>

          {t.footer.columns.map((col) => (
            <div key={col.heading}>
              <h4>{col.heading}</h4>
              <nav aria-label={col.heading}>
                {col.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(link.href);
                    }}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <div>
            <button type="button" className="footer__locale" onClick={toggleLocale}>
              <IconGlobe size={13} />
              <span>{t.announcement.locale}</span>
            </button>
            <p>{t.footer.copyright}</p>
          </div>

          <div className="footer__pay" aria-label="Способы оплаты в Кыргызстане">
            <span data-brand="mbank">MBANK</span>
            <span data-brand="omoney">O!Money</span>
            <span data-brand="megapay">MegaPay</span>
            <span data-brand="elsom">ЭЛСОМ</span>
            <span data-brand="elkart">ЭЛКАРТ</span>
            <span data-brand="visa">VISA</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
