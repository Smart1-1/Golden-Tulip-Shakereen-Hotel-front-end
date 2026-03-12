import React from 'react';
import { useSite } from '../../context/SiteContext';

export const SectionTitle = ({ eyebrow, title, description, centered = false }) => {
  const { t } = useSite();
  return (
    <header className={`section-title ${centered ? 'section-title--centered' : ''}`} data-reveal>
      {eyebrow && <p className="section-title__eyebrow">{t(eyebrow)}</p>}
      {title && <h2>{t(title)}</h2>}
      {description && <p className="section-title__description">{t(description)}</p>}
    </header>
  );
};
