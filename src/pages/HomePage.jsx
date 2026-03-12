import React from 'react';
import { BasicPageTemplate } from '../components/common/BasicPageTemplate';
import { HighlightsGrid } from '../components/common/HighlightsGrid';
import { ImageStrip } from '../components/common/ImageStrip';
import { OffersGrid } from '../components/common/OffersGrid';
import { StatsStrip } from '../components/common/StatsStrip';
import { Testimonials } from '../components/common/Testimonials';
import { useSite } from '../context/SiteContext';
import { GuestReviewSection } from '../sections/home/GuestReviewSection';
import { HomeNarrative } from '../sections/home/HomeNarrative';

export const HomePage = () => {
  const { siteData } = useSite();
  const page = siteData?.pages?.home;
  const images = (siteData?.gallery ?? []).slice(0, 10);
  const offers = (siteData?.offers ?? []).slice(0, 3);
  const testimonials = siteData?.testimonials ?? [];

  return (
    <BasicPageTemplate page={page}>
      <StatsStrip stats={page?.stats} />
      <HighlightsGrid items={page?.highlights} />
      <OffersGrid offers={offers} />
      <HomeNarrative />
      <ImageStrip images={images} title={{ en: 'Atmosphere Preview', ar: 'معاينة الأجواء' }} />
      <Testimonials
        title={{ en: 'Guest Voices', ar: 'آراء الضيوف' }}
        items={testimonials}
      />
      <GuestReviewSection />
    </BasicPageTemplate>
  );
};

