# Node.js Assignment – C45 Saturday 10AM-4PM

## Description

This repository contains solutions for the Node.js assignment, covering basic file system operations, path manipulations, event handling, and OS info retrieval. A bonus problem from LeetCode is also included.

---

## Assignment Tasks

### 1. Log current file path and directory

```js
// Logs the full path and directory of the current file
logPaths();
```

### 2. Get file name from a path

```js
getFileName("/user/files/report.pdf"); // Output: "report.pdf"
```

### 3. Build path from object

```js
buildPath({ dir: "/folder", name: "app", ext: ".js" }); // Output: "/folder/app.js"
```

### 4. Get file extension

```js
getExtension("/docs/readme.md"); // Output: ".md"
```

### 5. Parse path to get name and extension

```js
parsePath("/home/app/main.js"); // Output: { Name: "main", Ext: ".js" }
```

### 6. Check if path is absolute

```js
isAbsolutePath("/home/user/file.txt"); // Output: true
```

### 7. Join multiple segments

```js
joinSegments("src", "components", "App.js"); // Output: "src/components/App.js"
```

### 8. Resolve relative path to absolute

```js
resolveToAbsolute("./index.js"); // Output: /home/user/project/src/index.js
```

### 9. Join two paths

```js
joinTwoPaths("/folder1", "folder2/file.txt"); // Output: "/folder1/folder2/file.txt"
```

### 10. Delete a file asynchronously

```js
deleteFileAsync("/path/to/file.txt"); // Output: The file.txt is deleted.
```

### 11. Create a folder synchronously

```js
createFolderSync("NewFolder"); // Output: "Success"
```

### 12. Event emitter for "start" event

```js
emitter.on("start", () => console.log("Welcome event triggered!"));
emitter.emit("start");
```

### 13. Emit a custom "login" event with username

```js
emitter.emit("login", "Ahmed"); // Output: "User logged in: Ahmed"
```

### 14. Read a file synchronously

```js
readFileSyncAndLog("./notes.txt"); // Output: the file content => "This is a note."
```

### 15. Write asynchronously to a file

```js
writeFileAsync("./async.txt", "Async save"); // Output: Content written successfully to ./async.txt
```

### 16. Check if a directory exists

```js
pathExists("./notes.txt"); // Output: true
```

### 17. Get OS platform and CPU architecture

```js
getOSInfo(); // Output: { Platform: "win32", Arch: "x64" }
```

---

## Bonus Problem

**Problem:** Kth Missing Positive Number
**File:** `bonus.js`
**Example Usage:**

```js
findKthPositive([2, 3, 4, 7, 11], 5); // Output: 9
```

---

## How to Run

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Navigate to the assignment folder:

```bash
cd assignment-folder
```

3. Run any JS file using Node.js:

```bash
node filename.js
```

---

## Author

Mokhtar Mohamed Ali
Front-End Developer (React.js & Next.js)
Email: [mokhtarmohammed101@gmail.com](mailto:mokhtarmohammed101@gmail.com)
GitHub: [github.com/Mokhtar-Mohammed-Ali](https://github.com/Mokhtar-Mohammed-Ali)
