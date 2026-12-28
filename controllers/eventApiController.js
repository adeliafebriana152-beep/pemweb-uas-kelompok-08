
const Event = require('../models/eventModel');
const STATUS = ['dibuka', 'ditutup', 'selesai'];

function serverError(res, error) {
    console.error('[Event API]', error);
    return res.status(500).json({
        sukses: false,
        pesan: 'Terjadi kesalahan pada server.'
    });
}

function notFound(res) {
    return res.status(404).json({
        sukses: false,
        pesan: 'Event tidak ditemukan.'
    });
}

// GET /api/event
exports.getAll = async (req, res) => {
    try {
        const q = typeof req.query.q === 'string'
            ? req.query.q.trim() : '';

        const status = STATUS.includes(req.query.status)
            ? req.query.status : '';

        const events = await Event.getAll({
            q,
            status
        });

        return res.status(200).json({
            sukses: true,
            pesan: 'Data event berhasil dimuat.',
            total: events.length,
            data: events
        });

    } catch (error) {
        return serverError(res, error);
    }
};

// GET /api/event/:id
exports.getById = async (req, res) => {
    try {
        const event = await Event.getById(
            req.params.id);

        if (!event) {
            return notFound(res);
        }

        return res.status(200).json({
            sukses: true,
            pesan: 'Detail event berhasil dimuat.',
            data: event
        });

    } catch (error) {
        return serverError(res, error);
    }
};

// POST /api/event
exports.create = async (req, res) => {
    try {
        const insertId = await Event.create(
            req.validatedEvent);

        const event = await Event.getById(insertId);

        return res.status(201).json({
            sukses: true,
            pesan: 'Event berhasil ditambahkan.',
            insertId,
            data: event
        });

    } catch (error) {
        return serverError(res, error);
    }
};

// PUT /api/event/:id
exports.update = async (req, res) => {
    try {
        const id = req.params.id;
        const existing = await Event.getById(id);

        if (!existing) {
            return notFound(res);
        }

        await Event.update(
            id,
            req.validatedEvent);

        const event = await Event.getById(id);

        if (!event) {
            return notFound(res);
        }

        return res.status(200).json({
            sukses: true,
            pesan: 'Event berhasil diperbarui.',
            data: event
        });

    } catch (error) {
        return serverError(res, error);
    }
};

// DELETE /api/event/:id
exports.remove = async (req, res) => {
    try {
        const affectedRows = await Event.remove(
            req.params.id);

        if (affectedRows === 0) {
            return notFound(res);
        }

        return res.status(200).json({
            sukses: true,
            pesan: 'Event berhasil dihapus.',
            data: {
                id: Number(req.params.id)
            }
        });

    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(409).json({
                sukses: false,
                pesan: 'Event masih memiliki data terkait.'
            });
        }
        return serverError(res, error);
    }
};
