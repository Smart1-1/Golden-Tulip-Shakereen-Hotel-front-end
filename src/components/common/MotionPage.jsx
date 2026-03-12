import React from 'react';
import { motion } from 'framer-motion';
import { useSite } from '../../context/SiteContext';

export const MotionPage = ({ children, className = '' }) => {
  const { siteData } = useSite();
  const MotionDiv = motion.div;
  const animation = siteData?.settings?.animation ?? {};
  const enabled = Boolean(animation.enabled && animation.pageTransitions);
  const intensity = Math.max(0.2, Number(animation.intensity ?? 0.8));

  const variants = {
    initial: {
      opacity: 0,
      y: 34 * intensity,
      clipPath: 'inset(0 0 100% 0 round 24px)'
    },
    animate: {
      opacity: 1,
      y: 0,
      clipPath: 'inset(0 0 0% 0 round 0px)',
      transition: {
        duration: 0.8 + intensity * 0.25,
        ease: [0.19, 1, 0.22, 1]
      }
    },
    exit: {
      opacity: 0,
      y: -22 * intensity,
      filter: 'blur(3px)',
      transition: {
        duration: 0.45 + intensity * 0.2,
        ease: [0.4, 0, 1, 1]
      }
    }
  };

  if (!enabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <MotionDiv className={className} variants={variants} initial="initial" animate="animate" exit="exit">
      {children}
    </MotionDiv>
  );
};
