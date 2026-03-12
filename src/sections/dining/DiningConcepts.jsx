import React from 'react';
import { useSite } from '../../context/SiteContext';

const concepts = [
  {
    id: 'd-1',
    title: { en: 'Fireline Grill Atelier', ar: 'فايرلاين جريل أتيليه' },
    hours: { en: '12:00 PM - 1:00 AM', ar: '12:00 ظهرًا - 1:00 صباحًا' },
    text: {
      en: 'Open-flame kitchen focused on dry-aged meats, smoke-balanced seafood, and seasonal ember vegetables.',
      ar: 'مطبخ لهب مفتوح يركز على اللحوم المعتقة والمأكولات البحرية متوازنة الدخان وخضروات الجمر الموسمية.'
    }
  },
  {
    id: 'd-2',
    title: { en: 'Copper Lounge', ar: 'كوبر لاونج' },
    hours: { en: '4:00 PM - 2:00 AM', ar: '4:00 مساءً - 2:00 صباحًا' },
    text: {
      en: 'Skyline lounge serving artisan tapas, zero-proof signatures, and evening jazz performance sets.',
      ar: 'لاونج بإطلالة مرتفعة يقدم تاباس حرفية ومشروبات مميزة بدون كحول وعروض جاز مسائية.'
    }
  },
  {
    id: 'd-3',
    title: { en: 'Chef Glass Table', ar: 'طاولة الشيف الزجاجية' },
    hours: { en: '7:30 PM - 11:00 PM', ar: '7:30 مساءً - 11:00 مساءً' },
    text: {
      en: 'Limited-seat tasting ritual with 7-course narrative menus and direct chef interaction.',
      ar: 'تجربة تذوق محدودة المقاعد بقائمة قصصية من 7 أطباق مع تفاعل مباشر مع الشيف.'
    }
  }
];

const signatures = [
  {
    id: 's-1',
    name: { en: 'Coal-Roasted Ribeye', ar: 'ريب آي مشوي على الفحم' },
    note: { en: 'Slow-charred, smoked butter, black garlic glaze.', ar: 'تحمير بطيء، زبدة مدخنة، صوص ثوم أسود.' }
  },
  {
    id: 's-2',
    name: { en: 'Cedar Fire Salmon', ar: 'سلمون لهب الأرز' },
    note: { en: 'Cedar plank technique with citrus ember reduction.', ar: 'تقنية لوح الأرز مع صوص حمضيات مختزل على الجمر.' }
  },
  {
    id: 's-3',
    name: { en: 'Copper Date Millefeuille', ar: 'ميل فوي بالتمر النحاسي' },
    note: { en: 'Layered pastry, date caramel, saffron cream.', ar: 'طبقات عجين هشة مع كراميل التمر وكريمة الزعفران.' }
  }
];

export const DiningConcepts = () => {
  const { t } = useSite();

  return (
    <section className="container">
      <div className="story-blocks__grid" data-stagger>
        {concepts.map((concept) => (
          <article className="glass-card story-block" key={concept.id}>
            <h3>{t(concept.title)}</h3>
            <p>{t(concept.text)}</p>
            <p style={{ marginTop: '10px', opacity: 0.8 }}>
              <strong>{t({ en: 'Opening Hours:', ar: 'ساعات التشغيل:' })}</strong> {t(concept.hours)}
            </p>
          </article>
        ))}
      </div>

      <article className="glass-card" data-reveal style={{ marginTop: '18px', padding: '22px' }}>
        <h3 className="section-subtitle">{t({ en: 'Signature Selections', ar: 'اختيارات مميزة' })}</h3>
        <div className="offers-grid" data-stagger>
          {signatures.map((item) => (
            <div key={item.id} className="offer-card glass-card">
              <h3>{t(item.name)}</h3>
              <p>{t(item.note)}</p>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
};
