// Folder tidier: sorts files into subfolders by type.
// Run with:  node tidy.js "path/to/folder"           (dry run: shows the plan, changes nothing)
//            node tidy.js "path/to/folder" --for-real (actually moves the files)
const fs = require("node:fs");
const path = require("node:path");

const folder = process.argv[2];
const forReal = process.argv.includes("--for-real");

const groups = {
  Images: [".jpg", ".jpeg", ".png", ".gif", ".heic", ".webp"],
  Documents: [".pdf", ".docx", ".doc", ".txt", ".xlsx", ".pptx", ".csv"],
  Audio: [".mp3", ".wav", ".m4a"],
  Video: [".mp4", ".mov"],
  Archives: [".zip", ".rar", ".7z"]
};

// Works out which group a file belongs to, or "Other"
function groupFor(fileName) {
  const extension = path.extname(fileName).toLowerCase();
  for (const [groupName, extensions] of Object.entries(groups)) {
    if (extensions.includes(extension)) {
      return groupName;
    }
  }
  return "Other";
}

if (!folder || !fs.existsSync(folder) || !fs.statSync(folder).isDirectory()) {
  console.log("Please give me a folder that exists, e.g.  node tidy.js \"C:/Users/you/Desktop/test-folder\"");
  process.exit(1);
}

console.log(forReal ? "MOVING FILES FOR REAL" : "DRY RUN: nothing will be moved");
let count = 0;
for (const fileName of fs.readdirSync(folder)) {
  const fullPath = path.join(folder, fileName);
  if (!fs.statSync(fullPath).isFile() || fileName.startsWith(".")) {
    continue; // skip folders and hidden files
  }
  const target = path.join(folder, groupFor(fileName));
  const destination = path.join(target, fileName);
  if (fs.existsSync(destination)) {
    console.log(`SKIP  ${fileName} (already exists in ${groupFor(fileName)})`);
    continue; // never overwrite anything
  }
  console.log(`${fileName}  ->  ${groupFor(fileName)}/`);
  count = count + 1;
  if (forReal) {
    fs.mkdirSync(target, { recursive: true });
    fs.renameSync(fullPath, destination);
  }
}
console.log(`${count} file(s) ${forReal ? "moved" : "would be moved"}.`);
