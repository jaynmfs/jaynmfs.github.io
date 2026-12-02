// Serves out/ the way GitHub Pages does: a folder serves its index.html, a folder address without
// "/" redirects to one with it, and an unknown address gets 404.html with status 404. For local
// previews of `pnpm build`; no dependencies.
//
//   node scripts/serve-static.mjs [--port 3210]
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const portIndex = args.indexOf('--port');
const port = Number(portIndex >= 0 ? args[portIndex + 1] : (process.env.PORT ?? '3210'));
const root = resolve(fileURLToPath(new URL('../out', import.meta.url)));

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
};

async function isFile(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

function send(response, status, path) {
  response.writeHead(status, {
    'Content-Type': types[extname(path)] ?? 'application/octet-stream',
    'X-Content-Type-Options': 'nosniff',
  });
  createReadStream(path).pipe(response);
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? '/', 'http://localhost');
  const pathname = decodeURIComponent(url.pathname);
  const target = normalize(join(root, pathname));
  if (target !== root && !target.startsWith(root + sep)) {
    response.writeHead(400).end();
    return;
  }
  if (pathname.endsWith('/')) {
    const index = join(target, 'index.html');
    if (await isFile(index)) return send(response, 200, index);
  } else if (await isFile(target)) {
    return send(response, 200, target);
  } else if (await isFile(join(target, 'index.html'))) {
    response.writeHead(308, { Location: `${pathname}/${url.search}` }).end();
    return;
  }
  send(response, 404, join(root, '404.html'));
});

server.listen(port, () => {
  console.log(`Serving ${root} at http://localhost:${port}/`);
});
