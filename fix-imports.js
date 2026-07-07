const fs = require('fs');
const path = require('path');
const root = path.join(process.cwd(), 'src');
const exts = new Set(['.ts', '.tsx', '.js', '.jsx']);
let modified = 0;
let replacements = 0;
function isQuotedSpecifier(str, quoteChar) {
  return str.startsWith(quoteChar) && str.endsWith(quoteChar);
}
function walk(dir) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, item.name);
    if (item.isDirectory()) {
      walk(fullPath);
      continue;
    }
    if (!exts.has(path.extname(item.name))) continue;
    const text = fs.readFileSync(fullPath, 'utf8');
    const newText = text.replace(/(['"])(@?[^'"\n]+?)@(\d+(?:\.\d+)*(?:[-][^'"\n]*)?)\1/g, (match, quote, pkg, version) => {
      if (pkg.includes('://')) return match;
      replacements++;
      return `${quote}${pkg}${quote}`;
    });
    if (newText !== text) {
      fs.writeFileSync(fullPath, newText, 'utf8');
      modified++;
      console.log('updated', fullPath);
    }
  }
}
walk(root);
console.log(`files modified: ${modified}, replacements: ${replacements}`);
