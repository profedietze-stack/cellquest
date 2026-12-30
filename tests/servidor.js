// Servidor estático para los e2e: node tests/servidor.js [puerto]
// El de Python cortaba descargas de a ratos en Windows (3 de 120, medido; Node: 0 de 120).
const http = require('http');
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json',
  '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png',
};

http.createServer((req, res) => {
  let ruta = req.url.split('?')[0];
  if (ruta.endsWith('/')) ruta += 'index.html';
  const archivo = path.join(RAIZ, ruta);
  if (!archivo.startsWith(RAIZ + path.sep)) return res.writeHead(403).end();
  fs.readFile(archivo, (error, datos) => {
    if (error) return res.writeHead(404).end();
    res.writeHead(200, {
      'Content-Type': TIPOS[path.extname(archivo)] || 'application/octet-stream',
      'Content-Length': datos.length,
    });
    res.end(datos);
  });
}).listen(Number(process.argv[2]) || 4173, '127.0.0.1');
