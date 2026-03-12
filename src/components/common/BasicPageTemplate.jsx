import React from 'react';
import { MotionPage } from './MotionPage';
import { PageHero } from './PageHero';
import { StoryBlocks } from './StoryBlocks';

export const BasicPageTemplate = ({ page, children }) => {
  if (!page) return null;
  return (
    <MotionPage>
      <PageHero hero={page.hero} />
      <StoryBlocks sections={page.sections} />
      {children}
    </MotionPage>
  );
};
