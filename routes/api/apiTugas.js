const express = require('express');
const router = express.Router();
const api = require('../../controllers/api/apiTugasController');

router.use(api.cekEvent);
router.get('/', api.daftar);
router.get('/:id', api.detail);
router.post('/', api.simpan);
router.put('/:id', api.simpan);
router.delete('/:id', api.hapus);

router.use((err, req, res, next) => {
  console.error(err);
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ sukses: false, pesan: 'Format JSON tidak valid.' });
  }
  res.status(500).json({ sukses: false, pesan: 'Server gagal memproses tugas.' });
});

module.exports = router;
