import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Function to remove version numbers from imports
function removeVersionFromImports(content) {
  // Match imports with @version pattern and remove the version
  return content.replace(/from\s+["']([^"']+)@[\d.]+["']/g, "from '$1'");
}

// Function to process a file
function processFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const updatedContent = removeVersionFromImports(content);
    
    if (content !== updatedContent) {
      fs.writeFileSync(filePath, updatedContent, 'utf8');
      console.log(`Updated: ${filePath}`);
      return true;
    }
    return false;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return false;
  }
}

// Function to walk through directories
function walkDirectory(dirPath, excludeDirs = ['node_modules', '.git', 'dist', 'build']) {
  const items = fs.readdirSync(dirPath);
  let filesUpdated = 0;
  
  for (const item of items) {
    const fullPath = path.join(dirPath, item);
    
    try {
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory() && !item.startsWith('.') && !excludeDirs.includes(item)) {
        filesUpdated += walkDirectory(fullPath, excludeDirs);
      } else if (stat.isFile() && (item.endsWith('.tsx') || item.endsWith('.ts'))) {
        if (processFile(fullPath)) {
          filesUpdated++;
        }
      }
    } catch (error) {
      console.error(`Error accessing ${fullPath}:`, error.message);
    }
  }
  
  return filesUpdated;
}

// Start processing from current directory
console.log('Fixing versioned imports...');
const filesUpdated = walkDirectory(__dirname);
console.log(`Done! Updated ${filesUpdated} files.`);