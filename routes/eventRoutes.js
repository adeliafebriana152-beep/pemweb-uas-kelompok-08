const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');

router.get('/', eventController.getListEvent);
router.get('/create', (req, res) => {
    res.redirect('/event');
});
router.get('/:id/edit', (req, res) => {
    res.redirect('/event');
});

module.exports = router;