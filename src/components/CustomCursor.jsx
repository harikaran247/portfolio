import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth out the movement
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', moveCursor);
    document.body.addEventListener('mouseenter', handleMouseEnter);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    // Initial check
    setIsVisible(true);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [cursorX, cursorY]);

  const springConfig2 = { damping: 40, stiffness: 100 };
  const smoothX2 = useSpring(cursorX, springConfig2);
  const smoothY2 = useSpring(cursorY, springConfig2);

  if (typeof window === 'undefined') return null;

  // Hide cursor on touch devices
  if (window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      {/* Small dot */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[100] mix-blend-screen flex items-center justify-center"
        style={{
          x: smoothX,
          y: smoothY,
          opacity: isVisible ? 1 : 0,
        }}
      >
        <div className="w-2 h-2 bg-accent-primary rounded-full shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
      </motion.div>
      
      {/* Large glow */}
      <motion.div
        className="fixed top-0 left-0 w-96 h-96 pointer-events-none z-[0] mix-blend-screen rounded-full opacity-20 bg-gradient-radial from-secondary-500/30 to-transparent blur-3xl"
        style={{
          x: smoothX2,
          y: smoothY2,
          translateX: "-45%",
          translateY: "-45%",
          opacity: isVisible ? 0.3 : 0,
        }}
      />
    </>
  );
};

export default CustomCursor;
