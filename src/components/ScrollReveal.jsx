import React from 'react';
import { motion } from 'framer-motion';

const ScrollReveal = ({ 
  children, 
  variant = "fadeInUp", 
  delay = 0,
  className = ""
}) => {
  const variants = {
    fadeInUp: {
      initial: { opacity: 0, y: 40 },
      whileInView: { opacity: 1, y: 0 },
      transition: { duration: 0.6, delay, ease: "easeOut" },
    },
    fadeInLeft: {
      initial: { opacity: 0, x: -40 },
      whileInView: { opacity: 1, x: 0 },
      transition: { duration: 0.6, delay, ease: "easeOut" },
    },
    fadeInRight: {
      initial: { opacity: 0, x: 40 },
      whileInView: { opacity: 1, x: 0 },
      transition: { duration: 0.6, delay, ease: "easeOut" },
    },
    scaleIn: {
      initial: { opacity: 0, scale: 0.9 },
      whileInView: { opacity: 1, scale: 1 },
      transition: { duration: 0.6, delay, ease: "easeOut" },
    },
  };

  const selectedVariant = variants[variant] || variants.fadeInUp;

  return (
    <motion.div
      initial={selectedVariant.initial}
      whileInView={selectedVariant.whileInView}
      transition={selectedVariant.transition}
      viewport={{ once: true, margin: "-100px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
