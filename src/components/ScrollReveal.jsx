import React from 'react';
import { motion as Motion } from 'framer-motion';
import './ScrollReveal.css';

const ScrollReveal = ({
  children,
  delay = 0,
  duration = 0.65,
  distanceX = -64,
  distance,
  distanceY = 24,
  className = ''
}) => {
  const yOffset = typeof distance === 'number' ? distance : distanceY;
  const durationSec = duration > 10 ? duration / 1000 : duration;

  return (
    <div className={`sr-observer ${className}`}>
      <Motion.div
        className="sr-motion-inner"
        initial={{
          opacity: 0,
          x: distanceX,
          y: yOffset,
          scale: 0.985
        }}
        whileInView={{
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1
        }}
        viewport={{
          once: false,
          amount: 0.04
        }}
        transition={{
          duration: durationSec,
          delay: delay / 1000,
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        {children}
      </Motion.div>
    </div>
  );
};

export default ScrollReveal;
