import React from 'react';
import { BasicPageTemplate } from '../components/common/BasicPageTemplate';
import { FaqList } from '../components/common/FaqList';
import { useSite } from '../context/SiteContext';

export const FaqPage = () => {
  const { siteData } = useSite();
  const page = siteData?.pages?.faq;

  return (
    <BasicPageTemplate page={page}>
      <FaqList items={siteData?.faq ?? []} />
    </BasicPageTemplate>
  );
};
