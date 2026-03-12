import React from 'react';
import { useSite } from '../../context/SiteContext';

export const OffersGrid = ({ offers = [] }) => {
  const { t } = useSite();
  if (!offers.length) return null;

  return (
    <section className="container">
      <div className="offers-grid" data-stagger>
        {offers.map((offer) => (
          <article className="glass-card offer-card" key={offer.id}>
            <span className="offer-card__tag">{t(offer.tag)}</span>
            <h3>{t(offer.title)}</h3>
            <p>{t(offer.description)}</p>
            <div className="offer-card__footer">
              <strong>{offer.price}</strong>
              <button className="btn btn--ghost" type="button">
                {t(offer.cta)}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
