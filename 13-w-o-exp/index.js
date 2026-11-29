// Node.js ka apna built-in http module use kar rahe hain
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(' YE APP BINA EXPRESS KE CHAL RAHA HAI 00000');
});

server.listen(3000, () => {
  console.log('Server port 3000 par chal raha hai');
});