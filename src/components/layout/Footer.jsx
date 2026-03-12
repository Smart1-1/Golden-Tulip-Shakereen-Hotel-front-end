import React from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';

export const Footer = () => {
  const { siteData, t } = useSite();
  const links = [...(siteData?.navLinks ?? [])]
    .filter((item) => item.visible && siteData?.pageVisibility?.[item.pageKey] !== false)
    .sort((a, b) => Number(a.order ?? 0) - Number(b.order ?? 0))
    .slice(0, 8);

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <h3>{t(siteData?.siteName)}</h3>
          <p>{t(siteData?.siteTagline)}</p>
          <p>{t(siteData?.contactInfo?.address)}</p>
        </div>
        <div>
          <h4>{t({ en: 'Quick Links', ar: 'روابط سريعة' })}</h4>
          <ul>
            {links.map((item) => (
              <li key={item.id}>
                <Link to={item.path}>{t(item.label)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>{t({ en: 'Contact', ar: 'التواصل' })}</h4>
          <ul>
            {siteData?.contactInfo?.emails?.map((email) => (
              <li key={email}>{email}</li>
            ))}
          </ul>
          <ul>
            {siteData?.contactInfo?.phones?.map((phone) => (
              <li key={phone}>{phone}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="site-footer__bottom">
        <p>
          {t({ en: '© 2026 Luxurious Inferno. All rights reserved.', ar: '© 2026 Luxurious Inferno. جميع الحقوق محفوظة.' })}
        </p>
      </div>
    </footer>
  );
};
