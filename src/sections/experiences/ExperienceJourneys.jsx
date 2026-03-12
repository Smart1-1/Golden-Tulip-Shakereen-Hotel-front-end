import React from 'react';
import { useSite } from '../../context/SiteContext';

const journeys = [
  {
    id: 'xp-journey-1',
    title: { en: 'Urban Ember Route', ar: 'مسار الجمر الحضري' },
    duration: { en: '6 Hours', ar: '6 ساعات' },
    summary: {
      en: 'Private transfer to design district, curated gallery stop, and sunset rooftop lounge access.',
      ar: 'نقل خاص إلى حي التصميم، محطة معرض منتقاة، ووصول لصالة سطحية عند الغروب.'
    }
  },
  {
    id: 'xp-journey-2',
    title: { en: 'Wellness Reset Sequence', ar: 'مسار إعادة التوازن' },
    duration: { en: 'Full Day', ar: 'يوم كامل' },
    summary: {
      en: 'Breathwork session, thermal recovery, nutrition consultation, and guided low-light meditation.',
      ar: 'جلسة تنفس، تعافٍ حراري، استشارة تغذية، وتأمل موجه بإضاءة منخفضة.'
    }
  },
  {
    id: 'xp-journey-3',
    title: { en: 'Executive Precision Day', ar: 'يوم تنفيذي دقيق' },
    duration: { en: '8 Hours', ar: '8 ساعات' },
    summary: {
      en: 'Meeting pods, chauffeured mobility, concierge scheduling, and late-night chef table booking.',
      ar: 'مساحات اجتماعات، تنقل بسائق خاص، جدولة كونسيرج، وحجز طاولة شيف ليلية.'
    }
  }
];

const milestones = [
  {
    id: 'm1',
    title: { en: 'Pre-Arrival Planning', ar: 'تخطيط قبل الوصول' },
    text: {
      en: 'Concierge confirms preferences, mobility options, and private priorities 24 hours before arrival.',
      ar: 'الكونسيرج يؤكد التفضيلات وخيارات التنقل والأولويات الخاصة قبل الوصول بـ24 ساعة.'
    }
  },
  {
    id: 'm2',
    title: { en: 'Live Execution Window', ar: 'نافذة التنفيذ المباشر' },
    text: {
      en: 'Real-time coordination between transport, hosts, and venue teams to keep the day frictionless.',
      ar: 'تنسيق لحظي بين النقل والمضيفين وفرق المواقع للحفاظ على يوم خالٍ من أي احتكاك.'
    }
  },
  {
    id: 'm3',
    title: { en: 'Post-Experience Follow-up', ar: 'متابعة بعد التجربة' },
    text: {
      en: 'Guests receive a recap, optional media package, and a personalized recommendation for next stay.',
      ar: 'يتلقى الضيف ملخصًا للتجربة وحزمة وسائط اختيارية وتوصية شخصية للإقامة القادمة.'
    }
  }
];

export const ExperienceJourneys = () => {
  const { t } = useSite();

  return (
    <section className="container">
      <div className="highlights-grid" data-stagger>
        {journeys.map((journey) => (
          <article key={journey.id} className="glass-card highlight">
            <h3>{t(journey.title)}</h3>
            <p>{t(journey.summary)}</p>
            <p style={{ marginTop: '10px', opacity: 0.8 }}>
              <strong>{t({ en: 'Duration:', ar: 'المدة:' })}</strong> {t(journey.duration)}
            </p>
          </article>
        ))}
      </div>

      <article className="glass-card" data-reveal style={{ marginTop: '18px', padding: '22px' }}>
        <h3 className="section-subtitle">{t({ en: 'Experience Delivery Timeline', ar: 'الخط الزمني لتنفيذ التجربة' })}</h3>
        <div className="story-blocks__grid" data-stagger>
          {milestones.map((milestone) => (
            <div key={milestone.id} className="story-block glass-card">
              <h3>{t(milestone.title)}</h3>
              <p>{t(milestone.text)}</p>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
};
