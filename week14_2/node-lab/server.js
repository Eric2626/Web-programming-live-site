require('dotenv').config({ path: require('node:path').join(__dirname, '.env') });
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const port = Number(process.env.PORT || 3000);

function send(res, status, type, body) {
  res.writeHead(status, { 'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const route = new URL(req.url, 'http://localhost').pathname;
  if (req.method !== 'GET') return send(res, 404, 'text/plain', 'Not Found');
  try {
    if (route === '/demo') {
      res.writeHead(302, { Location: '/demo/' });
      return res.end();
    }
    if (route === '/demo/' || route === '/demo/index.html') {
      return send(res, 200, 'text/html', await fs.readFile(path.join(__dirname, 'index.html')));
    }
    if (route === '/styles.css') {
      return send(res, 200, 'text/css', await fs.readFile(path.join(__dirname, '..', 'styles.css')));
    }
    if (route === '/demo/server.js') {
      return send(res, 200, 'text/javascript', await fs.readFile(path.join(__dirname, 'server.js')));
    }
    if (route === '/') return send(res, 200, 'text/plain', 'Welcome');
    if (route === '/time') return send(res, 200, 'application/json', JSON.stringify({ time: new Date().toISOString() }));
    if (route === '/data') {
      const data = JSON.parse(await fs.readFile(path.join(__dirname, 'data.json'), 'utf8'));
      return send(res, 200, 'application/json', JSON.stringify(data));
    }
    return send(res, 404, 'text/plain', 'Not Found');
  } catch (err) {
    console.error(err.message);
    return send(res, 500, 'text/plain', 'Server Error');
  }
});

server.listen(port, '127.0.0.1', () => console.log('Server running at http://localhost:' + server.address().port));
