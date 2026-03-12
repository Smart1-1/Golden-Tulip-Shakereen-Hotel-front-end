import React from 'react';
import { BasicPageTemplate } from '../components/common/BasicPageTemplate';
import { BlogGrid } from '../components/common/BlogGrid';
import { useSite } from '../context/SiteContext';

export const BlogPage = () => {
  const { siteData } = useSite();
  const page = siteData?.pages?.blog;

  return (
    <BasicPageTemplate page={page}>
      <BlogGrid posts={siteData?.blog ?? []} />
    </BasicPageTemplate>
  );
};
