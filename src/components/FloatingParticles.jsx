import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const FloatingParticles = () => {
  // Generate random particles
  const particles = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2, // 2px to 6px
      x: Math.random() * 100, // percentage
      y: Math.random() * 100, // percentage
      duration: Math.random() * 20 + 20, // 20s to 40s
      delay: Math.random() * 10,
      isCyan: Math.random() > 0.5,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-full ${p.isCyan ? 'bg-accent-primary shadow-[0_0_10px_rgba(6,182,212,0.8)]' : 'bg-secondary-500 shadow-[0_0_10px_rgba(139,92,246,0.8)]'}`}
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            opacity: 0.15,
          }}
          animate={{
            y: [0, -100, 0, 50, 0],
            x: [0, 50, -50, 0, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
};

export default React.memo(FloatingParticles);
