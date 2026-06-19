const fs = require('fs');

const files = ['About.jsx','Skills.jsx','Experience.jsx','Achievements.jsx','CodingProfiles.jsx','Education.jsx','Contact.jsx','Projects.jsx','Certifications.jsx'];

files.forEach(f => {
  const path = 'src/components/' + f;
  if(fs.existsSync(path)) {
    let content = fs.readFileSync(path, 'utf8');
    // The previous script injected: className="w-[80px] h-[5px] rounded-full bg-[#06B6D4] mt-3 mx-auto origin-center"
    if(content.includes('mt-3 mx-auto origin-center')) {
      content = content.replace(/mt-3 mx-auto origin-center/g, 'mt-1 mx-auto origin-center');
      fs.writeFileSync(path, content, 'utf8');
      console.log('Updated underline spacing for ' + f);
    }
  }
});
