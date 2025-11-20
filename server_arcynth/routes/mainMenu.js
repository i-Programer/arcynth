const express = require('express');
const router = express.Router();

router.get('/mainMenu.js', (req, res) => {
    res.send('Hello World');
});

module.exports = router;