const fs = require('fs');

const createHeader = (title, subtitle) => `
        <motion.div
          className="mt-20 mb-[50px] text-center flex flex-col items-center w-full"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h2 variants={staggerItem} className="text-[32px] md:text-[40px] lg:text-[48px] font-extrabold text-[#FFFFFF] leading-tight tracking-tight mb-3">
            ${title}
          </motion.h2>
          <motion.div variants={staggerItem} className="w-16 h-1.5 bg-accent-primary rounded-full shadow-glow-cyan mb-4"></motion.div>
          <motion.p variants={staggerItem} className="text-[#94A3B8] text-[18px] max-w-[700px] mx-auto text-center">
            ${subtitle}
          </motion.p>
        </motion.div>
`;

const config = {
  'src/components/About.jsx': {
    title: "About Me",
    subtitle: "Professional summary and development background",
  },
  'src/components/Skills.jsx': {
    title: "Technical Skills",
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
  },
  'src/components/Contact.jsx': {
    title: "Contact",
    subtitle: "Let's connect and build something together",
  },
  'src/components/Projects.jsx': {
    title: "Projects",
    subtitle: "Featured projects and practical implementations",
  },
  'src/components/Certifications.jsx': {
    title: "Certifications",
    subtitle: "Professional certifications, internships and achievements",
  }
};

Object.keys(config).forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    const { title, subtitle } = config[file];
    const replacement = createHeader(title, subtitle).trim();
    
    // Replace the old standard block
    const regex = /<motion\.div\s+className="mt-20 mb-\[50px\] text-center flex flex-col items-center w-full"[\s\S]*?<\/motion\.p>\s*<\/motion\.div>/;
    
    if (regex.test(content)) {
      content = content.replace(regex, replacement);
      fs.writeFileSync(file, content, 'utf8');
      console.log(`Updated ${file}`);
    } else {
      console.log(`Regex not matched for ${file}`);
    }
  }
});

// Update Navbar
if (fs.existsSync('src/components/Navbar.jsx')) {
  let content = fs.readFileSync('src/components/Navbar.jsx', 'utf8');
  // Reorder navigation items
  const newNavItems = '  const navItems = [\n' +
    '    { label: "Home", id: "home" },\n' +
    '    { label: "About", id: "about" },\n' +
    '    { label: "Experience", id: "experience" },\n' +
    '    { label: "Projects", id: "projects" },\n' +
    '    { label: "Skills", id: "skills" },\n' +
    '    { label: "Certifications", id: "certifications" },\n' +
    '    { label: "Coding Profiles", id: "codingProfiles" },\n' +
    '    { label: "Education", id: "education" },\n' +
    '    { label: "Contact", id: "contact" },\n' +
    '  ];';
  
  content = content.replace(/const navItems = \[[\s\S]*?\];/, newNavItems);
  fs.writeFileSync('src/components/Navbar.jsx', content, 'utf8');
  console.log('Updated Navbar.jsx');
}
