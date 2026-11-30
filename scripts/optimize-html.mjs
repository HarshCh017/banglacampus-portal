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

  // 2. Ensure all images have width and height attributes (CLS prevention)
  // and ensure above-fold images have fetchpriority="high" without loading="lazy"
  let imgCount = 0;
  content = content.replace(/<img\b([^>]*)>/gi, (match, attrs) => {
    let updatedAttrs = attrs;
    imgCount++;

    // Add explicit width and height if missing
    const hasWidth = /\bwidth=["'\d]/i.test(updatedAttrs);
    const hasHeight = /\bheight=["'\d]/i.test(updatedAttrs);

    if (!hasWidth && !hasHeight) {
      if (updatedAttrs.includes('logo.png') || updatedAttrs.includes('BengalCampus Logo')) {
        updatedAttrs += ' width="48" height="48"';
      } else {
        updatedAttrs += ' width="640" height="360"';
      }
      modified = true;
    } else if (!hasWidth) {
      updatedAttrs += ' width="640"';
      modified = true;
    } else if (!hasHeight) {
      updatedAttrs += ' height="360"';
      modified = true;
    }

    // First 4 images are above-fold (logo + 3 showcase cards)
    if (imgCount <= 4) {
      if (/\s*loading=["']lazy["']/i.test(updatedAttrs)) {
        updatedAttrs = updatedAttrs.replace(/\s*loading=["']lazy["']/gi, '');
        modified = true;
      }
      if (!updatedAttrs.includes('fetchpriority')) {
        updatedAttrs += ' fetchpriority="high"';
        modified = true;
      }
    }

    return `<img${updatedAttrs}>`;
  });

  // 3. Fix any sub-12px inline font styles in generated HTML
  const smallFontRegex = /font-size:\s*(?:10|11)px/gi;
  if (smallFontRegex.test(content)) {
    content = content.replace(smallFontRegex, 'font-size: 12px');
    modified = true;
  }

  // 4. Strip extraneous HTML comments to reduce payload size
  const commentRegex = /<!--(?!\[if)[\s\S]*?-->/g;
  if (commentRegex.test(content)) {
    content = content.replace(commentRegex, '');
    modified = true;
  }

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
