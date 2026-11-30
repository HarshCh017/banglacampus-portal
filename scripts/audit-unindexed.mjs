import fs from 'fs';

const targets = [
  'colleges/st-thomas-college-of-engineering-and-technology',
  'colleges/heritage-institute-of-technology',
  'courses/me',
  'courses/eee',
  'courses/cse-aiml',
  'courses/cse-ai',
  'courses/cse-cs',
  'placements',
  'compare',
  'resources/iemjee-syllabus-preparation-strategy',
  'guides/wbjee-2026-counselling-dates-schedule'
];

console.log('=== INSPECTING 8 UNINDEXED TARGETS ===\n');

for (const t of targets) {
  const p = `.next/server/app/${t}.html`;
  if (!fs.existsSync(p)) {
    console.log(t, 'FILE NOT FOUND:', p);
    continue;
  }
  const content = fs.readFileSync(p, 'utf8');
  // strip tags to measure visible text length
  const text = content.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
                      .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
                      .replace(/<[^>]+>/g, ' ')
                      .replace(/\s+/g, ' ')
                      .trim();
  const words = text.split(/\s+/).length;
  
  const robotsMatch = content.match(/<meta\s+name="robots"\s+content="([^"]+)"/i);
  const canonicalMatch = content.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
  const descMatch = content.match(/<meta\s+name="description"\s+content="([^"]+)"/i);

  console.log(`PAGE: ${t}`);
  console.log(`  Visible Words: ${words} | Total HTML Size: ${content.length} bytes`);
  console.log(`  Robots: ${robotsMatch ? robotsMatch[1] : 'NOT SET'}`);
  console.log(`  Canonical: ${canonicalMatch ? canonicalMatch[1] : 'NOT SET'}`);
  console.log(`  Title: ${titleMatch ? titleMatch[1] : 'NOT SET'}`);
  console.log(`  Description: ${descMatch ? descMatch[1] : 'NOT SET'}`);
  console.log(`  Sample: ${text.substring(0, 180)}...\n`);
}

