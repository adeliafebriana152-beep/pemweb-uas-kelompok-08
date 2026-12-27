const pool = require('../config/db');

async function getAll({ status, q } = {}) {
  let sql =`
            SELECT e.*,
            (SELECT COUNT(*) FROM peserta p WHERE p.event_id = e.id) AS jumlah_peserta,
            (SELECT COUNT(*) FROM panitia pa WHERE pa.event_id = e.id) AS jumlah_panitia,
            (SELECT COUNT(*) FROM tugas t WHERE t.event_id = e.id) AS jumlah_tugas FROM event e
          `;
  const conditions = [];
  const params = [];

  if (status) {
    conditions.push('e.status = ?');
    params.push(status);
  }
  if (q) {
    conditions.push(`(
       e.judul LIKE ?
       OR e.kategori LIKE ?
       OR e.lokasi LIKE ?
       OR e.deskripsi LIKE ? 
       )`);
       
    const keyword = `%${q}%`;
    params.push(
      keyword,
      keyword,
      keyword,
      keyword
    );
  }
  if (conditions.length > 0) {
    sql += ' WHERE ' + conditions.join(' AND ');
  }
  sql += ' ORDER BY e.tanggal DESC, e.waktu DESC';

  const [rows] = await pool.execute(sql, params);
  return rows;
}

async function getById(id) {
  const [rows] = await pool.execute(
    `SELECT e.*,
            (SELECT COUNT(*) FROM peserta p WHERE p.event_id = e.id) AS jumlah_peserta,
            (SELECT COUNT(*) FROM panitia pa WHERE pa.event_id = e.id) AS jumlah_panitia,
            (SELECT COUNT(*) FROM tugas t WHERE t.event_id = e.id) AS jumlah_tugas FROM event e
          WHERE e.id = ?`,
          [id]
    );
  return rows[0] || null;
}

// CREATE
async function create(d) {
  const [result] = await pool.execute(
    'INSERT INTO event (judul, deskripsi, kategori, tanggal, waktu, lokasi, kuota, status) ' +
      'VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [d.judul, d.deskripsi, d.kategori, d.tanggal, d.waktu, d.lokasi, d.kuota, d.status]
  );
  return result.insertId;
}

// UPDATE
async function update(id, d) {
  const [result] = await pool.execute(
    'UPDATE event SET judul = ?, deskripsi = ?, kategori = ?, tanggal = ?, waktu = ?, lokasi = ?, kuota = ?, status = ? WHERE id = ?',
    [d.judul, d.deskripsi, d.kategori, d.tanggal, d.waktu, d.lokasi, d.kuota, d.status, id]
  );
  return result.affectedRows;
}

// DELETE 
async function remove(id) {
  const [result] = await pool.execute('DELETE FROM event WHERE id = ?', [id]);
  return result.affectedRows;
}

module.exports = { getAll, getById, create, update, remove };