import React from 'react';
import { BasicPageTemplate } from '../components/common/BasicPageTemplate';
import { ImageStrip } from '../components/common/ImageStrip';
import { PriceTable } from '../components/common/PriceTable';
import { Testimonials } from '../components/common/Testimonials';
import { useSite } from '../context/SiteContext';
import { DEFAULT_SITE_DATA } from '../data/defaults';
import { ExperienceJourneys } from '../sections/experiences/ExperienceJourneys';

export const ExperiencesPage = () => {
  const { siteData } = useSite();
  const hasExperiencesPage = siteData?.pages?.experiences && typeof siteData.pages.experiences === 'object';
  const page = hasExperiencesPage ? siteData.pages.experiences : DEFAULT_SITE_DATA.pages.experiences;
  const gallery = Array.isArray(siteData?.gallery) && siteData.gallery.length
    ? siteData.gallery
    : DEFAULT_SITE_DATA.gallery;
  const safeGallery = gallery.filter((img) => img && typeof img === 'object');
  const exteriorImages = safeGallery.filter((img) => img.category === 'exterior').slice(0, 6);
  const amenitiesImages = safeGallery.filter((img) => img.category === 'amenities').slice(0, 6);
  const experienceImages = [...exteriorImages, ...amenitiesImages];
  const experiencePrices = Array.isArray(siteData?.priceTables?.experiences) && siteData.priceTables.experiences.length
    ? siteData.priceTables.experiences
    : DEFAULT_SITE_DATA.priceTables.experiences;
  const testimonials = Array.isArray(siteData?.testimonials) && siteData.testimonials.length
    ? siteData.testimonials
    : DEFAULT_SITE_DATA.testimonials;

  return (
    <BasicPageTemplate page={page}>
      <ExperienceJourneys />
      <PriceTable title={{ en: 'Curated Experiences', ar: 'التجارب المنتقاة' }} rows={experiencePrices} />
      <ImageStrip images={experienceImages} title={{ en: 'Experience Moments', ar: 'لحظات من التجارب' }} />
      <Testimonials title={{ en: 'Experience Testimonials', ar: 'تقييمات التجارب' }} items={testimonials} />
    </BasicPageTemplate>
  );
};

