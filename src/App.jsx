import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AdminPage } from './admin/AdminPage';
import { PageHiddenState, NotFoundState } from './components/common/PageState';
import { SiteLayout } from './components/layout/SiteLayout';
import { useSite } from './context/SiteContext';
import { useSeo } from './hooks/useSeo';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import { DiningPage } from './pages/DiningPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { FaqPage } from './pages/FaqPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { OffersPage } from './pages/OffersPage';
import { RoomsPage } from './pages/RoomsPage';
import { SuitesPage } from './pages/SuitesPage';

const PATH_TO_PAGE = {
  '/': 'home',
  '/rooms': 'rooms',
  '/suites': 'suites',
  '/gallery': 'gallery',
  '/offers': 'offers',
  '/dining': 'dining',
  '/experiences': 'experiences',
  '/about': 'about',
  '/blog': 'blog',
  '/contact': 'contact',
  '/booking': 'booking',
  '/faq': 'faq',
  '/admin': 'admin'
};

const VisiblePage = ({ pageKey, children }) => {
  const { siteData } = useSite();
  const visible = pageKey === 'admin' ? true : siteData?.pageVisibility?.[pageKey] !== false;
  return visible ? children : <PageHiddenState />;
};

export default function App() {
  const location = useLocation();
  const { siteData, language, t } = useSite();
  const pageKey = PATH_TO_PAGE[location.pathname] ?? 'home';

  useSeo({
    seoConfig: siteData?.seo?.[pageKey],
    language,
    fallbackTitle: t(siteData?.siteName)
  });

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/admin" element={<VisiblePage pageKey="admin"><AdminPage /></VisiblePage>} />
        <Route element={<SiteLayout />}>
          <Route path="/" element={<VisiblePage pageKey="home"><HomePage /></VisiblePage>} />
          <Route path="/rooms" element={<VisiblePage pageKey="rooms"><RoomsPage /></VisiblePage>} />
          <Route path="/suites" element={<VisiblePage pageKey="suites"><SuitesPage /></VisiblePage>} />
          <Route path="/gallery" element={<VisiblePage pageKey="gallery"><GalleryPage /></VisiblePage>} />
          <Route path="/offers" element={<VisiblePage pageKey="offers"><OffersPage /></VisiblePage>} />
          <Route path="/dining" element={<VisiblePage pageKey="dining"><DiningPage /></VisiblePage>} />
          <Route path="/experiences" element={<VisiblePage pageKey="experiences"><ExperiencesPage /></VisiblePage>} />
          <Route path="/about" element={<VisiblePage pageKey="about"><AboutPage /></VisiblePage>} />
          <Route path="/blog" element={<VisiblePage pageKey="blog"><BlogPage /></VisiblePage>} />
          <Route path="/contact" element={<VisiblePage pageKey="contact"><ContactPage /></VisiblePage>} />
          <Route path="/booking" element={<VisiblePage pageKey="booking"><BookingPage /></VisiblePage>} />
          <Route path="/faq" element={<VisiblePage pageKey="faq"><FaqPage /></VisiblePage>} />
          <Route path="*" element={<NotFoundState />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
