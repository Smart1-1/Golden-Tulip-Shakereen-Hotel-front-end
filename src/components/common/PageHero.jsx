import React from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';

export const PageHero = ({ hero, align = 'start' }) => {
  const { t } = useSite();
  const style = hero?.image ? { '--hero-image': `url(${hero.image})` } : undefined;

  return (
    <section className={`page-hero page-hero--${align}`} style={style}>
      <div className="page-hero__backdrop" data-parallax />
      <div className="page-hero__grid container">
        <div className="page-hero__content">
          <p className="hero-kicker" data-hero-mask>
            {t(hero?.kicker)}
          </p>
          <h1 data-hero-mask>{t(hero?.title)}</h1>
          <h2 data-hero-mask>{t(hero?.subtitle)}</h2>
          <p className="hero-description" data-hero-mask>
            {t(hero?.description)}
          </p>
          {(hero?.primaryCta || hero?.secondaryCta) && (
            <div className="hero-actions" data-hero-mask>
              {hero?.primaryCta && (
                <Link className="btn btn--primary" to="/booking">
                  {t(hero.primaryCta)}
                </Link>
              )}
              {hero?.secondaryCta && (
                <Link className="btn btn--ghost" to="/suites">
                  {t(hero.secondaryCta)}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
