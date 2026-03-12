import React from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';

export const PageHiddenState = () => {
  const { t } = useSite();
  return (
    <section className="container state-block">
      <div className="glass-card">
        <h2>{t({ en: 'Page Hidden by Admin', ar: 'هذه الصفحة مخفية من لوحة التحكم' })}</h2>
        <p>
          {t({
            en: 'This route is currently disabled in page visibility settings.',
            ar: 'هذا المسار معطّل حاليًا من إعدادات إظهار الصفحات.'
          })}
        </p>
        <Link className="btn btn--primary" to="/">
          {t({ en: 'Back Home', ar: 'العودة للرئيسية' })}
        </Link>
      </div>
    </section>
  );
};

export const NotFoundState = () => {
  const { t } = useSite();
  return (
    <section className="container state-block">
      <div className="glass-card">
        <h2>{t({ en: '404 - Page Not Found', ar: '404 - الصفحة غير موجودة' })}</h2>
        <p>
          {t({
            en: 'The route does not exist or was removed.',
            ar: 'المسار غير موجود أو تمت إزالته.'
          })}
        </p>
        <Link className="btn btn--primary" to="/">
          {t({ en: 'Return Home', ar: 'العودة للرئيسية' })}
        </Link>
      </div>
    </section>
  );
};
