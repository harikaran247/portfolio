import React, { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import CodingProfiles from "./components/CodingProfiles";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import AllProjectsPage from "./components/AllProjectsPage";
import SideNav from "./components/SideNav";
import SocialRail from "./components/SocialRail";

import ScrollProgress from "./components/ScrollProgress";
import CustomCursor from "./components/CustomCursor";
import useIsMobile from "./hooks/useIsMobile";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentView, setCurrentView] = useState("home");
  const isMobile = useIsMobile();
  
  const sectionRefs = {
    home: useRef(null),
    about: useRef(null),
    skills: useRef(null),
    experience: useRef(null),
    projects: useRef(null),
    certifications: useRef(null),
    codingProfiles: useRef(null),
    education: useRef(null),
    contact: useRef(null),
  };

  const scrollToSection = useCallback((sectionId) => {
    const ref = sectionRefs[sectionId];
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <div className="bg-dark-950 text-gray-100 overflow-x-hidden">
      {isLoading && <LoadingScreen onLoadingComplete={handleLoadingComplete} />}

      <CustomCursor />
      <ScrollProgress />
      {currentView === "home" ? (
        <>
          <SideNav scrollToSection={scrollToSection} />
          <SocialRail scrollToSection={scrollToSection} />
          
          {/* Main content wrapper with padding for side rails on larger screens */}
          <main className="relative z-10 md:pl-48 lg:pr-24 transition-all duration-300">
            <div ref={sectionRefs.home}>
              <Hero scrollToSection={scrollToSection} />
            </div>
            <div ref={sectionRefs.about}>
              <About />
            </div>
            <div ref={sectionRefs.experience}>
              <Experience />
            </div>
            <div ref={sectionRefs.projects}>
              <Projects scrollToSection={scrollToSection} setView={setCurrentView} />
            </div>
            <div ref={sectionRefs.certifications}>
              <Certifications />
            </div>
            <div ref={sectionRefs.skills}>
              <Skills />
            </div>
            <div ref={sectionRefs.codingProfiles}>
              <CodingProfiles />
            </div>
            <div ref={sectionRefs.education}>
              <Education />
            </div>
            <div ref={sectionRefs.contact}>
              <Contact />
            </div>
            <Footer scrollToSection={scrollToSection} />
          </main>
        </>
      ) : (
        <AllProjectsPage setView={setCurrentView} />
      )}
    </div>
  );
}

export default App;
