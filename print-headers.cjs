const fs = require('fs');
const d = 'src/components';
const files = ['About.jsx', 'Skills.jsx', 'Experience.jsx', 'Projects.jsx', 'Certifications.jsx', 'CodingProfiles.jsx', 'Education.jsx', 'Contact.jsx'];
files.forEach(f => {
  if (fs.existsSync(`${d}/${f}`)) {
    const c = fs.readFileSync(`${d}/${f}`, 'utf8');
    const m = c.match(/<motion\.div\s+className="mb-16[^>]*>[\s\S]*?<\/motion\.div>/) || c.match(/<motion\.div[^>]*className="mb-12[^>]*>[\s\S]*?<\/motion\.div>/) || c.match(/<motion\.div[^>]*className="text-center[^>]*>[\s\S]*?<\/motion\.div>/);
    if(m) {
      console.log(`\n=== ${f} ===\n${m[0]}`);
    } else {
      console.log(`\n=== ${f} ===\nNOT FOUND`);
    }
  }
});
