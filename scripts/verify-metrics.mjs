import fs from 'fs';
import path from 'path';

const htmlPath = path.join(process.cwd(), '.next', 'server', 'app', 'index.html');
if (!fs.existsSync(htmlPath)) {
  console.error('index.html not found');
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, 'utf8');

// 1. Image Dimensions check
const imgMatches = html.match(/<img\b[^>]*>/gi) || [];
console.log('=== 1. IMAGE DIMENSIONS ===');
console.log('Total <img> tags:', imgMatches.length);
let missingDims = 0;
imgMatches.forEach((img, i) => {
  const hasWidth = /\bwidth=[\"'\d]/i.test(img);
  const hasHeight = /\bheight=[\"'\d]/i.test(img);
  if (!hasWidth || !hasHeight) {
    missingDims++;
    console.log(`Missing width/height [${i}]:`, img.slice(0, 100));
  }
});
console.log('Total missing width or height:', missingDims);

// 2. Mobile Font Size check
console.log('\n=== 2. MOBILE FONT SIZE ===');
const sub12Matches = html.match(/(?:font-size:\s*1[01]px|text-\[(?:10|11)px\])/gi) || [];
console.log('Occurrences of sub-12px styles in HTML:', sub12Matches.length);
if (sub12Matches.length > 0) {
  console.log('Found:', sub12Matches);
}

// 3. Form Inputs & Labels check
console.log('\n=== 3. FORM INPUTS & LABELS ===');
const inputMatches = html.match(/<(?:input|select|textarea)\b[^>]*>/gi) || [];
console.log('Total form controls on homepage:', inputMatches.length);
inputMatches.forEach((ctrl, i) => {
  const typeMatch = ctrl.match(/type=[\"']([^\"']+)[\"']/i);
  const type = typeMatch ? typeMatch[1] : (ctrl.startsWith('<select') ? 'select' : 'text');
  const idMatch = ctrl.match(/id=[\"']([^\"']+)[\"']/i);
  const ariaLabelMatch = ctrl.match(/aria-label=[\"']([^\"']+)[\"']/i);
  const nameMatch = ctrl.match(/name=[\"']([^\"']+)[\"']/i);
  console.log(`Control [${i}]: type=${type}, id=${idMatch ? idMatch[1] : 'NONE'}, aria-label=${ariaLabelMatch ? ariaLabelMatch[1] : 'NONE'}`);
});

// 4. Text to HTML Ratio
console.log('\n=== 4. TEXT TO HTML RATIO ===');
const strippedText = html
  .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
  .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&[a-z#0-9]+;/gi, ' ')
  .replace(/\s+/g, ' ')
  .trim();

const textBytes = Buffer.byteLength(strippedText, 'utf8');
const htmlBytes = Buffer.byteLength(html, 'utf8');
const ratio = ((textBytes / htmlBytes) * 100).toFixed(2);
console.log('Visible Text Bytes:', textBytes);
console.log('Total HTML Bytes:', htmlBytes);
console.log('Text-to-HTML Ratio:', ratio + '%');
