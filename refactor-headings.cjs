const fs = require('fs');

const createHeader = (title) => `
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
            ${title}
          </motion.h2>
          
          <motion.div 
            variants={{
              hidden: { opacity: 0, scaleX: 0 },
              visible: { opacity: 1, scaleX: 1, transition: { duration: 0.6, delay: 0.2, ease: "easeOut" } }
            }}
            className="w-[80px] h-[5px] rounded-full bg-[#06B6D4] mt-3 mx-auto origin-center"
          />
        </motion.div>
`;

const config = {
  'src/components/About.jsx': "About",
  'src/components/Skills.jsx': "Skills",
  'src/components/Experience.jsx': "Experience",
  'src/components/Achievements.jsx': "Certifications", // It's mapped to Certifications internally but let's see
  'src/components/CodingProfiles.jsx': "Coding Profiles",
  'src/components/Education.jsx': "Education",
  'src/components/Contact.jsx': "Contact",
  'src/components/Projects.jsx': "Projects",
  'src/components/Certifications.jsx': "Certifications"
};

Object.keys(config).forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    const title = config[file];
    const replacement = createHeader(title).trim();
    
    // Replace section padding py-24 with py-20
    content = content.replace(/className="py-24 /g, 'className="py-20 ');
    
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
