import { useEffect } from 'react';

const upsertMeta = (name, content) => {
  if (!content) return;
  let meta = document.querySelector(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', name);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
};

export const useSeo = ({ seoConfig, language, fallbackTitle }) => {
  useEffect(() => {
    const title = seoConfig?.title?.[language] ?? seoConfig?.title?.en ?? fallbackTitle;
    const description =
      seoConfig?.description?.[language] ?? seoConfig?.description?.en ?? fallbackTitle;
    const keywords = seoConfig?.keywords ?? 'luxury hospitality';

    document.title = title;
    upsertMeta('description', description);
    upsertMeta('keywords', keywords);
  }, [seoConfig, language, fallbackTitle]);
};
