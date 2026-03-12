import React from 'react';
import { BasicPageTemplate } from '../components/common/BasicPageTemplate';
import { ImageStrip } from '../components/common/ImageStrip';
import { PriceTable } from '../components/common/PriceTable';
import { Testimonials } from '../components/common/Testimonials';
import { useSite } from '../context/SiteContext';

export const SuitesPage = () => {
  const { siteData } = useSite();
  const page = siteData?.pages?.suites;
  const suiteImages = (siteData?.gallery ?? []).filter((img) => img.category === 'suites').slice(0, 12);

  return (
    <BasicPageTemplate page={page}>
      <PriceTable title={{ en: 'Suites Pricing Matrix', ar: 'جدول أسعار الأجنحة' }} rows={siteData?.priceTables?.suites} />
      <ImageStrip images={suiteImages} title={{ en: 'Suites Visual Selection', ar: 'مجموعة بصرية للأجنحة' }} />
      <Testimonials title={{ en: 'Suite Guest Stories', ar: 'قصص ضيوف الأجنحة' }} items={siteData?.testimonials ?? []} />
    </BasicPageTemplate>
  );
};

