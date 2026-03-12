import React from 'react';
import { useSite } from '../../context/SiteContext';

export const StoryBlocks = ({ sections = [] }) => {
  const { t } = useSite();
  if (!sections.length) return null;

  return (
    <section className="story-blocks container">
      <div className="story-blocks__grid" data-stagger>
        {sections.map((item) => (
          <article className="glass-card story-block" key={item.id}>
            <h3>{t(item.title)}</h3>
            <p>{t(item.body)}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
