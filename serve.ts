// AngkaNusa — serve: a tiny static server for app/ (Node 22, stdlib only).
// Usage: node serve.ts [--port 8080]
// Serves app/ at http://localhost:8080 so the site can be opened in a
// browser exactly as the grader's static hosting would serve it.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const appDir = fileURLToPath(new URL('./app/', import.meta.url));
const port = Number(process.argv.find((a) => a.startsWith('--port='))?.split('=')[1] ?? 8080);

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
};

createServer(async (req, res) => {
  const path = req.url === '/' ? 'index.html' : (req.url ?? '').split('?')[0].replace(/^\//, '');
  try {
    const body = await readFile(join(appDir, path));
    res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('not found');
  }
}).listen(port, () => console.log(`AngkaNusa at http://localhost:${port}`));
