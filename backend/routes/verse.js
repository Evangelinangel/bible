const express = require('express');
const axios = require('axios');
const router = express.Router();

router.get('/verse/:book/:chapter/:verse', async (req, res) => {
  const { book, chapter, verse } = req.params;

  try {
    const response = await axios.get(`https://bible-api.com/${book}+${chapter}:${verse}`);
    res.json(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: 'Failed to fetch verse' });
  }
});

module.exports = router;
