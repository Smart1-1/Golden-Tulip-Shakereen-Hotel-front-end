import React from 'react';
import { useSite } from '../../context/SiteContext';

export const HighlightsGrid = ({ items = [] }) => {
  const { t } = useSite();
  if (!items.length) return null;

  return (
    <section className="container">
      <div className="highlights-grid" data-stagger>
        {items.map((item) => (
          <article key={item.id} className="glass-card highlight">
            <h3>{t(item.title)}</h3>
            <p>{t(item.text)}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
