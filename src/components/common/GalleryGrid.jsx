import React, { useMemo, useState } from 'react';
import { GALLERY_CATEGORIES } from '../../data/defaults';
import { useSite } from '../../context/SiteContext';
import { Lightbox } from './Lightbox';

const categoryLabel = (category) => ({
  en: category.charAt(0).toUpperCase() + category.slice(1),
  ar:
    category === 'rooms'
      ? 'الغرف'
      : category === 'suites'
        ? 'الأجنحة'
        : category === 'dining'
          ? 'المطاعم'
          : category === 'exterior'
            ? 'الواجهة'
            : 'الخدمات'
});

export const GalleryGrid = ({ images = [] }) => {
  const { t } = useSite();
  const [category, setCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const filtered = useMemo(() => {
    if (category === 'all') return images;
    return images.filter((image) => image.category === category);
  }, [category, images]);

  const openImage = (idx) => setLightboxIndex(idx);
  const closeImage = () => setLightboxIndex(-1);
  const nextImage = () => setLightboxIndex((idx) => (idx + 1) % filtered.length);
  const prevImage = () => setLightboxIndex((idx) => (idx - 1 + filtered.length) % filtered.length);

  return (
    <section className="container gallery-section">
      <div className="filter-row" data-reveal>
        <button
          type="button"
          className={`chip ${category === 'all' ? 'chip--active' : ''}`}
          onClick={() => setCategory('all')}
        >
          {t({ en: 'All', ar: 'الكل' })}
        </button>
        {GALLERY_CATEGORIES.map((entry) => (
          <button
            key={entry}
            type="button"
            className={`chip ${category === entry ? 'chip--active' : ''}`}
            onClick={() => setCategory(entry)}
          >
            {t(categoryLabel(entry))}
          </button>
        ))}
      </div>

      <div className="gallery-grid" data-stagger>
        {filtered.map((item, idx) => (
          <button className="gallery-card" key={item.id} onClick={() => openImage(idx)} type="button">
            <img src={item.thumb || item.src} alt={t(item.alt)} loading="lazy" />
            <span>{t(item.title)}</span>
          </button>
        ))}
      </div>

      <Lightbox
        items={filtered}
        activeIndex={lightboxIndex}
        onClose={closeImage}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </section>
  );
};
