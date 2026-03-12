import React from 'react';
import { useSite } from '../../context/SiteContext';

export const HomeNarrative = () => {
  const { t } = useSite();
  const paragraphs = [
    {
      en: 'Luxurious Inferno was conceived as a hospitality sequence rather than a static building. Movement through the property is choreographed through light transitions, reflective materials, and intentionally paced acoustics.',
      ar: 'تم تصميم Luxurious Inferno كتسلسل ضيافة وليس مبنى ثابتًا. الحركة داخل المكان مصاغة عبر انتقالات ضوئية ومواد عاكسة وإيقاع صوتي مدروس.'
    },
    {
      en: 'Guests move between calm thermal notes and vibrant social zones without abrupt contrast. This controlled rhythm creates comfort for families, efficiency for executives, and dramatic atmosphere for special occasions.',
      ar: 'ينتقل الضيوف بين درجات هادئة ومناطق اجتماعية نابضة دون تباين حاد. هذا الإيقاع المنضبط يخلق راحة للعائلات وكفاءة للتنفيذيين وأجواءً درامية للمناسبات الخاصة.'
    },
    {
      en: 'Our operating model combines real-time concierge support, adaptive room controls, and curated dining journeys to maintain consistency across every touchpoint.',
      ar: 'نموذج التشغيل لدينا يجمع بين دعم كونسيرج لحظي وتحكم متكيف بالغرف ومسارات طعام منتقاة للحفاظ على الثبات عبر جميع نقاط التفاعل.'
    }
  ];

  return (
    <section className="container">
      <article className="glass-card" data-reveal style={{ padding: '24px' }}>
        <h3 className="section-subtitle">{t({ en: 'A Longer Brand Narrative', ar: 'سرد موسع للعلامة' })}</h3>
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{t(paragraph)}</p>
        ))}
      </article>
    </section>
  );
};
