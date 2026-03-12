import React from 'react';
import { BasicPageTemplate } from '../components/common/BasicPageTemplate';
import { ImageStrip } from '../components/common/ImageStrip';
import { PriceTable } from '../components/common/PriceTable';
import { Testimonials } from '../components/common/Testimonials';
import { useSite } from '../context/SiteContext';

export const RoomsPage = () => {
  const { siteData } = useSite();
  const page = siteData?.pages?.rooms;
  const roomImages = (siteData?.gallery ?? []).filter((img) => img.category === 'rooms').slice(0, 12);

  return (
    <BasicPageTemplate page={page}>
      <PriceTable title={{ en: 'Rooms Pricing Matrix', ar: 'جدول أسعار الغرف' }} rows={siteData?.priceTables?.rooms} />
      <ImageStrip images={roomImages} title={{ en: 'Rooms Visual Selection', ar: 'مجموعة بصرية للغرف' }} />
      <Testimonials title={{ en: 'Room Experience Reviews', ar: 'تقييمات تجربة الغرف' }} items={siteData?.testimonials ?? []} />
    </BasicPageTemplate>
  );
};

