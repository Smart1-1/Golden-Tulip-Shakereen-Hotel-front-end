import React from 'react';
import { BasicPageTemplate } from '../components/common/BasicPageTemplate';
import { Testimonials } from '../components/common/Testimonials';
import { useSite } from '../context/SiteContext';

export const AboutPage = () => {
  const { siteData } = useSite();
  const page = siteData?.pages?.about;

  return (
    <BasicPageTemplate page={page}>
      <Testimonials title={{ en: 'What Guests Say About Our Brand', ar: 'ماذا يقول الضيوف عن علامتنا' }} items={siteData?.testimonials ?? []} />
    </BasicPageTemplate>
  );
};
