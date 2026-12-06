import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const dist = new URL('./dist/', import.meta.url);
const args = process.argv.slice(2);
const port = Number(args.find(arg => arg.startsWith('--port='))?.slice(7) ?? '8765');
const prefix = args.find(arg => arg.startsWith('--prefix='))?.slice(9) ?? '/';
if (!Number.isInteger(port) || port < 0 || port > 65535 || !/^\/(?:[a-zA-Z0-9_.-]+\/)?$/.test(prefix)) {
  throw new Error('Use a valid --port and optionally a project path like --prefix=/qashan_studios/.');
}
await readFile(new URL('index.html', dist));

const media = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', png: 'image/png' };
const server = createServer(async (request, response) => {
  const failure = (status, message) => {
    response.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end(message);
  };
  if (!['GET', 'HEAD'].includes(request.method)) return failure(405, 'Use GET or HEAD.');
  const path = new URL(request.url, 'http://127.0.0.1').pathname;
  if (!path.startsWith(prefix)) return failure(404, 'File not found.');
  const file = path.slice(prefix.length) || 'index.html';
  if (!/^(?:[a-zA-Z0-9_-]+\/|[-]?\d+\.\d+\.\d+\/)*[a-zA-Z0-9_-]+\.(html|js|css|json|png)$/.test(file)) {
    return failure(404, 'File not found.');
  }
  try {
    const body = await readFile(new URL(file, dist));
    const type = media[file.split('.').at(-1)];
    response.writeHead(200, { 'Content-Type': type.startsWith('image/') ? type : `${type}; charset=utf-8`, 'Cache-Control': 'no-store' });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch (error) {
    if (error.code === 'ENOENT') return failure(404, 'File not found.');
    console.error(error);
    return failure(500, 'The preview could not read this file.');
  }
});

server.on('error', error => {
  console.error(error.code === 'EADDRINUSE'
    ? `Port ${port} is in use. Close the existing preview or pass --port=8766.`
    : error.message);
  process.exitCode = 1;
});

server.listen(port, '127.0.0.1', () => {
  const href = `http://127.0.0.1:${server.address().port}${prefix}`;
  console.log(`Qashan playtest preview at ${href}`);
  if (process.platform === 'win32' && args.includes('--open')) {
    const browser = spawn('rundll32.exe', ['url.dll,FileProtocolHandler', href], {
      stdio: 'ignore', windowsHide: true, detached: true,
    });
    browser.on('error', () => console.log(`Open ${href} in your browser.`));
    browser.unref();
  }
});
