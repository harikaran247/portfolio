const fs = require('fs');

const classStyles = 'px-4 py-2 rounded-full text-sm font-medium bg-accent-primary/10 text-accent-primary border border-accent-primary/20 hover:bg-accent-primary hover:text-white transition-all cursor-default';

// Skills.jsx
if (fs.existsSync('src/components/Skills.jsx')) {
  let content = fs.readFileSync('src/components/Skills.jsx', 'utf8');
  content = content.replace(/className="px-4 py-2 text-sm font-medium text-gray-300 bg-white\/5 border border-white\/10 rounded-full hover:border-accent-primary\/30 hover:bg-accent-primary\/5 transition-all group\/skill cursor-default"/g, 'className="' + classStyles + '"');
  fs.writeFileSync('src/components/Skills.jsx', content, 'utf8');
}

// About.jsx
if (fs.existsSync('src/components/About.jsx')) {
  let content = fs.readFileSync('src/components/About.jsx', 'utf8');
  content = content.replace(/className="px-5 py-2 rounded-xl bg-white\/5 border border-white\/10 hover:border-accent-primary\/40 hover:text-accent-primary hover:bg-accent-primary\/5 transition-all cursor-default hover:shadow-glow-cyan"/g, 'className="' + classStyles + '"');
  fs.writeFileSync('src/components/About.jsx', content, 'utf8');
}

// Projects.jsx
if (fs.existsSync('src/components/Projects.jsx')) {
  let content = fs.readFileSync('src/components/Projects.jsx', 'utf8');
  content = content.replace(/className="px-4 py-1\.5 rounded-full bg-accent-primary\/10 border border-accent-primary\/30 text-accent-primary text-sm hover:-translate-y-0\.5 hover:border-accent-primary\/60 hover:bg-accent-primary\/20 transition-all"/g, 'className="' + classStyles + ' hover:-translate-y-0.5"');
  fs.writeFileSync('src/components/Projects.jsx', content, 'utf8');
}

// Experience.jsx
if (fs.existsSync('src/components/Experience.jsx')) {
  let content = fs.readFileSync('src/components/Experience.jsx', 'utf8');
  // Handle both possible classes in experience
  content = content.replace(/className="px-3 py-1 rounded-full bg-accent-primary\/10 border border-accent-primary\/20 text-accent-primary text-xs font-semibold"/g, 'className="' + classStyles + '"');
  fs.writeFileSync('src/components/Experience.jsx', content, 'utf8');
}

console.log('Updated badge styles to match the new color aesthetic.');
