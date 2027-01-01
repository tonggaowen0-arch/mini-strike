'use strict';
// Keep the GitHub Pages path prefix on loopback. Never serve the repository root.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const {snapshot} = require('./history.cjs');
const mime = {html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml'};

function server() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const route = url.pathname.match(/^\/(?:history\/([0-9a-f]{8})\/)?mini-strike\/(dish|gudu-hotpot)\/([\w-]+\.(?:html|js|css|svg))?$/);
    const finish = (code, msg = '') => { res.writeHead(code); res.end(msg); };
    if (url.pathname === '/favicon.ico') return finish(204);
    if (!route || !['GET','HEAD'].includes(req.method)) return finish(404);
    const [,commit,game,file='index.html'] = route;
    const send = bytes => {
      if (!bytes) return finish(404);
      res.writeHead(200, {'Content-Type':mime[file.split('.').pop()]+'; charset=utf-8',
          'Cache-Control':'no-store', 'Content-Length':bytes.length});
      res.end(req.method === 'HEAD' ? undefined : bytes);
    };
    if (commit) {
      if (game !== 'dish') return finish(404);
      try { return send(snapshot(commit)?.get(file)); }
      catch (error) { console.error(error); return finish(500); }
    }
    fs.readFile(path.join(__dirname,'..',game,file), (error, bytes) => {
      if (error) return finish(error.code === 'ENOENT' ? 404 : 500, 'Unavailable');
      send(bytes);
    });
  });
}
module.exports = server;
