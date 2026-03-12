import React from 'react';
import { useSite } from '../../context/SiteContext';

export const PriceTable = ({ title, rows = [] }) => {
  const { t } = useSite();
  if (!rows.length) return null;

  return (
    <section className="container price-section">
      {title && <h3 className="price-section__title" data-reveal>{t(title)}</h3>}
      <div className="price-table-wrap glass-card" data-reveal>
        <table className="price-table">
          <thead>
            <tr>
              <th>{t({ en: 'Type', ar: 'النوع' })}</th>
              <th>{t({ en: 'Area', ar: 'المساحة' })}</th>
              <th>{t({ en: 'Occupancy', ar: 'الإشغال' })}</th>
              <th>{t({ en: 'Price', ar: 'السعر' })}</th>
              <th>{t({ en: 'Features', ar: 'المزايا' })}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{t(row.name)}</td>
                <td>{t(row.area)}</td>
                <td>{t(row.occupancy)}</td>
                <td>{row.price}</td>
                <td>{t(row.features)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
