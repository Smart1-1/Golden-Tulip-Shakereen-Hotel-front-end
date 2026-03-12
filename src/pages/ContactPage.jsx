import React from 'react';
import { BasicPageTemplate } from '../components/common/BasicPageTemplate';
import { ContactPanel } from '../components/common/ContactPanel';
import { FaqList } from '../components/common/FaqList';
import { useSite } from '../context/SiteContext';

export const ContactPage = () => {
  const { siteData } = useSite();
  const page = siteData?.pages?.contact;
  const contactFaq = (siteData?.faq ?? []).filter(
    (item) => item.category === 'transport' || item.category === 'booking'
  );

  return (
    <BasicPageTemplate page={page}>
      <ContactPanel info={siteData?.contactInfo} />
      <FaqList items={contactFaq} />
    </BasicPageTemplate>
  );
};
