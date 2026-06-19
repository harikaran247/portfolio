import React, { memo } from "react";
import { motion } from "framer-motion";
import { FiEye, FiImage } from "react-icons/fi";
import { staggerContainer, staggerItem } from "../utils/animations";
import { portfolioData } from "../data/portfolio";
import { FiArrowRight } from "react-icons/fi";

const CertificationCard = ({ cert, index }) => {
  const [imgError, setImgError] = React.useState(false);

  // Add console.log to verify the exact image path being used
  React.useEffect(() => {
    console.log(`Certificate [${cert.title}] image path:`, cert.image);
  }, [cert.image, cert.title]);

  const certificateLink = cert.url && cert.url !== "#" ? cert.url : cert.image;

  return (
    <motion.div
      variants={{
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
      }}
      className="w-full h-full"
    >
      <div
        className="card-glass group flex flex-col sm:flex-row gap-6 sm:gap-8 h-full transition-all duration-300 hover:scale-[1.02] hover:shadow-glow-cyan border border-white/10 hover:border-accent-primary/50"
      >
      {/* Left: Certificate Thumbnail */}
      <a 
        href={certificateLink} 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-full sm:w-48 h-48 sm:h-auto sm:aspect-square shrink-0 rounded-3xl bg-white/5 flex items-center justify-center overflow-hidden border border-white/5 group-hover:border-accent-primary/50 transition-colors relative block cursor-pointer"
      >
        {imgError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-accent-primary/20 gap-2 z-10">
            <FiImage className="w-8 h-8" />
            <span className="font-bold tracking-wider text-[10px] uppercase">No Image</span>
          </div>
        ) : (
          <img 
            src={cert.image} 
            alt={cert.title} 
            className="w-full h-full object-cover relative z-10 group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
          />
        )}
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 z-20">
          <FiEye className="w-8 h-8 text-accent-primary" />
        </div>
      </a>

      {/* Right: Details Container */}
      <div className="flex flex-col flex-grow">
        
        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="px-3 py-1 rounded-full border border-accent-primary/30 text-accent-primary text-[10px] font-bold tracking-widest uppercase bg-accent-primary/5">
            {cert.category}
          </span>
          <span className="px-3 py-1 rounded-full border border-white/10 text-gray-400 text-[10px] font-bold tracking-widest uppercase bg-white/5">
            {cert.date}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-bold text-gray-100 mb-2 leading-snug group-hover:text-accent-primary transition-colors">
          {cert.title}
        </h3>
        
        {/* Organization */}
        <p className="text-gray-400 text-xs sm:text-sm font-bold tracking-wider uppercase mb-4">
          {cert.issuer}
        </p>

        {/* Description */}
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          {cert.description}
        </p>

        {/* Action Button */}
        <div className="mt-auto">
          <a
            href={certificateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2 w-fit px-4 py-2 text-sm group/btn"
          >
            <FiEye className="w-4 h-4" />
            <span>View Certificate</span>
            <FiArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300" />
          </a>
        </div>
      </div>
      </div>
    </motion.div>
  );
};

const Certifications = () => {
  const certs = portfolioData.certifications || [];

  if (certs.length === 0) return null;

  return (
    <section id="certifications" className="min-h-screen flex flex-col justify-center py-12 lg:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-transparent">
      <div className="max-w-[1400px] mx-auto relative z-10">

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
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {certs.map((cert, index) => (
            <CertificationCard key={index} cert={cert} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default memo(Certifications);
