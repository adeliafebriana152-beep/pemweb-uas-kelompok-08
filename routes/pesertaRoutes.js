const router = require('express').Router();
const pool = require('../../config/db');

const isValidId = (id) => Number.isInteger(Number(id)) && Number(id) > 0;
const fail = (res, status, pesan) => res.status(status).json({ sukses: false, pesan });

// GET /api/peserta?q=
router.get('/', async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    const [rows] = q
      ? await pool.query('SELECT * FROM peserta WHERE nama LIKE ? OR email LIKE ? ORDER BY id DESC', [`%${q}%`, `%${q}%`])
      : await pool.query('SELECT * FROM peserta ORDER BY id DESC');
    res.json({ sukses: true, pesan: 'Data berhasil dimuat', total: rows.length, data: rows });
  } catch (err) {
    console.error(err);
    fail(res, 500, 'Gagal memuat data.');
  }
});

// GET /api/peserta/:id
router.get('/:id', async (req, res) => {
  if (!isValidId(req.params.id)) return fail(res, 400, 'ID tidak valid.');
  try {
    const [rows] = await pool.query('SELECT * FROM peserta WHERE id = ?', [req.params.id]);
    if (!rows.length) return fail(res, 404, 'Data tidak ditemukan.');
    res.json({ sukses: true, pesan: 'Detail ditemukan', total: 1, data: rows[0] });
  } catch (err) {
    console.error(err);
    fail(res, 500, 'Gagal mengambil data.');
  }
});

// POST /api/peserta
router.post('/', async (req, res) => {
  const nama = (req.body?.nama || '').trim();
  const email = (req.body?.email || '').trim();
  if (!nama || !email) return fail(res, 400, 'Nama dan email wajib diisi.');

  try {
    const [r] = await pool.query('INSERT INTO peserta (nama, email) VALUES (?, ?)', [nama, email]);
    const [rows] = await pool.query('SELECT * FROM peserta WHERE id = ?', [r.insertId]);
    res.status(201).json({ sukses: true, pesan: 'Tersimpan', total: 1, insertId: r.insertId, data: rows[0] });
  } catch (err) {
    console.error(err);
    fail(res, 500, 'Gagal menyimpan data.');
  }
});

// PUT /api/peserta/:id
router.put('/:id', async (req, res) => {
  if (!isValidId(req.params.id)) return fail(res, 400, 'ID tidak valid.');
  const nama = (req.body?.nama || '').trim();
  const email = (req.body?.email || '').trim();
  if (!nama || !email) return fail(res, 400, 'Nama dan email wajib diisi.');

  try {
    const [r] = await pool.query('UPDATE peserta SET nama = ?, email = ? WHERE id = ?', [nama, email, req.params.id]);
    if (!r.affectedRows) return fail(res, 404, 'Data tidak ditemukan.');
    const [rows] = await pool.query('SELECT * FROM peserta WHERE id = ?', [req.params.id]);
    res.json({ sukses: true, pesan: 'Diperbarui', total: 1, data: rows[0] });
  } catch (err) {
    console.error(err);
    fail(res, 500, 'Gagal memperbarui data.');
  }
});

// DELETE /api/peserta/:id
router.delete('/:id', async (req, res) => {
  if (!isValidId(req.params.id)) return fail(res, 400, 'ID tidak valid.');
  try {
    const [r] = await pool.query('DELETE FROM peserta WHERE id = ?', [req.params.id]);
    if (!r.affectedRows) return fail(res, 404, 'Data tidak ditemukan.');
    res.json({ sukses: true, pesan: 'Dihapus', total: 1 });
  } catch (err) {
    console.error(err);
    fail(res, 500, 'Gagal menghapus data.');
  }
});

module.exports = router;