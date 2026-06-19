import React, { memo } from "react";
import { motion } from "framer-motion";
import { FiCode, FiTerminal, FiTrendingUp } from "react-icons/fi";
import { staggerContainer, staggerItem } from "../utils/animations";
import useIsMobile from "../hooks/useIsMobile";

const HighlightCard = ({ icon: Icon, title, description }) => (
  <motion.div
    variants={{
      initial: { opacity: 0, x: 50 },
      animate: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
    }}
    className="card-glass group relative flex-1 flex flex-col justify-center hover:-translate-y-1"
  >
    <div className="absolute inset-0 bg-gradient-to-r from-accent-primary/10 to-secondary-500/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
    <div className="relative z-10 flex items-start gap-5">
      <div className="p-3.5 rounded-xl bg-white/5 text-accent-primary group-hover:text-secondary-500 transition-colors shrink-0">
        <Icon className="w-7 h-7" />
      </div>
      <div>
        <h4 className="text-gray-100 text-xl font-bold mb-2 tracking-wide">{title}</h4>
        <p className="text-gray-400 text-base leading-relaxed">{description}</p>
      </div>
    </div>
  </motion.div>
);

const About = () => {
  const isMobile = useIsMobile();

  const highlights = [
    {
      icon: FiCode,
      title: "Full Stack Developer",
      description: "Designing and developing responsive, scalable, and user-focused web applications using modern technologies."
    },
    {
      icon: FiTerminal,
      title: "Problem Solver",
      description: "Approaching challenges with analytical thinking, creativity, and a strong foundation in software development principles."
    },
    {
      icon: FiTrendingUp,
      title: "Continuous Learner",
      description: "Passionate about exploring emerging technologies and continuously improving technical and professional skills."
    },
  ];

  return (
    <section id="about" className="min-h-screen flex flex-col justify-center py-10 lg:py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {!isMobile && (
        <>
          <motion.div
            className="absolute -top-40 -left-40 w-80 h-80 bg-accent-primary/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-40 -right-40 w-80 h-80 bg-secondary-500/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity }}
          />
        </>
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center flex flex-col items-center w-full mb-8"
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
            About Me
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
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Left Side: Intro & Tech Stack */}
          <motion.div className="flex flex-col justify-between h-full space-y-8" variants={staggerItem}>
            <div className="space-y-4 text-gray-300 text-[17px] leading-relaxed flex-1 flex flex-col justify-center">
              <p>
                I am Harikaran J, a B.Tech Information Technology student at Sri Eshwar College of Engineering (2024–2028) with a strong passion for Full Stack Development, Software Engineering, and Problem Solving.
              </p>
              <p>
                I enjoy building real-world applications using modern technologies such as React, Node.js, Express.js, MongoDB, Java, and Flutter, with a focus on clean design and efficient solutions.
              </p>
              <p>
                I am constantly learning new technologies, improving my development skills, and working on projects that create meaningful user experiences.
              </p>
            </div>

            <div className="pt-8 border-t border-white/10 shrink-0">
              <p className="text-sm font-bold text-gray-400 mb-5 uppercase tracking-widest">Tech Stack Overview</p>
              <div className="flex flex-wrap gap-3 text-base font-medium text-gray-200">
                {["React", "Node.js", "Express.js", "MongoDB", "Java", "Python", "SQL", "Tailwind CSS"].map((tech) => (
                  <motion.span
                    key={tech}
                    className="px-4 py-2 rounded-full text-sm font-medium bg-accent-primary/10 text-accent-primary border border-accent-primary/20 hover:bg-accent-primary hover:text-white transition-all cursor-default"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Side: Highlights */}
          <motion.div className="flex flex-col justify-between h-full gap-4" variants={staggerContainer}>
            {highlights.map((item, index) => (
              <HighlightCard key={index} {...item} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default memo(About);
