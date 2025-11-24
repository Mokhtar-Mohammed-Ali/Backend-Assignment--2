/*#############  PART 1 ################ */
/*1-
Write a function that logs the current file path and directory. (0.5 Grade)
• Output Example:{File:“/home/user/project/index.js”, Dir:“/home/user/project”}
*/

const path = require("node:path");
const fs = require("node:fs");
const EventEmitter = require("node:events");
const os = require("node:os");

function CurrenPathes() {
  const currentFile = __filename;
  const currentDir = __dirname;

  console.log({
    File: currentFile,
    Dir: currentDir,
  });
}

CurrenPathes();

/*
2. Write a function that takes a file path and returns its file name. (0.5 Grade)
• Input Example: /user/files/report.pdf
• Output Example:"report.pdf"
*/

function getFileName(fileName) {
  return path.basename(fileName);
}
console.log(getFileName("/user/files/report.pdf"));

/*
3. Write a function that builds a path from an object (0.5 Grade)
• Input Example: { dir: "/folder", name: "app", ext: ".js"}
• Output Example: “/folder/app.js”
*/

function buildPath(obj) {
  return path.format({
    dir: obj.dir,
    name: obj.name,
    ext: obj.ext,
  });
}

console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));

/*
4. Write a function that returns the file extension from a given file path. (0.5 Grade)
• Input Example: /docs/readme.md"
• Output Example: “.md”
*/
function getExtension(filePath) {
  return path.extname(filePath);
}

console.log(getExtension("/folder/readme.md"));
/*
5. Write a function that parses a given path and returns its name and ext. (0.5 Grade)
• Input Example: /home/app/main.js
• Output Example: { Name: “main”, Ext: “.js” }
*/
function parsePath(filePath) {
  const parsed = path.parse(filePath);

  return {
    Name: parsed.name,
    Ext: parsed.ext,
  };
}

console.log(parsePath("/app/main.js"));
/*
6. Write a function that checks whether a given path is absolute. (0.5 Grade)
• Input Example: /home/user/file.txt
• Output Example: true
*/

function isAbsolutePath(p) {
  return path.isAbsolute(p);
}

console.log(isAbsolutePath("/home/user/file.txt"));
/*
7. Write a function that joins multiple segments (0.5 Grade)
• Input:"src","components", "App.js"
• Output Example: src/components/App.js
*/
function joinSegments(...segments) {
  return path.join(...segments);
}

console.log(joinSegments("src", "components", "App.js"));
/*
8. Write a function that resolves a relative path to an absolute one. (0.5 Grade)
• Input Example: ./index.js
• Output Example: /home/user/project/src/index.js
*/
function resolveToAbsolute(relativePath) {
  return path.resolve(relativePath);
}

console.log(resolveToAbsolute("../index.js"));
/*
9. Write a function that joins two paths. (0.5 Grade)
• Input Example: /folder1, folder2/file.txt
• Output Example: /folder1/folder2/file.txt
*/
function joinTwoPaths(path1, path2) {
  return path.join(path1, path2);
}

console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
/*
10. Write a function that deletes a file asynchronously. (0.5 Grade)
• Input Example: /path/to/file.txt
• Output Example: The file.txt is deleted.
*/ 


function deleteFileAsync(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.error("Error deleting the file:", err.message);
      return;
    }
    console.log(`The ${path.basename(filePath)} is deleted.`);
  });
}


deleteFileAsync("./path/to/file.txt");
/*
11. Write a function that creates a folder synchronously. (1 Grade)
• Output Example: “Success”
*/ 
function createFolderSync(folderName) {
  try {
    const folderPath = path.join(__dirname, folderName);
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath);
      console.log("Success");
    } else {
      console.log("Folder already exists");
    }
  } catch (err) {
    console.error("Error creating folder:", err.message);
  }
}


createFolderSync("NewFolder");

/*
12. Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade)
• Output Example: Welcome event triggered!
*/ 

const emitter = new EventEmitter();
emitter.on("start", () => {
  console.log("Welcome event triggered!");
});
emitter.emit("start");

/*
13. Emit a custom "login" event with a username parameter. (0.5 Grade)
• Input Example:"Ahmed"
• Output Example: “User logged in: Ahmed”
*/ 

emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

emitter.emit("login", "Ahmed");

/*
14. Read a file synchronously and log its contents. (1 Grade)
• Input Example:"./notes.txt"
• Output Example: the file content => “This is a note.”
*/ 

function readFileSyncAndLog(filePath) {
  try {
    const fullPath = path.join(__dirname, filePath);
    const data = fs.readFileSync(fullPath, "utf8");
    console.log("the file content is ", data);
  } catch (err) {
    console.error("Error reading file:", err.message);
  }
}


readFileSyncAndLog("./notes.txt");

/*
15. Write asynchronously to a file. (1 Grade)
• Input: path:"./async.txt", content:"Async save"
*/ 

function writeFileAsync(filePath, content) {
  const fullPath = path.join(__dirname, filePath);

  fs.writeFile(fullPath, content, "utf8", (err) => {
    if (err) {
      console.error("Error writing file:", err.message);
      return;
    }
    console.log(`Content written successfully to ${filePath}`);
  });
}


writeFileAsync("./async.txt", "Async save");
/*
16. Check if a directory exists. (0.5 Grade)
• Input Example: "./notes.txt"
• Output Example: true
*/ 


function pathExists(p) {
  const fullPath = path.join(__dirname, p);
  return fs.existsSync(fullPath);
}


console.log(pathExists("./notes.txt")); 
/*
17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
• Output Example: {Platform: “win32”, Arch: “x64”}
*/ 


function getOSInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}

console.log(getOSInfo());