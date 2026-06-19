import React from 'react';
import { 
  SiReact, SiMongodb, SiExpress, SiNodedotjs, 
  SiTailwindcss, SiFlutter, SiFirebase, SiJavascript, 
  SiHtml5, SiCss, SiSpringboot, SiDjango, SiPython, 
  SiCplusplus, SiC, SiMysql, SiPostman, SiDocker, 
  SiCanva, SiIntellijidea, SiGit 
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { FiCode } from 'react-icons/fi';

const iconMap = {
  "React.js": SiReact,
  "MongoDB": SiMongodb,
  "Express.js": SiExpress,
  "Node.js": SiNodedotjs,
  "Tailwind CSS": SiTailwindcss,
  "Flutter": SiFlutter,
  "Firebase": SiFirebase,
  "JavaScript": SiJavascript,
  "HTML5": SiHtml5,
  "CSS3": SiCss,
  "Spring Boot": SiSpringboot,
  "Django": SiDjango,
  "Python": SiPython,
  "C++": SiCplusplus,
  "C": SiC,
  "MySQL": SiMysql,
  "Postman": SiPostman,
  "Docker": SiDocker,
  "Canva": SiCanva,
  "IntelliJ IDEA": SiIntellijidea,
  "Git": SiGit,
  "Java": FaJava
};

const TechIcon = ({ tech, className = "w-4 h-4" }) => {
  const IconComponent = iconMap[tech] || FiCode;
  return <IconComponent className={className} />;
};

export default TechIcon;
