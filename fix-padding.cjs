const fs = require('fs');
const files = ['About.jsx','Skills.jsx','Experience.jsx','Achievements.jsx','CodingProfiles.jsx','Education.jsx','Contact.jsx','Projects.jsx','Certifications.jsx'];
files.forEach(f => {
  const path = 'src/components/' + f;
  if(fs.existsSync(path)) {
    let c = fs.readFileSync(path, 'utf8');
    c = c.replace(/className="py-20 /g, 'className="py-12 lg:py-16 ');
    fs.writeFileSync(path, c);
    console.log('Fixed padding for ' + f);
  }
});
