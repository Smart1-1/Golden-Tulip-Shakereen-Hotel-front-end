import React from 'react';
import { useSite } from '../../context/SiteContext';

export const BlogGrid = ({ posts = [] }) => {
  const { t } = useSite();
  if (!posts.length) return null;

  return (
    <section className="container">
      <div className="blog-grid" data-stagger>
        {posts.map((post) => (
          <article className="glass-card blog-card" key={post.id}>
            <span className="blog-card__meta">
              {post.date} • {post.category}
            </span>
            <h3>{t(post.title)}</h3>
            <p>{t(post.excerpt)}</p>
            <button className="text-link" type="button">
              {t({ en: 'Read article', ar: 'اقرأ المقال' })}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};
