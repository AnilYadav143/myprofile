const http = require('http'), fs = require('fs'), path = require('path');
const files = {'index.html':'text/html; charset=utf-8', 'about.html':'text/html; charset=utf-8',
  'style.css':'text/css', 'app.js':'text/javascript', 'photo.jpg':'image/jpeg', 'cv.pdf':'application/pdf'};
http.createServer((req, res) => {
  const name = req.url.split('?')[0].slice(1) || 'index.html';
  if (!files[name]) { res.writeHead(404); return res.end('Page nahi mila'); }
  fs.readFile(path.join(__dirname, name), (err, data) => {
    if (err) { res.writeHead(500); return res.end('File nahi mili'); }
    res.writeHead(200, {'Content-Type': files[name]});
    res.end(data);
  });
}).listen(3000, () => console.log('http://localhost:3000'));
