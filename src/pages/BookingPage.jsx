import React from 'react';
import { BasicPageTemplate } from '../components/common/BasicPageTemplate';
import { BookingForm } from '../components/common/BookingForm';
import { PriceTable } from '../components/common/PriceTable';
import { useSite } from '../context/SiteContext';

export const BookingPage = () => {
  const { siteData } = useSite();
  const page = siteData?.pages?.booking;
  const allRoomRows = [...(siteData?.priceTables?.rooms ?? []), ...(siteData?.priceTables?.suites ?? [])];

  return (
    <BasicPageTemplate page={page}>
      <BookingForm bookingSettings={siteData?.bookingSettings} roomPrices={allRoomRows} />
      <PriceTable title={{ en: 'Accommodation Rates', ar: 'أسعار الإقامة' }} rows={allRoomRows} />
    </BasicPageTemplate>
  );
};
