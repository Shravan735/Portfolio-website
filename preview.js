const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const PUBLIC_DIR = path.resolve(__dirname, 'public');
const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp'
};

function sendFile(response, filePath, status = 200, headOnly = false) {
  const extension = path.extname(filePath).toLowerCase();
  response.writeHead(status, {
    'Cache-Control': 'no-store',
    'Content-Type': MIME_TYPES[extension] || 'application/octet-stream',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin'
  });
  if (headOnly) return response.end();
  fs.createReadStream(filePath).pipe(response);
}

function createServer() {
  return http.createServer((request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD', 'X-Content-Type-Options': 'nosniff' });
      return response.end();
    }

    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    } catch {
      response.writeHead(400, { 'X-Content-Type-Options': 'nosniff' });
      return response.end('Bad request');
    }

    if (pathname.split(/[\\/]/).some((part) => part.startsWith('.'))) {
      return sendFile(response, path.join(PUBLIC_DIR, '404.html'), 404, request.method === 'HEAD');
    }

    let filePath = path.resolve(PUBLIC_DIR, `.${pathname}`);
    if (filePath !== PUBLIC_DIR && !filePath.startsWith(`${PUBLIC_DIR}${path.sep}`)) {
      return sendFile(response, path.join(PUBLIC_DIR, '404.html'), 404, request.method === 'HEAD');
    }
    if (filePath === PUBLIC_DIR || pathname.endsWith('/')) filePath = path.join(filePath, 'index.html');

    let stats;
    try {
      stats = fs.statSync(filePath);
      if (stats.isDirectory()) filePath = path.join(filePath, 'index.html');
      stats = fs.statSync(filePath);
    } catch {
      return sendFile(response, path.join(PUBLIC_DIR, '404.html'), 404, request.method === 'HEAD');
    }

    if (!stats.isFile()) return sendFile(response, path.join(PUBLIC_DIR, '404.html'), 404, request.method === 'HEAD');
    return sendFile(response, filePath, 200, request.method === 'HEAD');
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be an integer between 1 and 65535.');
  createServer().listen(port, '0.0.0.0', () => console.info(`Portfolio preview running at http://localhost:${port}`));
}

module.exports = { createServer };
