import React, { useState } from 'react';
import { COUNTDOWN_DURATION_MS } from '../data/storefront';
import { useCountdown, useStore } from '../context/StoreContext';
import { IconChevronDown, IconChevronLeft, IconChevronRight, IconGlobe } from './Icons';

export const AnnouncementBar: React.FC = () => {
  const { t, toggleLocale } = useStore();
  const { days, hours, mins, secs } = useCountdown(COUNTDOWN_DURATION_MS);
  const [msgIndex, setMsgIndex] = useState(0);

  const msgs = t.announcement.messages;
  const shift = (delta: number) => setMsgIndex((prev) => (prev + delta + msgs.length) % msgs.length);

  return (
    <div className="announcement">
      <div className="container announcement__inner">
        <div className="announcement__countdown" role="timer" aria-label="Таймер акции">
          <b>{days}</b> {t.announcement.days} <span>:</span>{' '}
          <b>{String(hours).padStart(2, '0')}</b> {t.announcement.hours} <span>:</span>{' '}
          <b>{String(mins).padStart(2, '0')}</b> {t.announcement.mins} <span>:</span>{' '}
          <b key={secs} className="tick">
            {String(secs).padStart(2, '0')}
          </b>{' '}
          {t.announcement.secs}
        </div>

        <div className="announcement__promo">
          <button type="button" onClick={() => shift(-1)} aria-label="Предыдущее сообщение">
            <IconChevronLeft size={12} />
          </button>
          <p>{msgs[msgIndex]}</p>
          <button type="button" onClick={() => shift(1)} aria-label="Следующее сообщение">
            <IconChevronRight size={12} />
          </button>
        </div>

        <button
          type="button"
          className="announcement__locale"
          onClick={toggleLocale}
          title="Сменить язык (Русский / Кыргызча)"
        >
          <IconGlobe size={13} />
          <span>{t.announcement.locale}</span>
          <IconChevronDown size={10} />
        </button>
      </div>
    </div>
  );
};
