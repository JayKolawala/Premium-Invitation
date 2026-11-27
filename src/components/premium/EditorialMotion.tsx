import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  delay = 0,
  yOffset = 28,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.78, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ImageCurtainRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Editorial magazine photo reveal using clip-path + gentle zoom settle.
 */
export const ImageCurtainReveal: React.FC<ImageCurtainRevealProps> = ({
  children,
  delay = 0.08,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, clipPath: 'inset(10% 0% 10% 0% round 12px)', scale: 1.04 }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 12px)', scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.95, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ParallaxFrameProps {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}

export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  children,
  offset = 36,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.div style={prefersReduced ? undefined : { y }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
};
