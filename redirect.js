'use strict';
// Keeps the old ghariban-chat.onrender.com links alive: 301 to the blog's short URL.
const http = require('http');
const TARGET = process.env.TARGET || 'https://anir-blog.onrender.com';

const server = http.createServer((req, res) => {
  let path = '/';
  try {
    const u = new URL(req.url, 'http://localhost');
    path = u.pathname + u.search;
  } catch (e) { path = '/'; }
  if (path === '/healthz') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('ok'); }
  res.writeHead(301, { Location: TARGET + path, 'Cache-Control': 'public, max-age=300' });
  res.end();
});

const PORT = Number(process.env.PORT) || 3000;
server.listen(PORT, () => console.log('redirect -> ' + TARGET + ' on ' + PORT));
