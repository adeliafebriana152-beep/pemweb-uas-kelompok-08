
const STATUS = ['dibuka', 'ditutup', 'selesai'];
const KATEGORI = ['Akademik', 'Non-Akademik'];

const cleanText = value =>
    typeof value === 'string' ? value.trim() : '';

function validDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const date = new Date(`${value}T00:00:00Z`);

    return Number(value.slice(0, 4)) >= 1000 &&
        !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value;
}

function validateEvent(req, res, next) {
    const body = req.body || {};

    const data = {
        judul: cleanText(body.judul),
        deskripsi: cleanText(body.deskripsi),
        kategori: cleanText(body.kategori),
        tanggal: cleanText(body.tanggal),
        waktu: cleanText(body.waktu),
        lokasi: cleanText(body.lokasi),
        kuota: Number(body.kuota),
        status: cleanText(body.status)
    };

    const errors = {};

    if (!/^(?=.*[\p{L}\p{N}])[^<>\u0000-\u001f]{1,150}$/u
        .test(data.judul)) {
        errors.judul =
            'Judul wajib diisi, maksimal 150 karakter.';
    }

    if (data.deskripsi.length > 16000 ||
        (body.deskripsi != null &&
            typeof body.deskripsi !== 'string')
    ) {
        errors.deskripsi = 'Deskripsi tidak valid.';
    }

    if (!KATEGORI.includes(data.kategori)) {
        errors.kategori = 'Kategori tidak valid.';
    }

    if (!validDate(data.tanggal)) {
        errors.tanggal = 'Tanggal tidak valid.';
    }

    if (!/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/
        .test(data.waktu)) {
        errors.waktu = 'Waktu tidak valid.';
    }

    if (!/^(?=.*[\p{L}\p{N}])[^<>\u0000-\u001f]{1,255}$/u
        .test(data.lokasi)) {
        errors.lokasi =
            'Lokasi wajib diisi, maksimal 255 karakter.';
    }

    if (!['string', 'number'].includes(typeof body.kuota) ||
        !/^\d+$/.test(String(body.kuota)) ||
        !Number.isInteger(data.kuota) ||
        data.kuota < 1 ||
        data.kuota > 4294967295
    ) {
        errors.kuota =
            'Kuota harus berupa bilangan bulat positif.';
    }

    if (!STATUS.includes(data.status)) {
        errors.status = 'Status tidak valid.';
    }

    if (Object.keys(errors).length > 0) {
        return res.status(400).json({
            sukses: false,
            pesan: 'Validasi data event gagal.',
            errors
        });
    }

    req.validatedEvent = data;
    next();
}

function validateId(req, res, next) {
    const id = req.params.id;

    if (!/^\d+$/.test(id) ||
        Number(id) < 1 ||
        Number(id) > 4294967295
    ) {
        return res.status(404).json({
            sukses: false,
            pesan: 'Event tidak ditemukan.'
        });
    }
    next();
}

module.exports = {
    validateEvent,
    validateId
};
