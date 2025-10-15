// index.js
require('dotenv').config(); // Load environment variables

const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/api ', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
