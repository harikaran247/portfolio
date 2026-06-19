import React, { memo } from "react";
import { motion } from "framer-motion";
import { FiBookOpen, FiAward, FiCalendar } from "react-icons/fi";
import { staggerContainer, staggerItem } from "../utils/animations";
import { portfolioData } from "../data/portfolio";

const EducationCard = ({ ed, index, isLast }) => {
  return (
    <motion.div
      variants={{
        initial: { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
        animate: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
      }}
      className="relative pl-10 sm:pl-16 py-4 group"
    >
      {/* Timeline Line (Only draw if not the last item, or draw full length and overflow hidden on container) */}
      {!isLast && (
        <motion.div 
          initial={{ height: 0 }}
          whileInView={{ height: "calc(100% + 16px)" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true }}
          className="absolute left-[11px] sm:left-[27px] top-[48px] w-[2px] bg-gradient-to-b from-accent-primary/50 to-transparent z-0" 
        />
      )}

      {/* Timeline Dot */}
      <div className="absolute left-1 sm:left-[20px] top-[32px] w-4 h-4 rounded-full bg-accent-primary border-2 border-[#0a0a0a] group-hover:bg-secondary-400 group-hover:scale-125 transition-all z-10 shadow-[0_0_10px_rgba(6,182,212,0.5)] group-hover:shadow-[0_0_15px_rgba(168,85,247,0.8)]" />

      {/* Card Content */}
      <div className="card-glass flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden group-hover:-translate-y-1">
        
        {/* Subtle Background Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/5 rounded-full blur-[40px] -mr-16 -mt-16 pointer-events-none group-hover:bg-secondary-500/10 transition-colors duration-500" />
        
        <div className="flex-1">
          <h3 className="text-xl sm:text-2xl font-bold text-gray-100 mb-1 flex items-center gap-2 group-hover:text-accent-primary transition-colors">
            {ed.degree}
          </h3>
          <p className="text-secondary-400 font-semibold text-sm sm:text-base mb-3 flex items-center gap-2">
            <FiBookOpen className="w-4 h-4" />
            {ed.school}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-2">
            <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-gray-400 text-xs font-semibold tracking-wider flex items-center gap-1.5">
              <FiCalendar className="w-3.5 h-3.5" />
              {ed.duration}
            </span>
            {ed.gpa && (
              <span className="px-3 py-1 rounded-full border border-accent-primary/20 bg-accent-primary/5 text-accent-primary text-xs font-bold tracking-wider flex items-center gap-1.5">
                <FiAward className="w-3.5 h-3.5" />
                {ed.gpa.includes('%') ? 'Percentage: ' : 'CGPA: '}{ed.gpa}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Education = () => {
  const education = portfolioData.education || [];

  if (education.length === 0) return null;

  return (
    <section id="education" className="min-h-screen flex flex-col justify-center py-12 lg:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-transparent">
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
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
            Education
          </motion.h2>
          
          <motion.div 
            variants={{
              hidden: { opacity: 0, scaleX: 0 },
              visible: { opacity: 1, scaleX: 1, transition: { duration: 0.6, delay: 0.2, ease: "easeOut" } }
            }}
            className="w-[80px] h-[5px] rounded-full bg-[#06B6D4] mt-1 mx-auto origin-center"
          />
        </motion.div>

        {/* Timeline Container */}
        <motion.div
          className="relative"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {education.map((ed, index) => (
            <EducationCard 
              key={index} 
              ed={ed} 
              index={index} 
              isLast={index === education.length - 1} 
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default memo(Education);
