const fs = require('fs');

const replacementTemplate = (title, subtitle) => `
        <motion.div
          className="mb-16 text-center flex flex-col items-center"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h2 variants={staggerItem} className="text-[32px] md:text-[40px] lg:text-[48px] font-extrabold text-[#F8FAFC] leading-tight tracking-tight mb-4">
            ${title}
          </motion.h2>
          <motion.p variants={staggerItem} className="text-[#94A3B8] text-[18px] max-w-[700px] mx-auto">
            ${subtitle}
          </motion.p>
        </motion.div>
`;

const config = {
  'src/components/About.jsx': {
    title: "About",
    subtitle: "Professional summary and development background",
    regex: /<motion\.div\s+className="mb-16 text-center flex flex-col items-center"[\s\S]*?<\/motion\.h2>\s*<\/motion\.div>/
  },
  'src/components/Skills.jsx': {
    title: "Skills",
    subtitle: "Modern technologies and tools I use to build applications",
    regex: /<motion\.div\s+className="mb-16 text-center"[\s\S]*?<\/motion\.p>\s*<\/motion\.div>/
  },
  'src/components/Experience.jsx': {
    title: "Experience",
    subtitle: "Professional roles and the impact I've made",
    regex: /<motion\.div\s+className="mb-16 text-center"[\s\S]*?<\/motion\.p>\s*<\/motion\.div>/
  },
  'src/components/Projects.jsx': {
    title: "Projects",
    subtitle: "Selected projects showcasing my development experience",
    regex: /<motion\.div\s+className="mb-16 text-center flex flex-col items-center"[\s\S]*?<\/motion\.h2>\s*<\/motion\.div>/
  },
  'src/components/Achievements.jsx': {
    title: "Certifications",
    subtitle: "Professional certifications and technical achievements",
    regex: /<motion\.div\s+className="mb-16 text-center"[\s\S]*?<\/motion\.h2>\s*<\/motion\.div>/
  },
  'src/components/CodingProfiles.jsx': {
    title: "Coding Profiles",
    subtitle: "Competitive programming and problem-solving journey",
    regex: /<motion\.div\s+className="mb-12 text-center"[\s\S]*?<\/motion\.p>\s*<\/motion\.div>/
  },
  'src/components/Education.jsx': {
    title: "Education",
    subtitle: "Academic background and qualifications",
    regex: /<motion\.div\s+className="mb-12 text-center"[\s\S]*?<\/motion\.h2>\s*<\/motion\.div>/
  },
  'src/components/Contact.jsx': {
    title: "Contact",
    subtitle: "Let's build something together",
    regex: /<h2 className="text-4xl sm:text-5xl font-bold text-white[^>]*>\s*Let's Connect\s*<\/h2>\s*<p className="text-gray-400 mt-4 text-lg">[\s\S]*?<\/p>/
  }
};

const contactReplacement = `
            <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-extrabold text-[#F8FAFC] leading-tight tracking-tight mb-4 text-center">
              Contact
            </h2>
            <p className="text-[#94A3B8] text-[18px] max-w-[700px] text-center mx-auto mb-16">
              Let's build something together
            </p>
`;

Object.keys(config).forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    const { title, subtitle, regex } = config[file];
    const replacement = file.includes('Contact.jsx') ? contactReplacement : replacementTemplate(title, subtitle).trim();
    
    if (regex.test(content)) {
      content = content.replace(regex, replacement);
      fs.writeFileSync(file, content, 'utf8');
      console.log(`Updated ${file}`);
    } else {
      console.log(`Regex not matched for ${file}`);
    }
  }
});
