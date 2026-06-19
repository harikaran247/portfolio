import React, { memo } from "react";
import { motion } from "framer-motion";
import { FiAward, FiTrendingUp, FiTarget } from "react-icons/fi";
import { staggerContainer, staggerItem } from "../utils/animations";
import { portfolioData } from "../data/portfolio";
import useIsMobile from "../hooks/useIsMobile";

const AchievementCard = ({ achievement, index }) => {
  const icons = [FiAward, FiTarget, FiTrendingUp];
  const IconComponent = icons[index % icons.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -5, boxShadow: "0 0 30px rgba(6, 182, 212, 0.3)" }}
      className="card-glass group cursor-pointer"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-primary/20 to-secondary-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <IconComponent className="w-6 h-6 text-accent-primary" />
        </div>
        <span className="text-sm text-gray-400 group-hover:text-accent-primary transition-colors">
          {achievement.date}
        </span>
      </div>
      <h3 className="text-lg font-bold text-gray-100 group-hover:gradient-text transition-all mb-2">
        {achievement.title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed">
        {achievement.description}
      </p>
    </motion.div>
  );
};

const Achievements = () => {
  const isMobile = useIsMobile();

  return (
    <section id="achievements" className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {!isMobile && (
        <motion.div
          className="absolute -top-40 -left-40 w-80 h-80 bg-accent-pink/10 rounded-full blur-3xl"
          animate={{ y: [0, -30, 0] }}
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
            Certifications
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {portfolioData.achievements.map((achievement, index) => (
            <AchievementCard
              key={index}
              achievement={achievement}
              index={index}
            />
          ))}
        </motion.div>

        <motion.div
          className="mt-16 p-8 rounded-xl bg-gradient-to-r from-accent-primary/10 to-secondary-500/10 border border-accent-primary/20 backdrop-blur-sm"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h3
            variants={staggerItem}
            className="text-2xl font-bold gradient-text mb-8 text-center"
          >
            Performance Metrics
          </motion.h3>
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-4 gap-8"
          >
            {[
              { label: "LeetCode Problems", value: "150+" },
              { label: "Skillrack Problems", value: "800+" },
              { label: "Code Commits", value: "500+" },
              { label: "Lines of Code", value: "20000+" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={staggerItem}
                className="text-center"
              >
                <motion.p
                  className="text-4xl font-bold bg-gradient-to-r from-accent-primary to-secondary-500 bg-clip-text text-transparent mb-2"
                  whileHover={{ scale: 1.1 }}
                >
                  {stat.value}
                </motion.p>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-12 p-8 rounded-xl bg-glass-dark border border-white/10"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h3
            variants={staggerItem}
            className="text-2xl font-bold gradient-text mb-6"
          >
            Coding Profiles
          </motion.h3>
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <motion.a
              variants={staggerItem}
              href="#"
              className="p-6 rounded-lg bg-gradient-to-br from-accent-primary/20 to-accent-primary/5 border border-accent-primary/30 hover:border-accent-primary/60 transition-all duration-300 group"
            >
              <h4 className="text-lg font-bold text-accent-primary group-hover:text-white transition-colors mb-2">
                LeetCode
              </h4>
              <p className="text-gray-400 text-sm mb-3">
                Solved 150+ problems with a max streak of 24 days
              </p>
              <div className="flex items-center gap-2 text-accent-primary text-sm font-semibold">
                View Profile →
              </div>
            </motion.a>

            <motion.a
              variants={staggerItem}
              href="#"
              className="p-6 rounded-lg bg-gradient-to-br from-secondary-500/20 to-secondary-500/5 border border-secondary-500/30 hover:border-secondary-500/60 transition-all duration-300 group"
            >
              <h4 className="text-lg font-bold text-secondary-400 group-hover:text-white transition-colors mb-2">
                Skillrack
              </h4>
              <p className="text-gray-400 text-sm mb-3">
                Solved 800+ problems in programming challenges
              </p>
              <div className="flex items-center gap-2 text-secondary-400 text-sm font-semibold">
                View Profile →
              </div>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Achievements);
