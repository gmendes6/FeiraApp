import React from 'react';
import { motion, useInView } from 'framer-motion';

export interface AnimatedContentProps {
  children: React.ReactNode;
  distance?: number;
  direction?: 'vertical' | 'horizontal';
  reverse?: boolean;
  duration?: number; // seconds
  ease?: string;
  initialOpacity?: number;
  animateOpacity?: boolean;
  scale?: number;
  threshold?: number; // legacy prop
  delay?: number; // seconds
  className?: string;
  onComplete?: () => void;
}

export const AnimatedContent: React.FC<AnimatedContentProps> = ({
  children,
  distance = 100,
  direction = 'vertical',
  reverse = false,
  duration = 0.8,
  ease = 'easeOut',
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  delay = 0,
  className = '',
  onComplete,
}) => {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' });
  const axis = direction === 'vertical' ? 'y' : 'x';
  const initialOffset = reverse ? -distance : distance;
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ [axis]: initialOffset, opacity: animateOpacity ? initialOpacity : 1, scale }}
      animate={inView ? { [axis]: 0, opacity: 1, scale: 1 } : undefined}
      transition={{ duration, ease, delay }}
      onAnimationComplete={onComplete}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedContent;
