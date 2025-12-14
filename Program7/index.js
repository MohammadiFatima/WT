// Import built-in modules
const http = require("http");
const os = require("os");
const fs = require("fs");

// ---------------- FILE SYSTEM OPERATIONS ----------------

// 1. Open file
fs.open("demo.txt", "w", function (err) {
    if (err) throw err;
    console.log("File opened");
});

// 2. Write to file
fs.writeFile("demo.txt", "This is Node.js File System demo.\n", function (err) {
    if (err) throw err;
    console.log("File written");
});

// 3. Append to file
fs.appendFile("demo.txt", "Appending new content.\n", function (err) {
    if (err) throw err;
    console.log("File appended");
});

// 4. Rename file and THEN read it
fs.rename("demo.txt", "sample.txt", function (err) {
    if (err) throw err;
    console.log("File renamed");

    // 5. Read file synchronously (after rename)
    const data = fs.readFileSync("sample.txt", "utf8");
    console.log("File Content:\n" + data);
});

// ---------------- HTTP SERVER ----------------

const server = http.createServer(function (req, res) {

    res.writeHead(200, { "Content-Type": "text/html" });

    res.write("<h2>Node.js Built-in Modules Demo</h2>");

    // OS module details
    res.write("<p><b>Platform:</b> " + os.platform() + "</p>");
    res.write("<p><b>Architecture:</b> " + os.arch() + "</p>");
    res.write("<p><b>Hostname:</b> " + os.hostname() + "</p>");
    res.write("<p><b>OS Type:</b> " + os.type() + "</p>");

    res.end();
});

// Start server
server.listen(8080);
console.log("Server running at http://localhost:8080");
