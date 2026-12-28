
const express = require('express');
const router = express.Router();
const eventApiController = require(
    '../controllers/eventApiController'
);

const {
    validateEvent,
    validateId} = require('../middlewares/eventValidation');

// Mengambil seluruh event
router.get(
    '/',
    eventApiController.getAll
);

// detail event
router.get('/:id',
    validateId,
    eventApiController.getById
);

// Menambahkan event
router.post('/',
    validateEvent,
    eventApiController.create
);

// Memperbarui event
router.put('/:id',
    validateId,
    validateEvent,
    eventApiController.update
);

// Menghapus event
router.delete('/:id',
    validateId,
    eventApiController.remove
);

module.exports = router;
