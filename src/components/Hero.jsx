import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiMail } from "react-icons/fi";
import useIsMobile from "../hooks/useIsMobile";

const Hero = ({ scrollToSection }) => {
  const [displayText, setDisplayText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const isMobile = useIsMobile();

  const roles = [
    "Full Stack Developer",
    "MERN Stack Developer",
    "Flutter Developer",
    "Problem Solver",
    "Software Engineering Student"
  ];

  const typingSpeed = isDeleting ? 50 : 100;
  const currentRole = roles[roleIndex];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === "") {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setIsDeleting(false);
      } else if (isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
      } else {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, roleIndex, isDeleting, currentRole, roles]);

  // Floating animations for icons
  const floatAnimation = {
    y: ["-15px", "15px"],
    transition: {
      duration: 4,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut"
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 bg-dark-950">
      {/* Subtle Glow Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 relative w-full flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
        {/* Centered Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8 flex flex-col items-center text-center z-30 max-w-4xl"
        >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-primary/30 bg-accent-primary/10 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-accent-primary animate-pulse"></span>
              <span className="text-accent-primary text-sm font-semibold tracking-wide">Full Stack Developer</span>
            </motion.div>

            {/* Main Heading */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight"
              >
                <span className="block text-white">Hi, I'm</span>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-primary to-blue-400 block pb-2">
                  Harikaran
                </span>
              </motion.h1>

              {/* Subheading / Rotating Roles */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xl sm:text-2xl font-medium text-gray-300 h-8 flex justify-center items-center gap-2"
              >
                <span className="text-gray-400">I am a </span>
                <span className="text-accent-primary font-bold">
                  {displayText}
                  <span className="animate-pulse">|</span>
                </span>
              </motion.div>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto"
            >
              Passionate about building scalable web applications, solving real-world problems, and continuously learning modern technologies.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap justify-center gap-4 pt-4"
            >
              <button
                onClick={() => scrollToSection("projects")}
                className="btn-primary group flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-glow hover:-translate-y-1"
              >
                View Projects
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary group flex items-center gap-2 px-6 py-3 rounded-lg font-semibold border border-accent-primary/50 text-accent-primary hover:bg-accent-primary/10 transition-all duration-300 hover:-translate-y-1"
              >
                <FiDownload className="group-hover:-translate-y-1 transition-transform" />
                Resume
              </a>

              <button
                onClick={() => scrollToSection("contact")}
                className="p-3 rounded-lg bg-glass-dark border border-white/10 hover:border-accent-primary hover:text-accent-primary transition-all duration-300 hover:-translate-y-1 group"
                title="Contact Me"
              >
                <FiMail className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </button>
            </motion.div>
          </motion.div>

          {/* Scattered Floating Icons (No Avatar) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute inset-0 pointer-events-none z-20"
          >
            {/* Central Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-accent-primary/10 rounded-full blur-[100px] animate-pulse pointer-events-none" />


          </motion.div>
      </div>
    </section>
  );
};

export default React.memo(Hero);
