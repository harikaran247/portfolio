import React, { useEffect, useState, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowUp, FiGithub, FiLinkedin, FiMail, FiPhone, FiChevronRight } from "react-icons/fi";
import { portfolioData } from "../data/portfolio";
import useIsMobile from "../hooks/useIsMobile";

const Footer = ({ scrollToSection }) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-3 rounded-full bg-gradient-to-r from-accent-primary to-secondary-500 text-white shadow-neon hover:shadow-glow transition-all duration-300 z-40 group"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FiArrowUp className="w-5 h-5 group-hover:animate-bounce" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-dark-900/50 backdrop-blur-sm border-t border-white/10 relative overflow-hidden">
        {/* Background Decoration - Desktop only */}
        {!isMobile && (
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 bg-secondary-500/5 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6 relative z-10">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-6">
            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-1 lg:col-span-2"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-primary to-secondary-500 flex items-center justify-center shadow-lg shadow-accent-primary/20">
                    <span className="text-white font-bold text-base">HJ</span>
                  </div>
                  <span className="text-xl font-bold gradient-text">Harikaran J</span>
                </div>
                <div className="text-accent-primary font-semibold text-base">
                  Full Stack Developer
                </div>
                <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                  Building amazing web experiences with cutting-edge technologies.
                </p>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="font-bold text-gray-100 mb-4">Navigation</h3>
              <ul className="space-y-2 text-sm">
                {["Home", "About", "Projects", "Contact"].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollToSection(item.toLowerCase())}
                      className="text-gray-400 hover:text-accent-primary transition-colors duration-300 flex items-center gap-2"
                    >
                      <FiChevronRight className="w-4 h-4" /> {item}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Resources */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="font-bold text-gray-100 mb-4">Profiles</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href={portfolioData.social.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent-primary transition-colors flex items-center gap-2">
                    <FiChevronRight className="w-4 h-4" /> GitHub
                  </a>
                </li>
                <li>
                  <a href={portfolioData.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent-primary transition-colors flex items-center gap-2">
                    <FiChevronRight className="w-4 h-4" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a href={portfolioData.codingProfiles?.leetcode?.url || "#"} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-accent-primary transition-colors flex items-center gap-2">
                    <FiChevronRight className="w-4 h-4" /> LeetCode
                  </a>
                </li>
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="font-bold text-gray-100 mb-4">Social Icons</h3>
              <div className="flex gap-3">
                <a
                  href={portfolioData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-glass-dark border border-white/10 hover:border-accent-primary text-gray-400 hover:text-accent-primary transition-all duration-300"
                >
                  <FiGithub className="w-5 h-5" />
                </a>
                <a
                  href={portfolioData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-glass-dark border border-white/10 hover:border-accent-primary text-gray-400 hover:text-accent-primary transition-all duration-300"
                >
                  <FiLinkedin className="w-5 h-5" />
                </a>
                <a
                  href={portfolioData.social.email}
                  className="p-2 rounded-lg bg-glass-dark border border-white/10 hover:border-accent-primary text-gray-400 hover:text-accent-primary transition-all duration-300"
                >
                  <FiMail className="w-5 h-5" />
                </a>
                <a
                  href={portfolioData.social.phone}
                  className="p-2 rounded-lg bg-glass-dark border border-white/10 hover:border-accent-primary text-gray-400 hover:text-accent-primary transition-all duration-300"
                >
                  <FiPhone className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />

          {/* Bottom Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-400"
          >
            <p>&copy; {currentYear} Harikaran J. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#privacy" className="hover:text-accent-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="hover:text-accent-primary transition-colors">
                Terms of Service
              </a>
            </div>
          </motion.div>
        </div>
      </footer>
    </>
  );
};

export default memo(Footer);
