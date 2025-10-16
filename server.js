const http = require('http');

const port = 8080;

const server = http.createServer((req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello, world!\n');
  } 
});

server.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
