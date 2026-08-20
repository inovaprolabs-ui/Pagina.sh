const fs = require("fs");
const index = fs.readFileSync("/tmp/index.js", "utf8");
const urls = index.match(/https?:\/\/[^"'`\s]+/g);
console.log("URLs in index.js:", Array.from(new Set(urls)));

// Let's check how r is defined in index.js:
const rMatch = index.match(/r\s*=\s*"[^"]+"/g);
console.log("r match:", rMatch);
