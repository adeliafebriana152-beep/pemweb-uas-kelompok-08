const Event = require('../../models/eventModel');
const Tugas = require('../../models/tugasModel');
const Panitia = require('../../models/panitiaModel');
const { validate } = require('../tugasController');

function gagal(res, status, pesan) {
  return res.status(status).json({ sukses: false, pesan });
}

function idValid(id) {
  return ['string', 'number'].includes(typeof id) &&
    /^[1-9]\d*$/.test(id) && Number.isSafeInteger(Number(id));
}

// Semua operasi dibatasi pada event yang sedang dibuka.
exports.cekEvent = async (req, res, next) => {
  try {
    const id = req.query.event_id;
    if (!idValid(id)) return gagal(res, 400, 'event_id harus berupa angka positif.');
    req.eventId = Number(id);
    if (!await Event.getById(req.eventId)) return gagal(res, 404, 'Event tidak ditemukan.');
    next();
  } catch (err) { next(err); }
};

exports.daftar = async (req, res, next) => {
  try {
    const { q = '', divisi = '', status = '' } = req.query;
    if (![q, divisi, status].every(v => typeof v === 'string')) {
      return gagal(res, 400, 'Filter tidak valid.');
    }
    const data = await Tugas.getAll(req.eventId, { q: q.trim(), divisi, status });
    res.status(200).json({ sukses: true, pesan: 'Daftar tugas dimuat.', total: data.length, data });
  } catch (err) { next(err); }
};

exports.detail = async (req, res, next) => {
  try {
    const id = req.params.id;
    if (!idValid(id)) return gagal(res, 400, 'ID tugas tidak valid.');
    const data = await Tugas.getById(id, req.eventId);
    if (!data) return gagal(res, 404, 'Tugas tidak ditemukan.');
    res.status(200).json({ sukses: true, pesan: 'Detail tugas dimuat.', data });
  } catch (err) { next(err); }
};

exports.simpan = async (req, res, next) => {
  try {
    const body = req.body;
    const edit = req.method === 'PUT';
    let id = req.params.id;
    if (edit && !idValid(id)) return gagal(res, 400, 'ID tugas tidak valid.');
    if (!req.is('application/json') || !body || typeof body !== 'object' || Array.isArray(body)) {
      return gagal(res, 400, 'Gunakan body JSON berupa objek.');
    }
    if (edit && !await Tugas.getById(id, req.eventId)) return gagal(res, 404, 'Tugas tidak ditemukan.');
    if (body.panitia_id != null && body.panitia_id !== '' && !idValid(body.panitia_id)) {
      return gagal(res, 400, 'ID panitia tidak valid.');
    }
    const panitia = await Panitia.getOptions(req.eventId);
    const { data, errors } = validate(body, panitia);
    if (errors.length) return gagal(res, 400, errors.join(' '));

    if (edit) {
      await Tugas.update(id, req.eventId, data);
    } else {
      id = await Tugas.create(req.eventId, data);
    }
    const terbaru = await Tugas.getById(id, req.eventId);
    if (!terbaru) return gagal(res, 404, 'Tugas tidak ditemukan.');
    const pesan = edit ? 'Tugas berhasil diperbarui.' : 'Tugas berhasil ditambahkan.';
    res.status(edit ? 200 : 201).json({
      sukses: true, pesan, data: terbaru, insertId: edit ? undefined : id
    });
  } catch (err) { next(err); }
};

exports.hapus = async (req, res, next) => {
  try {
    const id = req.params.id;
    if (!idValid(id)) return gagal(res, 400, 'ID tugas tidak valid.');
    const jumlah = await Tugas.remove(id, req.eventId);
    if (!jumlah) return gagal(res, 404, 'Tugas tidak ditemukan.');
    res.status(200).json({ sukses: true, pesan: 'Tugas berhasil dihapus.', data: null });
  } catch (err) { next(err); }
};
