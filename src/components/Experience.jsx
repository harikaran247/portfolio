import React, { memo } from "react";
import { motion } from "framer-motion";
import { FiBriefcase, FiCalendar, FiMapPin, FiAward } from "react-icons/fi";
import { staggerContainer, staggerItem } from "../utils/animations";
import { portfolioData } from "../data/portfolio";
import useIsMobile from "../hooks/useIsMobile";
import TechIcon from "./TechIcon";

const FeaturedExperienceCard = ({ experience }) => {
  return (
    <motion.div
      variants={{
        initial: { opacity: 0, x: -50 },
        animate: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
      }}
      className="relative group w-full max-w-4xl mx-auto"
    >
      <div
        className="relative transition-all duration-300 hover:scale-[1.02] group/card hover:shadow-glow-cyan rounded-3xl"
      >
        {/* Background glow effects */}
        <div className="absolute -inset-1 bg-gradient-to-r from-accent-primary via-secondary-500 to-accent-primary rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
        
        <div className="relative flex flex-col md:flex-row gap-5 sm:gap-6 card-glass p-6 sm:p-7 overflow-hidden border border-white/10 group-hover/card:border-accent-primary/50 transition-colors duration-300">
        {/* Top-left subtle glow inside card */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-accent-primary/5 to-transparent pointer-events-none" />
        
        {/* Left Column: Logo & Meta */}
        <div className="flex flex-col items-center md:items-start md:w-1/4 shrink-0">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-accent-primary/20 to-secondary-500/20 flex items-center justify-center border border-white/10 mb-4 shadow-glow">
            <FiBriefcase className="w-8 h-8 sm:w-10 sm:h-10 text-white drop-shadow-md" />
          </div>
          
          <div className="flex flex-col gap-3 w-full text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-accent-primary font-medium bg-accent-primary/10 px-3 py-1.5 rounded-full border border-accent-primary/20 w-fit mx-auto md:mx-0 text-sm">
              <FiCalendar className="w-4 h-4" />
              {experience.duration}
            </div>
          </div>
        </div>

        {/* Right Column: Content */}
        <div className="flex flex-col justify-center flex-1">
          <h3 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400 mb-1">
            {experience.position}
          </h3>
          
          <h4 className="text-lg text-secondary-400 font-semibold mb-4 flex items-center gap-2 justify-center md:justify-start">
            <FiAward className="w-4 h-4" />
            {experience.company}
          </h4>
          
          <div className="space-y-2 mb-5 text-gray-300 leading-relaxed text-base">
            {Array.isArray(experience.description) ? (
              <ul className="space-y-2">
                {experience.description.map((desc, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-accent-primary mt-1 text-lg leading-none">•</span>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>{experience.description}</p>
            )}
          </div>

          {experience.skills && experience.skills.length > 0 && (
            <div className="mt-auto pt-4 border-t border-white/10">
              <div className="flex flex-wrap sm:flex-nowrap overflow-hidden gap-2">
                {experience.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg bg-white/5 text-gray-200 border border-white/10 hover:border-accent-primary/50 hover:text-accent-primary transition-colors whitespace-nowrap"
                  >
                    <TechIcon tech={skill} />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  const isMobile = useIsMobile();
  const experiences = portfolioData.experience.internships || [];

  if (experiences.length === 0) return null;

  return (
    <section id="experience" className="min-h-screen flex flex-col justify-center py-12 lg:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {!isMobile && (
        <>
          <motion.div
            className="absolute top-40 right-10 w-[500px] h-[500px] bg-secondary-500/10 rounded-full blur-3xl pointer-events-none"
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
            transition={{ duration: 12, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-accent-primary/10 rounded-full blur-3xl pointer-events-none"
            animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.3, 0.2] }}
            transition={{ duration: 15, repeat: Infinity }}
          />
        </>
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center flex flex-col items-center w-full mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.h2 
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
            }}
            className="font-sans font-[800] text-[32px] md:text-[40px] lg:text-[48px] text-[#FFFFFF] tracking-[-1px]"
          >
            Experience
          </motion.h2>
          
          <motion.div 
            variants={{
              hidden: { opacity: 0, scaleX: 0 },
              visible: { opacity: 1, scaleX: 1, transition: { duration: 0.6, delay: 0.2, ease: "easeOut" } }
            }}
            className="w-[80px] h-[5px] rounded-full bg-[#06B6D4] mt-1 mx-auto origin-center"
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="w-full flex justify-center"
        >
          {experiences.length === 1 ? (
            <FeaturedExperienceCard experience={experiences[0]} />
          ) : (
            <div className="space-y-12 w-full max-w-4xl mx-auto">
               {/* Fallback to list layout if multiple experiences are added later */}
              {experiences.map((exp, index) => (
                <FeaturedExperienceCard key={index} experience={exp} />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Experience);
