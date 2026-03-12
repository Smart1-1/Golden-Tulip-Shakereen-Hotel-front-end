import React from 'react';
import { useSite } from '../../context/SiteContext';

export const StatsStrip = ({ stats = [] }) => {
  const { t } = useSite();
  if (!stats.length) return null;

  return (
    <section className="container">
      <div className="stats-strip" data-stagger>
        {stats.map((item) => (
          <article key={item.id} className="glass-card stat-item">
            <strong>{item.value}</strong>
            <span>{t(item.label)}</span>
          </article>
        ))}
      </div>
    </section>
  );
};
