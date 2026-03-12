import React, { useMemo, useState } from 'react';
import { FAQ_CATEGORIES } from '../../data/defaults';
import { useSite } from '../../context/SiteContext';

export const FaqList = ({ items = [] }) => {
  const { t } = useSite();
  const [activeCategory, setActiveCategory] = useState('all');
  const [openId, setOpenId] = useState(items[0]?.id ?? null);

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  return (
    <section className="container faq-list">
      <div className="filter-row" data-reveal>
        <button
          type="button"
          className={`chip ${activeCategory === 'all' ? 'chip--active' : ''}`}
          onClick={() => setActiveCategory('all')}
        >
          {t({ en: 'All', ar: 'الكل' })}
        </button>
        {FAQ_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`chip ${activeCategory === category ? 'chip--active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {t({
              en: category.charAt(0).toUpperCase() + category.slice(1),
              ar:
                category === 'booking'
                  ? 'الحجز'
                  : category === 'rooms'
                    ? 'الغرف'
                    : category === 'dining'
                      ? 'المطاعم'
                      : category === 'amenities'
                        ? 'الخدمات'
                        : category === 'transport'
                          ? 'النقل'
                          : 'السياسات'
            })}
          </button>
        ))}
      </div>

      <div className="faq-accordion" data-stagger>
        {filtered.map((item) => {
          const opened = openId === item.id;
          return (
            <article className="glass-card faq-item" key={item.id}>
              <button
                type="button"
                className="faq-item__trigger"
                aria-expanded={opened}
                onClick={() => setOpenId(opened ? null : item.id)}
              >
                <span>{t(item.question)}</span>
                <span>{opened ? '−' : '+'}</span>
              </button>
              {opened && <p className="faq-item__answer">{t(item.answer)}</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
};
