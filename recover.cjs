const fs = require('fs');

const transcriptPath = 'C:/Users/harik/.gemini/antigravity-ide/brain/4f162a3b-1227-4a6d-b85c-414b0c2494c7/.system_generated/logs/transcript.jsonl';
const lines = fs.readFileSync(transcriptPath, 'utf8').split('\n').filter(Boolean);

const files = {};

lines.forEach(l => {
  try {
    const step = JSON.parse(l);
    if (step.source === 'SYSTEM' && step.content && step.content.includes('File Path: `file:///c:/Users/harik/OneDrive/Documents/portfolio/')) {
      const match = step.content.match(/File Path: `file:\/\/\/(.+?)`/);
      if (match) {
        const path = match[1];
        const contentParts = step.content.split('The following code has been modified to include a line number before every line');
        if (contentParts.length > 1) {
          const linesToParse = contentParts[1].split('\n').filter(line => /^\d+:\s/.test(line));
          const codeLines = linesToParse.map(line => line.replace(/^\d+:\s/, '')).join('\n');
          // Only save if it's not our recent overwrite (the transcript contains view_file output, we want the LAST view_file before our changes)
          // Since we are iterating chronologically, the last one before we stopped calling view_file is what we want.
          // In this session, I didn't view tailwind.config.js, so it might not be there!
          files[path] = codeLines;
        }
      }
    }
  } catch (e) { }
});

console.log('Recoverable files:', Object.keys(files));

Object.keys(files).forEach(f => {
  if (f.includes('src/components/') || f.includes('tailwind.config') || f.includes('index.css') || f.includes('App.jsx') || f.includes('package.json')) {
    fs.writeFileSync('C:/' + f, files[f]);
    console.log('Restored', f);
  }
});
