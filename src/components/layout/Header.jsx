import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSite } from '../../context/SiteContext';

const sortByOrder = (a, b) => Number(a.order ?? 0) - Number(b.order ?? 0);
const isThemeSelected = (activeId, optionId) => (optionId ? activeId === optionId : !activeId);

const ThemeSwatches = ({ colors }) => (
  <span className="theme-switcher__swatches" aria-hidden="true">
    <i style={{ backgroundColor: colors?.ember ?? '#ff5a1f' }} />
    <i style={{ backgroundColor: colors?.crimson ?? '#8f0e1f' }} />
    <i style={{ backgroundColor: colors?.copper ?? '#c98a41' }} />
  </span>
);

export const Header = () => {
  const { siteData, t, language, setLanguage, themePresets, themePresetId, setThemePreset } = useSite();
  const [menuOpen, setMenuOpen] = useState(false);
  const [themePanelOpen, setThemePanelOpen] = useState(false);
  const themePanelRef = useRef(null);

  const navLinks = [...(siteData?.navLinks ?? [])]
    .filter((item) => item.visible && siteData?.pageVisibility?.[item.pageKey] !== false)
    .sort(sortByOrder);

  const primaryCta = (siteData?.ctaButtons ?? []).find((entry) => entry.visible && entry.style === 'primary');

  useEffect(() => {
    const onPointerDown = (event) => {
      if (!themePanelRef.current) return;
      if (!themePanelRef.current.contains(event.target)) {
        setThemePanelOpen(false);
      }
    };

    const onEscape = (event) => {
      if (event.key === 'Escape') {
        setThemePanelOpen(false);
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onEscape);

    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onEscape);
    };
  }, []);

  const applyPreset = (presetId) => {
    setThemePreset?.(presetId);
  };

  return (
    <header className="site-header">
      <div className="container site-header__row">
        <Link className="site-logo" to="/" onClick={() => setMenuOpen(false)}>
          <span className="site-logo__mark">GT</span>
          <span>
            <strong>{t(siteData?.siteName)}</strong>
            <small>{t(siteData?.siteTagline)}</small>
          </span>
        </Link>

        <button
          className="site-header__menu-btn"
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
        >
          {menuOpen ? '\u00d7' : '\u2630'}
        </button>

        <nav className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`} aria-label="Main">
          {navLinks.map((item) => (
            <NavLink key={item.id} to={item.path} onClick={() => setMenuOpen(false)}>
              {t(item.label)}
            </NavLink>
          ))}
          <Link className="site-nav__admin" to="/admin" onClick={() => setMenuOpen(false)}>
            {t({ en: 'Admin', ar: 'لوحة التحكم' })}
          </Link>
        </nav>

        <div className="site-header__actions">
          <div className="theme-switcher" ref={themePanelRef}>
            <button
              className={`theme-switcher__toggle ${themePanelOpen ? 'theme-switcher__toggle--open' : ''}`}
              type="button"
              onClick={() => setThemePanelOpen((prev) => !prev)}
              aria-haspopup="dialog"
              aria-expanded={themePanelOpen}
              aria-label={t({ en: 'Open theme presets', ar: 'فتح إعدادات الثيم' })}
            >
              {'\u2699'}
            </button>

            {themePanelOpen && (
              <div className="theme-switcher__panel glass-card" role="dialog" aria-label={t({ en: 'Theme presets', ar: 'الثيمات' })}>
                <p className="theme-switcher__title">{t({ en: 'Quick Theme', ar: 'تغيير سريع للثيم' })}</p>

                <button
                  className={`theme-switcher__option ${isThemeSelected(themePresetId, '') ? 'theme-switcher__option--active' : ''}`}
                  type="button"
                  onClick={() => applyPreset('')}
                >
                  <span>
                    <strong>{t({ en: 'Default Theme', ar: 'الثيم الافتراضي' })}</strong>
                    <small>{t({ en: 'Use admin-selected colors', ar: 'استخدام ألوان لوحة التحكم' })}</small>
                  </span>
                  <ThemeSwatches colors={siteData?.settings?.theme} />
                </button>

                {(themePresets ?? []).map((preset) => (
                  <button
                    key={preset.id}
                    className={`theme-switcher__option ${isThemeSelected(themePresetId, preset.id) ? 'theme-switcher__option--active' : ''}`}
                    type="button"
                    onClick={() => applyPreset(preset.id)}
                  >
                    <span>
                      <strong>{t(preset.name)}</strong>
                      <small>{t(preset.description)}</small>
                    </span>
                    <ThemeSwatches colors={preset.colors} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            className="lang-switch"
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            aria-label="Language Toggle"
          >
            {language === 'en' ? 'AR' : 'EN'}
          </button>
          {primaryCta && (
            <Link className="btn btn--primary btn--compact" to={primaryCta.path}>
              {t(primaryCta.text)}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
