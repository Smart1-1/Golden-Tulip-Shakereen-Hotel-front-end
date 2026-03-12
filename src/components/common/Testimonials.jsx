import React from 'react';
import { useSite } from '../../context/SiteContext';

export const Testimonials = ({ title, items = [] }) => {
  const { t } = useSite();
  if (!items.length) return null;

  return (
    <section className="container">
      {title && <h3 className="section-subtitle" data-reveal>{t(title)}</h3>}
      <div className="testimonials-grid" data-stagger>
        {items.map((item) => (
          <article className="glass-card testimonial-card" key={item.id}>
            <p className="testimonial-card__quote">"{t(item.quote)}"</p>
            <p className="testimonial-card__name">{t(item.name)}</p>
            <p className="testimonial-card__role">{t(item.role)}</p>
            <p className="testimonial-card__rating">{'\u2605'.repeat(item.rating)}</p>
          </article>
        ))}
      </div>
    </section>
  );
};


