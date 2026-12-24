// Небольшой статический сервер для сайта из папки public/
import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {extname, join, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), 'public');
const port = Number(process.env.PORT || 3000);
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.webp':'image/webp','.mp4':'video/mp4'};

createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (path === '/') path = '/index.html';
    const file = join(root, path);
    if (!file.startsWith(root + sep)) return res.writeHead(403).end();
    const info = await stat(file);
    if (!info.isFile()) return res.writeHead(404).end();
    const head = {'content-type': types[extname(file)] || 'application/octet-stream', 'accept-ranges': 'bytes'};
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
    let start = 0, end = info.size - 1, status = 200;
    if (range) {
      start = Number(range[1]);
      if (range[2]) end = Math.min(end, Number(range[2]));
      if (start > end) return res.writeHead(416, {'content-range': `bytes */${info.size}`}).end();
      status = 206;
      head['content-range'] = `bytes ${start}-${end}/${info.size}`;
    }
    head['content-length'] = end - start + 1;
    res.writeHead(status, head);
    createReadStream(file, {start, end}).pipe(res);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(port, () => console.log(`Imperium Archive: http://localhost:${port}`));
