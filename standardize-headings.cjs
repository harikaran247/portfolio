const fs = require('fs');

const createHeader = (title, subtitle) => `
        <motion.div
          className="mt-20 mb-[50px] text-center flex flex-col items-center w-full"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h2 variants={staggerItem} className="text-[32px] md:text-[40px] lg:text-[48px] font-extrabold text-[#FFFFFF] leading-tight tracking-tight mb-[12px]">
            ${title}
          </motion.h2>
          <motion.p variants={staggerItem} className="text-[#94A3B8] text-[18px] max-w-[700px] mx-auto text-center">
            ${subtitle}
          </motion.p>
        </motion.div>
`;

const config = {
  'src/components/About.jsx': {
    title: "About",
    subtitle: "Professional summary and development background",
  },
  'src/components/Skills.jsx': {
    title: "Skills",
    subtitle: "Modern technologies and tools I use to build applications",
  },
  'src/components/Experience.jsx': {
    title: "Experience",
    subtitle: "Professional roles and the impact I've made",
  },
  'src/components/Achievements.jsx': {
    title: "Certifications",
    subtitle: "Professional certifications, internships and achievements",
  },
  'src/components/CodingProfiles.jsx': {
    title: "Coding Profiles",
    subtitle: "Problem solving and competitive programming journey",
  },
  'src/components/Education.jsx': {
    title: "Education",
    subtitle: "Academic qualifications and learning path",
  }
};

Object.keys(config).forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    const { title, subtitle } = config[file];
    const replacement = createHeader(title, subtitle).trim();
    
    // Replace any motion.div that contains the old header
    const regex = /<motion\.div\s+className="(?:mb-16|mb-12)\s+text-center[^>]*>[\s\S]*?<\/motion\.p>\s*<\/motion\.div>|<motion\.div\s+className="(?:mb-16|mb-12)\s+text-center[^>]*>[\s\S]*?<\/motion\.h2>\s*<\/motion\.div>/;
    
    if (regex.test(content)) {
      content = content.replace(regex, replacement);
      fs.writeFileSync(file, content, 'utf8');
      console.log(`Updated ${file}`);
    } else {
      console.log(`Regex not matched for ${file}`);
    }
  }
});
