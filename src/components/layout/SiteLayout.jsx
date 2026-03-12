import React, { useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { useSite } from '../../context/SiteContext';
import { useGsapPageEffects } from '../../hooks/useGsapPageEffects';

export const SiteLayout = () => {
  const { siteData } = useSite();
  const location = useLocation();
  const rootRef = useRef(null);
  const animation = siteData?.settings?.animation ?? {};

  useGsapPageEffects({
    scopeRef: rootRef,
    enabled: Boolean(animation.enabled),
    intensity: Number(animation.intensity ?? 0.86)
  });

  return (
    <div className="app-shell" ref={rootRef} key={location.pathname}>
      <div className="app-shell__glow app-shell__glow--one" />
      <div className="app-shell__glow app-shell__glow--two" />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
