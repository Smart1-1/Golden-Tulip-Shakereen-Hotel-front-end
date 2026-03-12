import React, { useEffect } from 'react';
import { useSite } from '../../context/SiteContext';

export const Lightbox = ({ items = [], activeIndex, onClose, onNext, onPrev }) => {
  const { t } = useSite();
  const current = activeIndex >= 0 ? items[activeIndex] : null;

  useEffect(() => {
    if (!current) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNext();
      if (event.key === 'ArrowLeft') onPrev();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [current, onClose, onNext, onPrev]);

  if (!current) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={t(current.title)}>
      <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={onPrev} aria-label="Previous">
        ‹
      </button>
      <figure className="lightbox__figure">
        <img src={current.src} alt={t(current.alt)} loading="lazy" />
        <figcaption>
          <h3>{t(current.title)}</h3>
          <p>{t(current.description)}</p>
        </figcaption>
      </figure>
      <button type="button" className="lightbox__nav lightbox__nav--next" onClick={onNext} aria-label="Next">
        ›
      </button>
    </div>
  );
};
