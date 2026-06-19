import React, { memo, useEffect } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiArrowLeft, FiCode } from "react-icons/fi";
import { staggerContainer, staggerItem } from "../utils/animations";
import { portfolioData } from "../data/portfolio";
import TechIcon from "./TechIcon";

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      variants={staggerItem}
      className="card-glass p-0 overflow-hidden flex flex-col transition-all duration-300 hover:scale-[1.02] hover:shadow-glow-cyan border border-white/10 hover:border-accent-primary/30"
    >
      <div className="w-full aspect-video relative bg-dark-900 flex items-center justify-center overflow-hidden">
        {project.image ? (
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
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

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-gray-100 mb-3">
          {project.title}
        </h3>
        
        <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow line-clamp-2">
          {project.description}
        </p>

        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech, i) => (
              <span 
                key={i} 
                className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-accent-primary/10 text-accent-primary border border-accent-primary/20 hover:bg-accent-primary hover:text-white transition-colors cursor-default"
              >
                <TechIcon tech={tech} />
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-3 mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex-1 flex justify-center items-center gap-2 px-4 py-2.5 text-sm hover:scale-105 hover:border-accent-primary hover:shadow-glow-cyan transition-all duration-300 border border-white/10"
          >
            <FiGithub className="w-4 h-4" />
            <span className="text-sm">GitHub</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const AllProjectsPage = ({ setView }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const archiveProjects = portfolioData.projects.filter(p => !p.featured);

  return (
    <div className="min-h-screen bg-dark-950 py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden z-10">
      <motion.button
        onClick={() => {
          setView("home");
          setTimeout(() => {
            const projectsSection = document.getElementById("projects");
            if (projectsSection) projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 50);
        }}
        className="fixed top-6 left-6 z-50 btn-secondary flex items-center gap-2 px-4 py-2 text-sm shadow-lg backdrop-blur-md"
        whileHover={{ x: -5 }}
        whileTap={{ scale: 0.95 }}
      >
        <FiArrowLeft className="w-5 h-5" />
        <span className="font-semibold">Back</span>
      </motion.button>

      <div className="max-w-6xl mx-auto relative z-10 pt-10">
        <motion.div
          className="mb-16 text-center"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.h1
            variants={staggerItem}
            className="text-4xl sm:text-5xl font-bold text-gray-100 mb-4"
          >
            All Projects Archive
          </motion.h1>
          <motion.p
            variants={staggerItem}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            A clean gallery showcasing my personal projects, experiments, and hackathon submissions.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {archiveProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default memo(AllProjectsPage);
