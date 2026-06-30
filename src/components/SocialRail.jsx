import React, { memo } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { portfolioData } from "../data/portfolio";



const SocialRail = ({ scrollToSection }) => {
  const { social } = portfolioData;

  const socialLinks = [
    { name: "LinkedIn", icon: FiLinkedin, url: social.linkedin, type: "link" },
    { name: "GitHub", icon: FiGithub, url: social.github, type: "link" },
    { 
      name: "Email", 
      icon: FiMail, 
      type: "action", 
      action: () => {
        if (scrollToSection) {
          scrollToSection("contact");
          window.dispatchEvent(new CustomEvent("highlight-contact"));
        }
      } 
    }
  ];

  return (
    <motion.div 
      className="hidden lg:flex fixed right-0 top-0 h-screen flex-col justify-center items-center z-40 pr-6 xl:pr-10"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="flex flex-col gap-6 items-center">
        {socialLinks.map((link) => {
          const Icon = link.icon;
          if (link.type === "action") {
            return (
              <motion.button
                key={link.name}
                onClick={link.action}
                className="text-gray-400 hover:text-accent-primary transition-all duration-300 outline-none"
                whileHover={{ y: -5, scale: 1.1 }}
                title={link.name}
              >
                <Icon className="w-5 h-5 hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
              </motion.button>
            );
          }
          return (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-accent-primary transition-all duration-300"
              whileHover={{ y: -5, scale: 1.1 }}
              title={link.name}
            >
              <Icon className="w-5 h-5 hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
            </motion.a>
          );
        })}
        {/* Decorative Line */}
        <div className="w-[1px] h-24 bg-gradient-to-b from-gray-500 to-transparent mt-4 rounded-full" />
      </div>
    </motion.div>
  );
};

export default memo(SocialRail);
