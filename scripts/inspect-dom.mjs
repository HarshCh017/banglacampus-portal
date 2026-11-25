import fs from 'fs';

const html = fs.readFileSync('.next/server/app/index.html', 'utf8');

// Parse DOM tree depth and elements
let totalElements = 0;
let maxDepth = 0;
let maxChildren = 0;

// Simple tag stack analysis
const tagRegex = /<\/?([a-zA-Z0-9:-]+)(\s+[^>]*)?\/?>/g;
let match;
let depth = 0;
const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

const sectionCounts = {};
let currentSection = 'header/nav';

while ((match = tagRegex.exec(html)) !== null) {
  const fullTag = match[0];
  const tagName = match[1].toLowerCase();
  const isClosing = fullTag.startsWith('</');
  const isSelfClosing = fullTag.endsWith('/>') || voidTags.has(tagName);

  if (tagName === 'section' && !isClosing) {
    const idMatch = fullTag.match(/id=["']([^"']+)["']/);
    currentSection = idMatch ? idMatch[1] : `section-${Object.keys(sectionCounts).length + 1}`;
    sectionCounts[currentSection] = 0;
  }

  if (tagName === 'footer' && !isClosing) {
    currentSection = 'footer';
    sectionCounts[currentSection] = 0;
  }

  if (!isClosing) {
    totalElements++;
    sectionCounts[currentSection] = (sectionCounts[currentSection] || 0) + 1;
    depth++;
    if (depth > maxDepth) maxDepth = depth;
    if (isSelfClosing) {
      depth--;
    }
  } else {
    depth--;
  }
}

console.log('Total Elements:', totalElements);
console.log('Max Depth:', maxDepth);
console.log('Section breakdown:');
for (const [sec, count] of Object.entries(sectionCounts)) {
  console.log(`  - ${sec}: ${count} elements`);
}
