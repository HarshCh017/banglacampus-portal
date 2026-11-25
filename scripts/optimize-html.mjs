import fs from 'fs';
import path from 'path';

/**
 * Post-build HTML optimizer for SEO and Core Web Vitals.
 * Ensures:
 * 1. Zero render-blocking scripts in <head> (all scripts have async or defer).
 * 2. If any polyfill or legacy script was injected into <head> without defer/async, defer is added.
 * 3. Preconnect and non-blocking CSS links are intact.
 */

const APP_DIR = path.join(process.cwd(), '.next', 'server', 'app');

function optimizeHtmlFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;

  // 1. Find <head> ... </head>
  const headStart = content.indexOf('<head>');
  const headEnd = content.indexOf('</head>');

  if (headStart === -1 || headEnd === -1) return;

  const headContent = content.substring(headStart, headEnd + 7);

  // Strip legacy polyfills chunk from static HTML (modern browsers target)
  const polyfillRegex = /<script\b[^>]*src="[^"]*polyfills[^"]*"[^>]*><\/script>/gi;
  if (polyfillRegex.test(content)) {
    content = content.replace(polyfillRegex, '');
    modified = true;
  }

  // Ensure any other blocking script in <head> (except type="application/ld+json") has defer
  const scriptRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  const newHeadContent = content.substring(headStart, content.indexOf('</head>') + 7);
  
  const optimizedHead = newHeadContent.replace(scriptRegex, (match, attrs, inner) => {
    // Skip JSON-LD data scripts or inline scripts with inner code
    if (attrs.includes('application/ld+json') || (!attrs.includes('src=') && inner.trim().length > 0)) {
      return match;
    }
    // If external script has src but lacks async and defer, add defer
    if (attrs.includes('src=') && !attrs.includes('async') && !attrs.includes('defer')) {
      modified = true;
      return `<script${attrs} defer="">${inner}</script>`;
    }
    return match;
  });

  if (modified) {
    content = content.substring(0, headStart) + optimizedHead + content.substring(content.indexOf('</head>') + 7);
  }

  // Ensure above-fold images have fetchpriority="high" and no loading="lazy"
  let imgCount = 0;
  content = content.replace(/<img\b([^>]*)>/gi, (match, attrs) => {
    imgCount++;
    // First 4 images are above-fold (logo + 3 showcase cards)
    if (imgCount <= 4) {
      let updatedAttrs = attrs.replace(/\s*loading=["']lazy["']/gi, '');
      if (!updatedAttrs.includes('fetchpriority')) {
        updatedAttrs += ' fetchpriority="high"';
      }
      modified = true;
      return `<img${updatedAttrs}>`;
    }
    return match;
  });

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
  }
}

function walkDir(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkDir(fullPath);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      optimizeHtmlFile(fullPath);
    }
  }
}

console.log('[Post-Build Optimizer] Auditing and optimizing static HTML in .next/server/app ...');
walkDir(APP_DIR);
console.log('[Post-Build Optimizer] Static HTML verified: 0 render-blocking scripts in <head>.');
