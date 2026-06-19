import React, { memo } from "react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "../utils/animations";
import { portfolioData } from "../data/portfolio";
import useIsMobile from "../hooks/useIsMobile";
import * as FiIcons from "react-icons/fi";

const CategoryCard = ({ title, categoryData, index }) => {
  const IconComponent = FiIcons[categoryData.icon] || FiIcons.FiCode;

  return (
    <motion.div
      key={index}
      variants={{
        initial: { opacity: 0, scale: 0.95, y: 20 },
        animate: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4 } }
      }}
      className="bg-glass-dark border border-white/5 rounded-2xl p-6 hover:border-accent-primary/30 transition-all duration-300 relative group overflow-hidden flex flex-col h-full hover:-translate-y-[10px] hover:shadow-glow-cyan"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-500/5 rounded-full blur-[40px] -mr-16 -mt-16 pointer-events-none group-hover:bg-secondary-500/10 transition-colors duration-500" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <motion.div 
            className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-accent-primary/10 group-hover:border-accent-primary/30 group-hover:text-accent-primary transition-all duration-300 shadow-lg"
            whileHover={{ rotate: 15 }}
          >
            <IconComponent className="w-6 h-6" />
          </motion.div>
          <h3 className="text-xl font-bold text-gray-100 group-hover:text-accent-primary transition-colors">
            {title}
          </h3>
        </div>

        <div className="flex flex-wrap gap-3">
          {categoryData.items.map((skill, i) => (
            <motion.div 
              key={i}
              className="px-4 py-2 rounded-full text-sm font-medium bg-accent-primary/10 text-accent-primary border border-accent-primary/20 hover:bg-accent-primary hover:text-white transition-all cursor-default"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const isMobile = useIsMobile();

  return (
    <section id="skills" className="min-h-screen flex flex-col justify-center py-12 lg:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {!isMobile && (
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl pointer-events-none"
          animate={{ x: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      )}

      <div className="max-w-6xl mx-auto relative z-10">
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
            Skills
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
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {Object.entries(portfolioData.skills).map(([title, data], index) => (
            <CategoryCard key={title} title={title} categoryData={data} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Skills);
