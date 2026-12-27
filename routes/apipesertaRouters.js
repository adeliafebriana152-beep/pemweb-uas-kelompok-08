const express = require('express');
const router = express.Router();
const pool = require('../../config/db'); // sesuaikan jika nama export di config/db.js berbeda

function validasiPeserta(body) {
  const nama = String(body.nama || '').trim();
  const email = String(body.email || '').trim();
  if (nama.length < 2) return 'Validasi gagal: kolom nama wajib diisi (minimal 2 karakter).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Validasi gagal: format email tidak valid.';
  return null;
}

// GET /api/peserta?q=
router.get('/', async (req, res) => {
  try {
    const q = String(req.query.q || '').trim();
    const sql = q
      ? 'SELECT * FROM peserta WHERE nama LIKE ? OR email LIKE ? ORDER BY id DESC'
      : 'SELECT * FROM peserta ORDER BY id DESC';
    const params = q ? [`%${q}%`, `%${q}%`] : [];
    const [rows] = await pool.query(sql, params);
    return res.status(200).json({ sukses: true, pesan: 'Data berhasil dimuat', total: rows.length, data: rows });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ sukses: false, pesan: 'Terjadi kesalahan pada server.' });
  }
});

// GET /api/peserta/:id
router.get('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ sukses: false, pesan: 'ID tidak valid.' });

    const [rows] = await pool.query('SELECT * FROM peserta WHERE id = ?', [id]);
    if (rows.length === 0) return res.status(404).json({ sukses: false, pesan: 'Data peserta tidak ditemukan.' });

    return res.status(200).json({ sukses: true, pesan: 'Detail data ditemukan', total: 1, data: rows[0] });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ sukses: false, pesan: 'Terjadi kesalahan pada server.' });
  }
});

// POST /api/peserta
router.post('/', async (req, res) => {
  try {
    const errMsg = validasiPeserta(req.body || {});
    if (errMsg) return res.status(400).json({ sukses: false, pesan: errMsg });

    const nama = String(req.body.nama).trim();
    const email = String(req.body.email).trim();
    const [result] = await pool.query('INSERT INTO peserta (nama, email) VALUES (?, ?)', [nama, email]);
    const [rows] = await pool.query('SELECT * FROM peserta WHERE id = ?', [result.insertId]);

    return res.status(201).json({
      sukses: true,
      pesan: 'Data peserta berhasil ditambahkan',
      total: 1,
      insertId: result.insertId,
      data: rows[0]
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ sukses: false, pesan: 'Gagal menyimpan data peserta.' });
  }
});

// PUT /api/peserta/:id
router.put('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ sukses: false, pesan: 'ID tidak valid.' });

    const errMsg = validasiPeserta(req.body || {});
    if (errMsg) return res.status(400).json({ sukses: false, pesan: errMsg });

    const [existing] = await pool.query('SELECT id FROM peserta WHERE id = ?', [id]);
    if (existing.length === 0) return res.status(404).json({ sukses: false, pesan: 'Data peserta tidak ditemukan.' });

    const nama = String(req.body.nama).trim();
    const email = String(req.body.email).trim();
    await pool.query('UPDATE peserta SET nama = ?, email = ? WHERE id = ?', [nama, email, id]);
    const [rows] = await pool.query('SELECT * FROM peserta WHERE id = ?', [id]);

    return res.status(200).json({ sukses: true, pesan: 'Data peserta berhasil diperbarui', total: 1, data: rows[0] });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ sukses: false, pesan: 'Gagal memperbarui data peserta.' });
  }
});

// DELETE /api/peserta/:id
router.delete('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ sukses: false, pesan: 'ID tidak valid.' });

    const [result] = await pool.query('DELETE FROM peserta WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ sukses: false, pesan: 'Data peserta tidak ditemukan.' });

    return res.status(200).json({ sukses: true, pesan: 'Data peserta berhasil dihapus', total: 1 });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ sukses: false, pesan: 'Gagal menghapus data peserta.' });
  }
});

module.exports = router;