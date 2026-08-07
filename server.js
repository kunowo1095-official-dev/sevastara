const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 5000;
const PUBLIC_DIR = path.join(__dirname, 'dist');

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'font/eot'
};

const server = http.createServer((req, res) => {
  // Decode URL in case of spaces/special characters
  const decodedUrl = decodeURIComponent(req.url);
  
  // Resolve path
  let filePath = path.join(PUBLIC_DIR, decodedUrl === '/' ? 'index.html' : decodedUrl);
  
  // Basic security check: prevent directory traversal
  const relative = path.relative(PUBLIC_DIR, filePath);
  const isSafe = relative && !relative.startsWith('..') && !path.isAbsolute(relative);
  
  if (decodedUrl !== '/' && !isSafe) {
    res.statusCode = 403;
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('403: Terlarang (Access Denied)');
    return;
  }
  
  const ext = path.extname(filePath);
  let contentType = MIME_TYPES[ext] || 'application/octet-stream';
  
  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // Fall back to index.html to support React Router / SPA client routing
        fs.readFile(path.join(PUBLIC_DIR, 'index.html'), (error, indexContent) => {
          if (error) {
            res.statusCode = 500;
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('500: Server Error (Missing index.html). Please run npm build first.');
          } else {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(indexContent, 'utf-8');
          }
        });
      } else {
        res.statusCode = 500;
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(`500: Kesalahan Server - ${err.code}`);
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log(`================================================================`);
  console.log(`🌌 SEVASTARA Production Server`);
  console.log(`   Running at: http://localhost:${PORT}`);
  console.log(`   Serving files from: ${PUBLIC_DIR}`);
  console.log(`================================================================`);
});
