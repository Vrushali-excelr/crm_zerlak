import React, { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';

const AnimatedSection = ({ children, animation = 'fade-up', className = '' }) => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target;
            
            if (animation === 'fade-up') {
              animate(target.querySelectorAll('.animate-item'), {
                translateY: [40, 0],
                opacity: [0, 1],
                duration: 800,
                ease: 'outExpo',
                delay: stagger(100),
              });
            } else if (animation === 'scale') {
              animate(target.querySelectorAll('.animate-item'), {
                scale: [0.8, 1],
                opacity: [0, 1],
                duration: 800,
                ease: 'outElastic(1, .6)',
                delay: stagger(120),
              });
            } else if (animation === 'slide-left') {
              animate(target.querySelectorAll('.animate-item'), {
                translateX: [-60, 0],
                opacity: [0, 1],
                duration: 800,
                ease: 'outExpo',
                delay: stagger(100),
              });
            } else if (animation === 'slide-right') {
              animate(target.querySelectorAll('.animate-item'), {
                translateX: [60, 0],
                opacity: [0, 1],
                duration: 800,
                ease: 'outExpo',
                delay: stagger(100),
              });
            }
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [animation]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

export default AnimatedSection;