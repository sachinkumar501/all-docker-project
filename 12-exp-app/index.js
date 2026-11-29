const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Mera pehla Dockerized Express App chal raha hai!');
});

app.listen(PORT, () => {
  console.log(`Server port ${PORT} par chal raha hai`); // ye line log me dikhega
});