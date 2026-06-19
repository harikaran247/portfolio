const fs = require('fs');
const d = 'src/components';
const files = fs.readdirSync(d).filter(f => f.endsWith('.jsx'));
for (const f of files) {
  const c = fs.readFileSync(`${d}/${f}`, 'utf8');
  // Look for a block containing h2
  const m = c.match(/(?:<motion\.div[^>]*className="[^"]*text-center[^"]*"[^>]*>)?[\s\S]{0,200}?<(?:motion\.)?h2[^>]*>[\s\S]*?<\/(?:motion\.)?h2>[\s\S]*?(?:<\/motion\.div>)?/);
  if (m) {
    console.log(`\n--- ${f} ---`);
    console.log(m[0].substring(0, 400));
  }
}
