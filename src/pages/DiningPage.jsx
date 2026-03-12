import React from 'react';
import { BasicPageTemplate } from '../components/common/BasicPageTemplate';
import { ImageStrip } from '../components/common/ImageStrip';
import { OffersGrid } from '../components/common/OffersGrid';
import { PriceTable } from '../components/common/PriceTable';
import { Testimonials } from '../components/common/Testimonials';
import { useSite } from '../context/SiteContext';
import { DEFAULT_SITE_DATA } from '../data/defaults';
import { DiningConcepts } from '../sections/dining/DiningConcepts';

export const DiningPage = () => {
  const { siteData } = useSite();
  const hasDiningPage = siteData?.pages?.dining && typeof siteData.pages.dining === 'object';
  const page = hasDiningPage ? siteData.pages.dining : DEFAULT_SITE_DATA.pages.dining;
  const gallery = Array.isArray(siteData?.gallery) && siteData.gallery.length
    ? siteData.gallery
    : DEFAULT_SITE_DATA.gallery;
  const diningImages = gallery
    .filter((img) => img && typeof img === 'object' && img.category === 'dining')
    .slice(0, 12);
  const offersSource = Array.isArray(siteData?.offers) && siteData.offers.length
    ? siteData.offers
    : DEFAULT_SITE_DATA.offers;
  const diningOffers = offersSource.slice(0, 3);
  const diningPrices = Array.isArray(siteData?.priceTables?.dining) && siteData.priceTables.dining.length
    ? siteData.priceTables.dining
    : DEFAULT_SITE_DATA.priceTables.dining;
  const testimonials = Array.isArray(siteData?.testimonials) && siteData.testimonials.length
    ? siteData.testimonials
    : DEFAULT_SITE_DATA.testimonials;

  return (
    <BasicPageTemplate page={page}>
      <DiningConcepts />
      <PriceTable title={{ en: 'Dining Concepts & Rates', ar: 'مفاهيم المطاعم والأسعار' }} rows={diningPrices} />
      <OffersGrid offers={diningOffers} />
      <ImageStrip images={diningImages} title={{ en: 'Dining Gallery', ar: 'معرض المطاعم' }} />
      <Testimonials title={{ en: 'Dining Testimonials', ar: 'آراء تجربة الطعام' }} items={testimonials} />
    </BasicPageTemplate>
  );
};

