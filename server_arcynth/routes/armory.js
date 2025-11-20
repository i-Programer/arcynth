const express = require('express');
const router = express.Router();

router.get('/armory', (req, res) => {
    res.send('Hello World');
});

module.exports = router;