import React, { memo } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiCode, FiTerminal, FiAward, FiTarget, FiTrendingUp } from "react-icons/fi";
import { staggerContainer, staggerItem } from "../utils/animations";
import { portfolioData } from "../data/portfolio";
import CountUpModule from "react-countup";

const CountUp = CountUpModule.default || CountUpModule;

// Custom SVG Icons for Platforms
const LeetCodeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
    <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.513-.514.498-1.366-.037-1.901-.535-.535-1.386-.552-1.899-.039l-10.456 10.604a5.334 5.334 0 0 0 0 7.556l10.456 10.604c.513.515 1.364.498 1.899-.038.535-.536.55-1.386.037-1.901l-2.467-2.503a5.055 5.055 0 0 0 2.445-1.336l2.609-2.636c.514-.514.496-1.365-.039-1.901-.535-.535-1.386-.553-1.9-.038z" />
  </svg>
);

const SkillRackIcon = () => (
  <FiTerminal className="w-6 h-6" />
);

const CodingProfiles = () => {
  const { leetcode, skillrack } = portfolioData.codingProfiles || {};

  if (!leetcode && !skillrack) return null;

  return (
    <section id="coding-profiles" className="min-h-screen flex flex-col justify-center py-12 lg:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-transparent">
      <div className="max-w-6xl mx-auto relative z-10">
        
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
            Coding Profiles
          </motion.h2>
          
          <motion.div 
            variants={{
              hidden: { opacity: 0, scaleX: 0 },
              visible: { opacity: 1, scaleX: 1, transition: { duration: 0.6, delay: 0.2, ease: "easeOut" } }
            }}
            className="w-[80px] h-[5px] rounded-full bg-[#06B6D4] mt-1 mx-auto origin-center"
          />
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          
          {/* LeetCode Card */}
          {leetcode && (
            <motion.div
              variants={staggerItem}
              className="card-glass group flex flex-col h-full hover:-translate-y-1 hover:shadow-glow-purple relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-secondary-500/5 rounded-full blur-[60px] -mr-24 -mt-24 pointer-events-none group-hover:bg-secondary-500/10 transition-colors duration-500" />
              
              {/* Card Header */}
              <div className="flex items-start justify-between mb-6 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-[1rem] bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-secondary-500/10 group-hover:border-secondary-500/30 group-hover:text-secondary-500 transition-all duration-300">
                    <LeetCodeIcon />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-100 group-hover:text-secondary-500 transition-colors">
                      LeetCode
                    </h3>
                    <p className="text-gray-500 font-medium text-sm">@{leetcode.username}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed mb-6 relative z-10">
                {leetcode.description}
              </p>

              <div className="mb-6 p-5 rounded-2xl bg-gradient-to-br from-accent-primary/10 to-transparent border border-accent-primary/20 relative z-10">
                <div className="text-accent-primary font-bold tracking-widest text-[10px] uppercase mb-1">Problems Solved</div>
                <div className="text-4xl font-black text-white">
                  <CountUp end={parseInt(leetcode.problemsSolved)} duration={2.5} enableScrollSpy scrollSpyOnce suffix={leetcode.problemsSolved.toString().includes('+') ? '+' : ''} />
                </div>
              </div>

              {/* Secondary Metrics */}
              <div className="grid grid-cols-2 gap-3 mb-8 relative z-10">
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <FiTrendingUp className="text-accent-primary mb-1.5 w-4 h-4" />
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Max Streak</div>
                  <div className="text-base font-bold text-gray-200">{leetcode.maxStreak}</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <FiTarget className="text-accent-primary mb-1.5 w-4 h-4" />
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Active Days</div>
                  <div className="text-base font-bold text-gray-200">{leetcode.activeDays}</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3 col-span-2 flex items-center justify-between">
                  <div>
                    <FiAward className="text-accent-primary mb-1.5 w-4 h-4" />
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Global Rank</div>
                  </div>
                  <div className="text-xl font-bold text-gray-200">{leetcode.rank}</div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-auto relative z-10">
                <a
                  href={leetcode.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm group/btn"
                >
                  <span>View Profile</span>
                  <FiExternalLink className="w-3.5 h-3.5 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          )}

          {/* SkillRack Card */}
          {skillrack && (
            <motion.div
              variants={staggerItem}
              className="card-glass group flex flex-col h-full hover:-translate-y-1 hover:shadow-glow-purple relative overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-secondary-500/5 rounded-full blur-[60px] -mr-24 -mt-24 pointer-events-none group-hover:bg-secondary-500/10 transition-colors duration-500" />
              
              {/* Card Header */}
              <div className="flex items-start justify-between mb-6 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-[1rem] bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:bg-secondary-500/10 group-hover:border-secondary-500/30 group-hover:text-secondary-500 transition-all duration-300">
                    <SkillRackIcon />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-100 group-hover:text-secondary-500 transition-colors">
                      SkillRack
                    </h3>
                    <p className="text-gray-500 font-medium text-sm">Rank: #{skillrack.rank}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed mb-6 relative z-10">
                {skillrack.description}
              </p>

              <div className="mb-6 p-5 rounded-2xl bg-gradient-to-br from-accent-primary/10 to-transparent border border-accent-primary/20 relative z-10">
                <div className="text-accent-primary font-bold tracking-widest text-[10px] uppercase mb-1">Programs Solved</div>
                <div className="text-4xl font-black text-white">
                  <CountUp end={parseInt(skillrack.programsSolved)} duration={2.5} enableScrollSpy scrollSpyOnce suffix={skillrack.programsSolved.toString().includes('+') ? '+' : ''} />
                </div>
              </div>

              {/* Secondary Metrics */}
              <div className="grid grid-cols-2 gap-3 mb-6 relative z-10">
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Code Track</div>
                  <div className="text-base font-bold text-gray-200">{skillrack.codeTrack}</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Code Test</div>
                  <div className="text-base font-bold text-gray-200">{skillrack.codeTest}</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Bronze Badges</div>
                  <div className="text-base font-bold text-accent-primary">{skillrack.bronzeBadges}</div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-1">Certificates</div>
                  <div className="text-base font-bold text-accent-primary">{skillrack.certificatesEarned}</div>
                </div>
              </div>

              {/* Top Languages */}
              <div className="mb-8 relative z-10">
                <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-2">Top Languages</div>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(skillrack.topLanguages || {}).map(([lang, count]) => (
                    <span key={lang} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-gray-300 text-xs font-semibold flex items-center gap-1.5">
                      <FiCode className="text-accent-primary w-3 h-3" />
                      {lang}: <span className="text-white">{count}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-auto relative z-10">
                <a
                  href={skillrack.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm group/btn"
                >
                  <span>View Profile</span>
                  <FiExternalLink className="w-3.5 h-3.5 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          )}

        </motion.div>
      </div>
    </section>
  );
};

export default memo(CodingProfiles);
