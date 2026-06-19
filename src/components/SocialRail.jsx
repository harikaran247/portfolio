import React, { memo } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { portfolioData } from "../data/portfolio";

const LeetCodeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.513-.514.498-1.366-.037-1.901-.535-.535-1.386-.552-1.899-.039l-10.456 10.604a5.334 5.334 0 0 0 0 7.556l10.456 10.604c.513.515 1.364.498 1.899-.038.535-.536.55-1.386.037-1.901l-2.467-2.503a5.055 5.055 0 0 0 2.445-1.336l2.609-2.636c.514-.514.496-1.365-.039-1.901-.535-.535-1.386-.553-1.9-.038z" />
  </svg>
);

const SocialRail = () => {
  const { social, codingProfiles } = portfolioData;

  const socialLinks = [
    { name: "LinkedIn", icon: FiLinkedin, url: social.linkedin },
    { name: "GitHub", icon: FiGithub, url: social.github },
    { name: "Email", icon: FiMail, url: social.email },
    ...(codingProfiles?.leetcode?.url ? [{ name: "LeetCode", icon: LeetCodeIcon, url: codingProfiles.leetcode.url }] : [])
  ];

  return (
    <motion.div 
      className="hidden lg:flex fixed right-0 top-0 h-screen flex-col justify-center items-center z-40 pr-6 xl:pr-10"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="flex flex-col gap-6 items-center">
        {socialLinks.map((link, index) => {
          const Icon = link.icon;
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
