import React, { memo } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiArrowRight, FiCode } from "react-icons/fi";
import { staggerContainer, staggerItem } from "../utils/animations";
import { portfolioData } from "../data/portfolio";
import useIsMobile from "../hooks/useIsMobile";
import TechIcon from "./TechIcon";

const FeaturedProjectCard = ({ project, index }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      variants={{
        initial: { opacity: 0, y: 50 },
        animate: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 80, damping: 20 } }
      }}
      className="w-full"
    >
      <div
        className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-12 items-center card-glass p-6 lg:p-8 transition-all duration-300 hover:scale-[1.02] hover:shadow-glow-cyan hover:border-accent-primary/50 border border-transparent group/card`}
      >
      {/* Project Image Area */}
      <div className="w-full lg:w-1/2 aspect-video rounded-2xl overflow-hidden relative group">
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent z-10 opacity-60" />
        {project.image ? (
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-1000 ease-out"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.style.display = 'none';
              e.target.nextElementSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div className={`w-full h-full bg-gradient-to-br from-dark-800 to-dark-900 flex-col items-center justify-center gap-3 absolute inset-0 ${project.image ? 'hidden' : 'flex'}`}>
          <FiCode className="w-12 h-12 text-gray-500 opacity-50" />
          <span className="text-gray-500 font-bold tracking-widest text-sm opacity-50 uppercase text-center px-4">{project.title}</span>
        </div>
      </div>

      {/* Project Details Area */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-8 h-[2px] bg-accent-primary rounded-full"></span>
          <span className="text-accent-primary text-xs font-bold uppercase tracking-widest">
            Featured Project
          </span>
        </div>
        
        <h3 className="text-3xl sm:text-4xl font-bold text-gray-100 mb-6">
          {project.title}
        </h3>
        
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6 backdrop-blur-sm">
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="mb-8">
          <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold mb-3">Technologies Used</p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, i) => (
              <span 
                key={i} 
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-accent-primary/10 text-accent-primary border border-accent-primary/20 hover:bg-accent-primary hover:text-white transition-all cursor-default hover:-translate-y-0.5"
              >
                <TechIcon tech={tech} />
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center gap-2 px-6 py-3 group/btn hover:scale-105 hover:border-accent-primary hover:shadow-glow-cyan transition-all duration-300 border border-white/10"
          >
            <FiGithub className="w-5 h-5 group-hover/btn:rotate-12 transition-transform" />
            <span>GitHub</span>
            <FiArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300" />
          </a>
        </div>
      </div>
      </div>
    </motion.div>
  );
};

const Projects = ({ scrollToSection, setView }) => {
  const isMobile = useIsMobile();
  
  // Get only the first 2 featured projects
  const featuredProjects = portfolioData.projects
    .filter(p => p.featured)
    .slice(0, 2);

  return (
    <section id="projects" className="min-h-screen flex flex-col justify-center py-12 lg:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {!isMobile && (
        <>
          <motion.div
            className="absolute top-40 right-0 w-[600px] h-[600px] bg-secondary-500/5 rounded-full blur-3xl pointer-events-none"
            animate={{ x: [0, 50, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-primary/5 rounded-full blur-3xl pointer-events-none"
          />
        </>
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="relative flex flex-col md:flex-row justify-center items-center md:items-start w-full mb-12">
          {/* Centered Heading */}
          <motion.div
            className="flex flex-col items-center"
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
              Projects
            </motion.h2>
            
            <motion.div 
              variants={{
                hidden: { opacity: 0, scaleX: 0 },
                visible: { opacity: 1, scaleX: 1, transition: { duration: 0.6, delay: 0.2, ease: "easeOut" } }
              }}
              className="w-[80px] h-[5px] rounded-full bg-[#06B6D4] mt-1 mx-auto origin-center"
            />
          </motion.div>

          {/* Right Corner Button (Desktop) */}
          <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2">
            <button 
              onClick={() => setView("projects")}
              className="px-6 py-2.5 rounded-full border border-[#06B6D4]/50 text-[#06B6D4] text-sm font-medium hover:border-[#06B6D4] hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all flex items-center gap-2"
            >
              View All Projects
              <FiArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex justify-center mb-16 w-full md:hidden mt-8">
          <button 
            onClick={() => setView("projects")}
            className="px-6 py-2.5 rounded-full border border-[#06B6D4]/50 text-[#06B6D4] text-sm font-medium hover:border-[#06B6D4] hover:shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all flex items-center gap-2"
          >
            View All Projects
            <FiArrowRight className="w-4 h-4" />
          </button>
        </div>

        <motion.div
          className="space-y-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-50px" }}
        >
          {featuredProjects.map((project, index) => (
            <FeaturedProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Projects);
