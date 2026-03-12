import React from 'react';
import { BasicPageTemplate } from '../components/common/BasicPageTemplate';
import { OffersGrid } from '../components/common/OffersGrid';
import { PriceTable } from '../components/common/PriceTable';
import { useSite } from '../context/SiteContext';

export const OffersPage = () => {
  const { siteData } = useSite();
  const page = siteData?.pages?.offers;

  return (
    <BasicPageTemplate page={page}>
      <OffersGrid offers={siteData?.offers ?? []} />
      <PriceTable title={{ en: 'Experience Add-ons Pricing', ar: 'أسعار إضافات التجارب' }} rows={siteData?.priceTables?.experiences} />
    </BasicPageTemplate>
  );
};
