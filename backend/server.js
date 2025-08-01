const express = require('express');
const path = require('path');
const app = express();
const verseRoute = require('./routes/verse');

app.use(express.static(path.join(__dirname, '../frontend')));
app.use('/api', verseRoute);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
