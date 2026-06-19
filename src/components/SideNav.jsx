import React, { useState, useEffect, memo } from "react";
import { motion } from "framer-motion";
import { 
  FiHome, FiUser, FiBriefcase, FiFolder, 
  FiAward, FiCpu, FiCode, FiBookOpen, FiMail 
} from "react-icons/fi";

const navItems = [
  { label: "Home", id: "home", icon: FiHome },
  { label: "About", id: "about", icon: FiUser },
  { label: "Experience", id: "experience", icon: FiBriefcase },
  { label: "Projects", id: "projects", icon: FiFolder },
  { label: "Certifications", id: "certifications", icon: FiAward },
  { label: "Skills", id: "skills", icon: FiCpu },
  { label: "Coding Profiles", id: "codingProfiles", icon: FiCode },
  { label: "Education", id: "education", icon: FiBookOpen },
  { label: "Contact", id: "contact", icon: FiMail },
];

const SideNav = ({ scrollToSection }) => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      let current = "home";
      
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - sectionHeight / 3) {
          current = section.getAttribute("id");
        }
      });
      
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div 
      className="hidden md:flex fixed left-0 top-0 h-screen flex-col justify-center z-40 pl-6 xl:pl-10"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="flex flex-col gap-6 relative">
        {/* Active Line Indicator Track */}
        <div className="absolute left-0 top-0 w-[2px] h-full bg-white/5 rounded-full" />
        
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          const Icon = item.icon;
          
          return (
            <motion.button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="group relative flex items-center gap-4 text-left"
              whileHover={{ x: 5 }}
            >
              {/* Active Line Indicator */}
              <motion.div 
                className={`absolute left-0 w-[2px] rounded-full transition-all duration-300 ${isActive ? "h-full bg-accent-primary shadow-glow-cyan" : "h-0 group-hover:h-full bg-accent-primary/50"}`}
                layoutId="activeIndicator"
              />

              <div className={`pl-4 flex items-center gap-4 transition-all duration-300 ${isActive ? "text-accent-primary" : "text-gray-500 group-hover:text-gray-300"}`}>
                <Icon className={`w-5 h-5 transition-all duration-300 ${isActive ? "drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" : ""}`} />
                <span className={`hidden lg:block text-sm font-medium tracking-wide transition-all duration-300 ${isActive ? "drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" : ""}`}>
                  {item.label}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default memo(SideNav);
