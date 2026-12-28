require('dotenv').config();
const express = require('express');
const path = require('path');
const eventRoutes = require('./routes/eventRoutes');
const eventApiRoutes = require('./routes/eventApiRoutes');
const pesertaRoutes = require('./routes/pesertaRoutes');
const panitiaRoutes = require('./routes/panitiaRoutes');
const apiPanitiaRoutes = require('./routes/apiPanitiaRoutes');
const tugasRoutes = require('./routes/tugasRoutes');


const pesertaApiRoutes = require('./routes/api/peserta');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
app.locals.formatTanggal = (str) => {
  if (!str) return '-';
  const [y, m, d] = String(str).slice(0, 10).split('-');
  return parseInt(d, 10) + ' ' + BULAN[parseInt(m, 10) - 1] + ' ' + y;
};
app.locals.formatWaktu = (str) => (str ? String(str).slice(0, 5) + ' WIB' : '-');

app.use('/api/peserta', pesertaApiRoutes);
app.use(express.json());
app.use('/api/tugas', (err, req, res, next) => {
  console.error(err);
  res.status(400).json({ sukses: false, pesan: 'Body JSON tidak valid.' });
});
app.use('/api/tugas', require('./routes/api/apiTugas'));

app.get('/', (req, res) => res.redirect('/event'));
app.use('/event', eventRoutes);
app.use('/event/:eventId/peserta', pesertaRoutes);
app.use('/event/:eventId/panitia', panitiaRoutes);
app.use('/api/event/:eventId/panitia', apiPanitiaRoutes);
app.use('/event/:eventId/task', tugasRoutes);
app.use('/api/event', eventApiRoutes);

app.use('/api', (req, res) => {
  res.status(404).json({ sukses: false, pesan: 'Endpoint API tidak ditemukan.' });
});

app.use((req, res) => res.status(404).send('Halaman tidak ditemukan'));

app.use((err, req, res, next) => {
  console.error(err);
  if (req.originalUrl.startsWith('/api/')) {
    return res.status(500).json({ sukses: false, pesan: 'Terjadi kesalahan pada server.' });
  }
  res.status(500).send('Terjadi kesalahan pada server');
app.use((req, res) => {
    if (req.path.startsWith('/api/')) {
        return res.status(404).json({
            sukses: false,
            pesan: 'Endpoint API tidak ditemukan.'
        });
    }
    return res.status(404).send('Halaman tidak ditemukan');
});

app.use((err, req, res, next) => {
    console.error(err);

    if (res.headersSent) {
        return next(err);
    }

    if (req.path.startsWith('/api/')) {
        if (err.type === 'entity.parse.failed') {
            return res.status(400).json({
                sukses: false,
                pesan: 'Format JSON tidak valid.'
            });
        }

        return res.status(500).json({
            sukses: false,
            pesan: 'Terjadi kesalahan pada server.'
        });
    }
    return res.status(500).send('Terjadi kesalahan pada server.');
});

app.listen(PORT, () => console.log('Server berjalan di http://localhost:' + PORT));