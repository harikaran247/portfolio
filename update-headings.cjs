const fs = require('fs');
const p = require('path');

function processFile(file) {
    let c = fs.readFileSync(file, 'utf8');
    const regex = /(<(?:motion\.)?h2[^>]*className="([^"]*text-4xl[^"]*)"[^>]*>)([\s\S]*?)(<\/(?:motion\.)?h2>)/g;
    let modified = false;
    c = c.replace(regex, (m, p1, p2, p3, p4) => {
        modified = true;
        let newClass = p2.replace(/text-gray-\d+/g, '').replace(/gradient-text/g, '').trim();
        if (!newClass.includes('border-accent-primary')) {
            newClass += ' text-white border-b-4 border-accent-primary pb-2 inline-block';
        }
        return p1.replace(p2, newClass) + p3 + p4;
    });
    if (modified) {
        fs.writeFileSync(file, c);
        console.log("Modified", file);
    }
}

const dir = 'src/components';
fs.readdirSync(dir).forEach(f => {
    if (f.endsWith('.jsx')) processFile(p.join(dir, f));
});
