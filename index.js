// simple HTTP server in Node.js using require syntax

const http = require("http");
const url = require("url");
const fs = require("fs");
const path = require("path");

const PORT = 8080;
const ROOT = process.cwd();

const server = http.createServer((req, res) => {
    const parsed = url.parse(req.url, true);
    let pathname = parsed.pathname;

    if (pathname === "/") pathname = "/index.html";

    const filePath = path.join(ROOT, pathname);
    fs.stat(filePath, (err, stats) => {
        if (err || !stats.isFile()) {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("404 Not Found");
            return;
        }

        const ext = path.extname(filePath).toLowerCase();
        const mime = {
            ".html": "text/html",
            ".css": "text/css",
            ".js": "text/javascript",
            ".json": "application/json",
            ".png": "image/png",
            ".jpg": "image/jpeg",
            ".jpeg": "image/jpeg",
            ".gif": "image/gif",
            ".svg": "image/svg+xml",
            ".txt": "text/plain"
        }[ext] || "application/octet-stream";

        res.writeHead(200, { "Content-Type": mime });
        fs.createReadStream(filePath).pipe(res);
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});
