const express = require('express');
const router = express.Router({ mergeParams: true });
const Event = require('../models/eventModel');
const panitiaController = require('../controllers/panitiaController');

// Memeriksa event
router.use(async (req, res, next) => {
    try {
        const event = await Event.getById(req.params.eventId);

        if (!event) {
            return res.status(404).json({
                sukses: false,
                pesan: 'Event tidak ditemukan.'
            });
        }

        req.event = event;
        next();

    } catch (err) {
        console.error(err);
        res.status(500).json({
            sukses: false,
            pesan: 'Gagal mengambil data event.'
        });
    }
});

// REST API CRUD Panitia
router.get('/', panitiaController.apiGetAll);
router.get('/:id', panitiaController.apiGetById);
router.post('/', panitiaController.apiCreate);
router.put('/:id', panitiaController.apiUpdate);
router.delete('/:id', panitiaController.apiDelete);

module.exports = router;