// Animation Variants for Framer Motion
export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const fadeInDown = {
  initial: { opacity: 0, y: -30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const fadeInLeft = {
  initial: { opacity: 0, x: -30 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const fadeInRight = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: "easeOut" }
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export const slideIn = {
  initial: { opacity: 0, x: -100 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.7, ease: "easeOut" }
};

export const hoverScale = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.95 },
  transition: { type: "spring", stiffness: 400, damping: 17 }
};

export const rotateIn = {
  initial: { opacity: 0, rotate: -10 },
  animate: { opacity: 1, rotate: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

// ===== ADVANCED PREMIUM ANIMATIONS =====

export const pageLoadAnimation = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

export const slideInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { type: "spring", stiffness: 60, damping: 20 }
};

export const slideInDown = {
  initial: { opacity: 0, y: -60 },
  animate: { opacity: 1, y: 0 },
  transition: { type: "spring", stiffness: 60, damping: 20 }
};

export const expandWidth = {
  initial: { width: 0, opacity: 0 },
  animate: { width: "100%", opacity: 1 },
  transition: { type: "spring", stiffness: 100, damping: 20 }
};

export const pulseGlow = {
  animate: {
    boxShadow: [
      "0 0 20px rgba(6, 182, 212, 0.5)",
      "0 0 40px rgba(6, 182, 212, 0.8)",
      "0 0 20px rgba(6, 182, 212, 0.5)"
    ],
  },
  transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
};

export const revealText = {
  hidden: { opacity: 0 },
  visible: (i) => ({
    opacity: 1,
    transition: { delay: i * 0.05, duration: 0.5 },
  }),
};

export const floatingAnimation = {
  animate: {
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const glowHover = {
  initial: { boxShadow: "0 0 0px rgba(6, 182, 212, 0)" },
  whileHover: {
    boxShadow: [
      "0 0 10px rgba(6, 182, 212, 0.5)",
      "0 0 30px rgba(6, 182, 212, 0.8)",
      "0 0 50px rgba(6, 182, 212, 0.6)"
    ],
  },
  transition: { duration: 0.3 }
};

export const tiltHover = {
  whileHover: {
    rotateX: 5,
    rotateY: 5,
    scale: 1.02,
  },
  transition: { type: "spring", stiffness: 200, damping: 20 }
};

export const rippleEffect = {
  animate: {
    scale: [1, 2, 2.5],
    opacity: [1, 0.7, 0],
  },
  transition: { duration: 0.6 }
};

export const bounceInScale = {
  initial: { opacity: 0, scale: 0.3 },
  animate: { opacity: 1, scale: 1 },
  transition: { type: "spring", stiffness: 260, damping: 20 },
};

export const wordByWord = {
  container: {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.04 * i,
      },
    }),
  },
  child: {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", damping: 12, mass: 0.8 },
    },
  },
};

export const successPulse = {
  animate: {
    scale: [1, 1.1, 1],
    opacity: [0.7, 1, 0.7],
  },
  transition: { duration: 0.6, repeat: 3, ease: "easeInOut" }
};
