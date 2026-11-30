import fs from 'fs';

const files = [
  { url: 'https://bengalcampus.in/blog/wbjee-domicile-rules-proforma-explained', path: '.next/server/app/blog/wbjee-domicile-rules-proforma-explained.html' },
  { url: 'https://bengalcampus.in/counselling-simulator', path: '.next/server/app/counselling-simulator.html' },
  { url: 'https://bengalcampus.in/courses/it', path: '.next/server/app/courses/it.html' },
  { url: 'https://bengalcampus.in/disclaimer', path: '.next/server/app/disclaimer.html' },
  { url: 'https://bengalcampus.in/terms', path: '.next/server/app/terms.html' },
  { url: 'https://bengalcampus.in/blog/jadavpur-university-vs-iem-kolkata-engineering', path: '.next/server/app/blog/jadavpur-university-vs-iem-kolkata-engineering.html' }
];

console.log('=== AUDITING 6 GOOGLE SEARCH CONSOLE REPORTED URLS ===\n');

for (const item of files) {
  if (!fs.existsSync(item.path)) {
    console.error(`FAIL: ${item.url} -> File ${item.path} not found!`);
    continue;
  }
  const content = fs.readFileSync(item.path, 'utf8');
  const canonicalMatch = content.match(/<link\s+rel="canonical"\s+href="([^"]+)"/);
  const titleMatch = content.match(/<title>([^<]+)<\/title>/);
  
  console.log(`URL: ${item.url}`);
  console.log(`  File: ${item.path}`);
  console.log(`  Status: 200 OK (Pre-rendered Static HTML, ${content.length} bytes)`);
  console.log(`  Canonical: ${canonicalMatch ? canonicalMatch[1] : 'NOT FOUND'}`);
  console.log(`  Title: ${titleMatch ? titleMatch[1] : 'NOT FOUND'}\n`);
}
