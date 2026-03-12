import React from 'react';
import { BasicPageTemplate } from '../components/common/BasicPageTemplate';
import { GalleryGrid } from '../components/common/GalleryGrid';
import { useSite } from '../context/SiteContext';

export const GalleryPage = () => {
  const { siteData } = useSite();
  const page = siteData?.pages?.gallery;

  return (
    <BasicPageTemplate page={page}>
      <GalleryGrid images={siteData?.gallery ?? []} />
    </BasicPageTemplate>
  );
};
