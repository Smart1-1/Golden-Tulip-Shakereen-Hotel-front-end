import React from 'react';
import { useSite } from '../../context/SiteContext';

export const ImageStrip = ({ images = [], title }) => {
  const { t } = useSite();
  if (!images.length) return null;
  return (
    <section className="container image-strip">
      {title && <h3 className="section-subtitle" data-reveal>{t(title)}</h3>}
      <div className="image-strip__grid" data-stagger>
        {images.map((img) => (
          <figure className="glass-card image-strip__item" key={img.id}>
            <img src={img.thumb || img.src} alt={t(img.alt)} loading="lazy" />
            <figcaption>{t(img.title)}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};
