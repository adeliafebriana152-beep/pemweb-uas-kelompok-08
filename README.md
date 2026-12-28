# pemweb-uts-kelompok-8
# EVENTIFY - Sistem Pengelolaan Event

## 1. Identitas Proyek

**Nama Aplikasi:** Eventify  
**Mata Kuliah:** Pemrograman Web  
**Kelompok:** 08  
**Proyek:** UAS - Modernisasi Frontend Interaktif ES6+ dan DOM
**Dosen Pengampu:** Ir. Gede Humaswara Prathama S.T., M.T.

Eventify merupakan aplikasi berbasis web yang digunakan untuk
mengelola event, peserta, panitia, dan pembagian tugas panitia.

Proyek ini merupakan pengembangan dari proyek UTS sebelumnya
dengan melakukan modernisasi antarmuka frontend menggunakan
JavaScript ES6+, manipulasi DOM, validasi formulir berbasis Regex,
serta peningkatan interaktivitas untuk memberikan pengalaman
pengguna yang lebih baik.

## 2. Anggota Kelompok

| No | Nama Anggota | NIM | Modul |
|---|---|---|---|
| 1 | Made Adelia Febriana | 42530007 | Event |
| 2 | Gusti Ayu Emilia Artika | 42530023 | Panitia |
| 3 | Sisilia Putri Hambut | 42530010 | Peserta |
| 4 | Catherine Soenarjo | 42530026 | Tugas |

## 3. Teknologi yang Digunakan

- HTML5
- CSS3
- JavaScript ES6+
- Node.js
- Express.js
- EJS (Embedded JavaScript)
- MySQL
- Git dan GitHub
- RESTful JSON API
- Fetch API (async/await)

## 4. Pembagian Modul Frontend Anggota (Milestone 1)

| Anggota | Modul | Berkas JavaScript | Fitur Interaktivitas DOM/Regex |
|---|---|---|---|
| Adelia | Event | `public/js/modul-event.js` | Custom Modal Detail dan Hapus, Event Delegation, Validasi Regex Real-Time, Live Search, Filter Status, Live Counter, Live Preview, dan Anti-XSS. |
| Emilia | Panitia | `public/js/modul-panitia.js` | Custom Modal Hapus, Event Delegation, Validasi Regex Real-Time pada NIM, Divisi, dan Jabatan, Live Search, serta Anti-XSS. |
| Sisilia | Peserta | `public/js/modul-peserta.js` | Custom Modal Detail dan Hapus, Event Delegation, Validasi Regex Real-Time pada NIM, Nomor HP, dan Email, Live Search, Live Counter, serta Anti-XSS. |
| Catherine | Tugas | `public/js/modul-tugas.js` | Custom Modal Hapus, Event Delegation, Validasi Regex Real-Time, Live Search, Toast Notification, serta pesan validasi menggunakan textContent. |

## 5. Implementasi Modernisasi Frontend (Milestone 1)

### 5.1 Modul Event - Adelia

Berkas JavaScript: `public/js/modul-event.js`

1. **Custom Modal**

   Menggantikan dialog konfirmasi bawaan browser dengan custom
   modal untuk konfirmasi penghapusan dan menampilkan detail event.
   Modal dikendalikan menggunakan `classList.add()` dan
   `classList.remove()` serta dapat ditutup melalui tombol Batal,
   tombol X, klik area luar modal, dan keyboard Escape.

2. **Event Delegation**

   Menerapkan satu event listener pada elemen induk tabel (`tbody`)
   menggunakan `event.target.closest()` untuk menangani tombol
   Detail dan Hapus secara efisien.

3. **Validasi Regex Real-Time**

   Menerapkan validasi pada formulir tambah dan edit event melalui
   event `input`, `change`, dan `submit`.

   Validasi dilakukan terhadap judul, deskripsi, kategori, tanggal,
   waktu, lokasi, kuota, dan status menggunakan Regex serta
   pemeriksaan nilai yang sesuai.

   Input valid ditandai dengan border hijau, sedangkan input tidak
   valid ditandai dengan border merah dan pesan kesalahan.
   Pengiriman formulir yang tidak valid dicegah menggunakan
   `event.preventDefault()`.

4. **Live Search, Filter Status, dan Live Counter**

   Memungkinkan pengguna mencari event berdasarkan judul,
   kategori, dan lokasi serta melakukan filter berdasarkan status
   event tanpa reload halaman.

   Jumlah data yang tampil dan nomor urut tabel diperbarui
   secara dinamis melalui manipulasi DOM.

5. **Live Preview**

   Menampilkan pratinjau informasi event secara langsung ketika
   pengguna mengisi atau mengubah formulir tambah dan edit event.

6. **Anti-XSS**

   Menggunakan `textContent` untuk menampilkan pesan validasi,
   detail event, dan pratinjau sehingga input pengguna tidak
   diinterpretasikan sebagai kode HTML pada bagian tersebut.

### 5.2 Modul Panitia - Emilia

Berkas JavaScript: `public/js/modul-panitia.js`

1. **Custom Modal**

   Menampilkan modal konfirmasi sebelum data panitia dihapus
   menggunakan `classList`. Modal dapat ditutup melalui tombol
   Batal, klik area luar modal, dan keyboard Escape.

2. **Event Delegation**

   Menangani klik tombol Hapus pada daftar panitia menggunakan
   event listener pada elemen induk dan `event.target.closest()`.

3. **Validasi Regex Real-Time**

   Menerapkan validasi formulir tambah dan edit panitia
   menggunakan Regular Expressions pada input NIM, divisi,
   dan jabatan.

   Pesan kesalahan ditampilkan secara aman menggunakan
   `textContent`.

4. **Live Search**

   Menyaring data panitia secara langsung berdasarkan kata
   pencarian menggunakan event `input` dan manipulasi DOM
   tanpa reload halaman.

### 5.3 Modul Peserta - Sisilia

Berkas JavaScript: `public/js/modul-peserta.js`

1. **Custom Modal**

   Menampilkan modal detail peserta dan konfirmasi penghapusan
   menggunakan `classList` tanpa menggunakan `alert()` atau
   `confirm()` bawaan browser.

   Modal dapat ditutup dengan tombol Batal, klik area luar
   modal, dan keyboard Escape.

2. **Event Delegation**

   Menangani aksi pada tabel peserta menggunakan event listener
   pada elemen induk melalui `addEventListener()` dan
   `event.target.closest()`.

3. **Validasi Regex Real-Time**

   Menerapkan validasi pada formulir tambah dan edit peserta
   menggunakan Regular Expressions pada NIM, nomor HP, dan email
   yang disesuaikan dengan aturan validasi aplikasi.

4. **Live Search dan Live Counter**

   Menyaring baris tabel peserta secara langsung menggunakan
   event `input` tanpa reload halaman serta memperbarui jumlah
   data yang ditampilkan secara otomatis.

5. **Anti-XSS**

   Menampilkan pesan validasi dan output dinamis secara aman
   menggunakan `textContent`.

### 5.4 Modul Tugas - Catherine

Berkas JavaScript: `public/js/tugas.js`

1. **Custom Modal**

   Menggantikan dialog konfirmasi hapus bawaan browser dengan
   modal interaktif menggunakan `classList`, `showModal()`,
   dan `close()`.

2. **Event Delegation**

   Mengelola aksi penghapusan pada tabel tugas melalui satu
   event listener pada elemen induk dengan menggunakan
   `addEventListener()` dan `event.target.closest()`.

3. **Validasi Regex Real-Time**

   Menerapkan validasi formulir tambah dan edit tugas menggunakan
   Regular Expressions melalui event `input` dan `submit`.

   Input valid ditandai dengan border hijau, sedangkan input
   tidak valid ditandai dengan border merah dan pesan kesalahan
   yang ditampilkan menggunakan `textContent`.

4. **Live Search**

   Menampilkan atau menyembunyikan baris tabel berdasarkan kata
   pencarian menggunakan event `input` dan `includes()` tanpa
   reload halaman.

5. **Toast Notification**

   Menampilkan notifikasi keberhasilan tambah, edit, dan hapus
   tugas yang menghilang secara otomatis menggunakan
   `setTimeout()` dan `classList`.

## 6. Penerapan JavaScript ES6+ dan DOM

Modernisasi frontend memanfaatkan berbagai fitur JavaScript
dan API DOM untuk meningkatkan efisiensi serta interaktivitas
aplikasi, antara lain:

### JavaScript ES6+

- `const` dan `let`
- Arrow function
- Template literals
- Destructuring
- Spread operator
- Array methods seperti `map()`, `filter()`, dan `forEach()`
- Optional chaining
- Regular Expressions

### Manipulasi DOM dan Event Handling

- `querySelector()` dan `querySelectorAll()`
- `addEventListener()`
- `event.target.closest()`
- `classList.add()`
- `classList.remove()`
- `classList.toggle()`
- `textContent`
- `event.preventDefault()`
- Event `input`, `click`, `submit`, dan `keydown`

Setiap modul menerapkan teknik tersebut sesuai kebutuhan
dan fitur yang dikembangkan.

## 7. MILESTONE 2 – INTEGRASI RESTFUL JSON API DAN FETCH API

Milestone 2 merupakan kelanjutan dari Milestone 1 dengan
mengintegrasikan antarmuka frontend, backend Express.js,
dan database MySQL melalui RESTful JSON API.

Seluruh operasi pengelolaan data dikembangkan menggunakan
Fetch API dan async/await untuk mendukung operasi CRUD,
pencarian, dan filter tanpa reload halaman secara penuh.

Base URL: `http://localhost:3000`

Request POST dan PUT menggunakan header
`Content-Type: application/json`.

Contoh respons JSON berikut bersifat ilustratif. Beberapa
objek data disingkat agar mudah dibaca. Respons sebenarnya
mengikuti implementasi API dan isi database.

### 7.1 Modul Event – Adelia

**Penanggung Jawab:** Made Adelia Febriana  
**NIM:** 42530007  
**Branch:** `feature/api-event-adel`

#### Pengembangan Fitur

| Berkas | Fungsi |
|---|---|
| `models/eventModel.js` | Operasi CRUD database menggunakan prepared statement |
| `controllers/eventApiController.js` | Pengelolaan respons REST API |
| `controllers/eventController.js` | Rendering halaman Event |
| `middlewares/eventValidation.js` | Validasi input dan ID pada server |
| `routes/eventApiRoutes.js` | Endpoint REST API Event |
| `routes/eventRoutes.js` | Route halaman Event |
| `public/js/modul-event.js` | Fetch API, Zero Reload, dan UI State |
| `views/pages/event/index.ejs` | Daftar Event |
| `views/pages/event/form.ejs` | Reusable modal form |
| `public/css/style.css` | Tampilan antarmuka Event |

#### Kontrak REST API Event

| Method | Endpoint | Fungsi | HTTP Status |
|---|---|---|---|
| GET | `/api/event` | Mengambil daftar event | 200, 500 |
| GET | `/api/event/:id` | Mengambil detail event | 200, 404, 500 |
| POST | `/api/event` | Menambah event | 201, 400, 500 |
| PUT | `/api/event/:id` | Memperbarui event | 200, 400, 404, 500 |
| DELETE | `/api/event/:id` | Menghapus event | 200, 404, 409, 500 |

Parameter `q` digunakan untuk pencarian berdasarkan judul,
kategori, lokasi, atau deskripsi. Parameter `status`
digunakan untuk menyaring status event.

Contoh: `/api/event?q=seminar&status=dibuka`

#### Contoh Request Body POST dan PUT

```json
{
  "judul": "Seminar Teknologi",
  "deskripsi": "Seminar teknologi digital",
  "kategori": "Akademik",
  "tanggal": "2027-01-15",
  "waktu": "09:00",
  "lokasi": "Kampus",
  "kuota": 100,
  "status": "dibuka"
}
```

#### Contoh Response JSON

| Operasi | Response |
|---|---|
| GET Daftar (200) | `{"sukses":true,"pesan":"Data event berhasil dimuat.","total":0,"data":[]}` |
| GET Detail (200) | `{"sukses":true,"pesan":"Detail event berhasil dimuat.","data":{"id":1,"judul":"Seminar Teknologi"}}` |
| POST (201) | `{"sukses":true,"pesan":"Event berhasil ditambahkan.","insertId":1,"data":{"id":1,"judul":"Seminar Teknologi"}}` |
| PUT (200) | `{"sukses":true,"pesan":"Event berhasil diperbarui.","data":{"id":1,"kuota":120}}` |
| DELETE (200) | `{"sukses":true,"pesan":"Event berhasil dihapus.","data":{"id":1}}` |

Contoh respons error 404:

```json
{
  "sukses": false,
  "pesan": "Event tidak ditemukan."
}
```

#### Integrasi Frontend

- CRUD menggunakan Fetch API dan async/await.
- Live search menggunakan debounce 350 ms.
- Filter status melalui query parameter API.
- Reusable modal untuk tambah dan edit event.
- Implementasi lima UI State.
- Pencegahan double submit.
- DocumentFragment dan replaceChildren.
- Pemeriksaan hari libur nasional pada tanggal event.

### 7.2 Modul Panitia – Emilia

**Penanggung Jawab:** Gusti Ayu Emilia Artika  
**NIM:** 42530023  
**Branch:** `feature/api-panitia-emilia`

#### Pengembangan Fitur

| Berkas | Fungsi |
|---|---|
| `models/panitiaModel.js` | Operasi CRUD dan pencarian panitia |
| `controllers/panitiaController.js` | Validasi dan pengelolaan REST API |
| `routes/apiPanitiaRoutes.js` | Endpoint REST API Panitia |
| `routes/panitiaRoutes.js` | Route halaman Panitia |
| `public/js/modul-panitia.js` | Fetch API, Zero Reload, dan UI State |
| `views/pages/panitia/index.ejs` | Daftar dan form Panitia |
| `public/css/style.css` | Tampilan antarmuka |

#### Kontrak REST API Panitia

| Method | Endpoint | Fungsi | HTTP Status |
|---|---|---|---|
| GET | `/api/event/:eventId/panitia` | Daftar panitia | 200, 404, 500 |
| GET | `/api/event/:eventId/panitia/:id` | Detail panitia | 200, 404, 500 |
| POST | `/api/event/:eventId/panitia` | Tambah panitia | 201, 400, 404, 500 |
| PUT | `/api/event/:eventId/panitia/:id` | Edit panitia | 200, 400, 404, 500 |
| DELETE | `/api/event/:eventId/panitia/:id` | Hapus panitia | 200, 404, 500 |

Parameter `eventId` menentukan event, sedangkan parameter
`q` digunakan untuk pencarian berdasarkan nama, NIM,
divisi, dan jabatan.

Contoh: `/api/event/1/panitia?q=Budi`

#### Contoh Request Body POST dan PUT

```json
{
  "nama": "Budi",
  "nim": "42530001",
  "divisi": "Acara",
  "jabatan": "Anggota",
  "jenis_kelamin": "Laki-laki"
}
```

#### Contoh Response JSON

| Operasi | Response |
|---|---|
| GET Daftar (200) | `{"sukses":true,"pesan":"Data berhasil dimuat.","total":0,"data":[]}` |
| GET Detail (200) | `{"sukses":true,"pesan":"Data berhasil dimuat.","data":{"id":1,"nama":"Budi","event_id":1}}` |
| POST (201) | `{"sukses":true,"pesan":"Panitia berhasil ditambahkan.","insertId":1,"data":{"id":1,"nama":"Budi"}}` |
| PUT (200) | `{"sukses":true,"pesan":"Panitia berhasil diperbarui.","data":{"id":1,"jabatan":"Koordinator"}}` |
| DELETE (200) | `{"sukses":true,"pesan":"Panitia berhasil dihapus."}` |

Contoh respons error 404:

```json
{
  "sukses": false,
  "pesan": "Panitia tidak ditemukan."
}
```

#### Integrasi Frontend

- CRUD menggunakan Fetch API tanpa reload halaman.
- Live search menggunakan debounce.
- Validasi input pada frontend dan backend.
- Implementasi lima UI State.
- Pencegahan double submit.
- Form tambah dan edit terintegrasi dalam halaman.

### 7.3 Modul Peserta – Sisilia

**Penanggung Jawab:** Sisilia Putri Hambut  
**NIM:** 42530010  
**Branch:** `feature/api-peserta-sisil`

#### Pengembangan Fitur

| Berkas | Fungsi |
|---|---|
| `routes/apipesertaRouters.js` | Endpoint REST API Peserta |
| `routes/pesertaRoutes.js` | Route halaman Peserta |
| `public/js/modul-peserta.js` | Fetch API, Zero Reload, dan UI State |
| `views/pages/peserta/` | Antarmuka modul Peserta |
| `app.js` | Registrasi API dan middleware |

#### Kontrak REST API Peserta

| Method | Endpoint | Fungsi | HTTP Status |
|---|---|---|---|
| GET | `/api/peserta` | Daftar peserta | 200, 500 |
| GET | `/api/peserta/:id` | Detail peserta | 200, 400, 404, 500 |
| POST | `/api/peserta` | Tambah peserta | 201, 400, 500 |
| PUT | `/api/peserta/:id` | Edit peserta | 200, 400, 404, 500 |
| DELETE | `/api/peserta/:id` | Hapus peserta | 200, 400, 404, 500 |

Parameter `q` digunakan untuk pencarian berdasarkan
nama atau email.

Contoh: `/api/peserta?q=Budi`

#### Contoh Request Body POST dan PUT

```json
{
  "nama": "Budi Santoso",
  "email": "budi@mail.com"
}
```

#### Contoh Response JSON

| Operasi | Response |
|---|---|
| GET Daftar (200) | `{"sukses":true,"pesan":"Data berhasil dimuat","total":0,"data":[]}` |
| GET Detail (200) | `{"sukses":true,"pesan":"Detail data ditemukan","total":1,"data":{"id":1,"nama":"Budi Santoso"}}` |
| POST (201) | `{"sukses":true,"pesan":"Data peserta berhasil ditambahkan","total":1,"insertId":1,"data":{"id":1,"nama":"Budi Santoso"}}` |
| PUT (200) | `{"sukses":true,"pesan":"Data peserta berhasil diperbarui","total":1,"data":{"id":1,"nama":"Budi Santoso Edit"}}` |
| DELETE (200) | `{"sukses":true,"pesan":"Data peserta berhasil dihapus","total":1}` |

Contoh respons error 404:

```json
{
  "sukses": false,
  "pesan": "Data peserta tidak ditemukan."
}
```

#### Integrasi Frontend

- Operasi CRUD menggunakan Fetch API.
- Live search menggunakan debounce.
- Validasi input pada server.
- Implementasi lima UI State.
- Penanganan error dan retry.
- Pencegahan double submit.
- Rendering data menggunakan textContent.

Catatan verifikasi: payload POST dan PUT serta nama file
router perlu dicocokkan dengan implementasi akhir modul
Peserta. Pastikan kolom wajib NIM dan prodi pada skema
database akhir telah ditangani.

### 7.4 Modul Tugas – Catherine

**Penanggung Jawab:** Catherine Soenarjo  
**NIM:** 42530026  
**Branch:** `feature/api-tugas-catherine`

#### Pengembangan Fitur

| Berkas | Fungsi |
|---|---|
| `models/tugasModel.js` | Operasi CRUD dan pencarian tugas |
| `controllers/tugasController.js` | Rendering halaman dan validasi |
| `controllers/api/apiTugasController.js` | Pengelolaan REST API |
| `routes/api/apiTugas.js` | Endpoint REST API Tugas |
| `public/js/modul-tugas.js` | Fetch API, Zero Reload, dan UI State |
| `views/pages/tugas/main-task.ejs` | Daftar tugas |
| `views/pages/tugas/form.ejs` | Form tambah dan edit |
| `public/css/style.css` | Tampilan antarmuka |

#### Kontrak REST API Tugas

| Method | Endpoint | Fungsi | HTTP Status |
|---|---|---|---|
| GET | `/api/tugas?event_id=1` | Daftar tugas | 200, 400, 404, 500 |
| GET | `/api/tugas/:id?event_id=1` | Detail tugas | 200, 400, 404, 500 |
| POST | `/api/tugas?event_id=1` | Tambah tugas | 201, 400, 404, 500 |
| PUT | `/api/tugas/:id?event_id=1` | Edit tugas | 200, 400, 404, 500 |
| DELETE | `/api/tugas/:id?event_id=1` | Hapus tugas | 200, 400, 404, 500 |

Parameter `event_id` digunakan untuk menentukan event.
Parameter `q`, `divisi`, dan `status` digunakan untuk
pencarian dan filter data tugas.

#### Contoh Request Body POST dan PUT

```json
{
  "nama_task": "Persiapan konsumsi",
  "divisi": "Konsumsi",
  "prioritas": "tinggi",
  "tgl_deadline": "2026-12-30",
  "status_task": "belum",
  "panitia_id": null
}
```

#### Contoh Response JSON

| Operasi | Response |
|---|---|
| GET Daftar (200) | `{"sukses":true,"pesan":"Daftar tugas dimuat.","total":0,"data":[]}` |
| GET Detail (200) | `{"sukses":true,"pesan":"Detail tugas dimuat.","data":{"id":21,"nama_task":"Persiapan konsumsi"}}` |
| POST (201) | `{"sukses":true,"pesan":"Tugas berhasil ditambahkan.","insertId":21,"data":{"id":21,"nama_task":"Persiapan konsumsi"}}` |
| PUT (200) | `{"sukses":true,"pesan":"Tugas berhasil diperbarui.","data":{"id":21,"status_task":"proses"}}` |
| DELETE (200) | `{"sukses":true,"pesan":"Tugas berhasil dihapus.","data":null}` |

Contoh respons error 404:

```json
{
  "sukses": false,
  "pesan": "Tugas tidak ditemukan."
}
```

#### Integrasi Frontend

- CRUD menggunakan Fetch API tanpa reload halaman.
- Live search dan filter secara asinkron.
- Implementasi lima UI State.
- Pencegahan double submit.
- Toast Notification.
- Pemeriksaan hari libur nasional pada tanggal deadline.

### 7.5 Implementasi Fetch API dan Zero Reload

Komunikasi frontend dan backend menggunakan Fetch API
dengan async/await pada operasi CRUD dan pencarian.

Pengiriman form tradisional dicegah menggunakan
event.preventDefault(). Setelah operasi berhasil, data
diperbarui melalui API dan manipulasi DOM tanpa
memuat ulang halaman secara penuh.

### 7.6 Implementasi Lima UI State

| UI State | Fungsi |
|---|---|
| Idle | Kondisi awal sebelum data dimuat |
| Loading | Indikator proses request berlangsung |
| Success | Menampilkan data atau pesan keberhasilan |
| Empty | Menampilkan pesan jika data kosong |
| Error + Retry | Menampilkan pesan kesalahan dan tombol Coba Lagi |

### 7.7 Validasi dan Keamanan Database

- Validasi Regex secara real-time pada frontend.
- Validasi ulang input pada backend.
- Query SQL berparameter menggunakan placeholder `?`.
- Prepared statement melalui pool.execute() pada modul terkait.
- Penggunaan textContent untuk rendering data yang aman.
- Pemeriksaan HTTP status menggunakan response.ok.
- Penanganan kesalahan menggunakan try, catch, dan finally.
- Pencegahan double submit.
- Respons error tanpa membocorkan detail internal database.

Contoh respons kesalahan server:

```json
{
  "sukses": false,
  "pesan": "Terjadi kesalahan pada server."
}
```

### 5.8 Integrasi Public REST API Eksternal

**Nama API:** API Hari Libur Indonesia

**Endpoint:**  
https://api-harilibur.vercel.app/api?year=2027

Parameter tahun disesuaikan dengan tanggal yang dipilih.

**Dokumentasi:**  
https://github.com/kresnasatya/api-harilibur

#### Tujuan Integrasi

API digunakan untuk membantu penentuan jadwal event dan
deadline tugas dengan menyediakan informasi mengenai
hari libur nasional.

#### Penerapan

| Modul | Fungsi |
|---|---|
| Event | Memeriksa tanggal pelaksanaan event |
| Tugas | Memeriksa tanggal deadline tugas |

#### Cara Kerja

- API diakses langsung melalui Fetch API pada frontend.
- Tahun diperoleh dari tanggal yang dipilih pengguna.
- Data kalender diperiksa menggunakan method find().
- Hasil pemeriksaan ditampilkan menggunakan textContent.
- Loading State ditampilkan saat request berlangsung.
- Error State ditampilkan jika API gagal diakses.
- Tombol Cek Lagi disediakan untuk mengulangi request.
- Kegagalan API eksternal tidak menghalangi penyimpanan
  selama API internal masih dapat diakses.
- Pemeriksaan dilakukan tanpa reload halaman.

### 7.9 Panduan Pengujian Milestone 2

| Skenario Pengujian | Hasil yang Diharapkan |
|---|---|
| GET daftar dan detail | HTTP 200 |
| POST data valid | HTTP 201 |
| PUT data valid | HTTP 200 |
| DELETE data | HTTP 200 |
| Input tidak valid | HTTP 400 |
| ID valid tetapi tidak ditemukan | HTTP 404 |
| Gangguan database | HTTP 500 |
| CRUD dan pencarian | Tanpa reload halaman |
| Data tidak tersedia | Empty State |
| Jaringan lambat | Loading State |
| Request gagal | Error State dan Retry |
| Pengiriman berulang | Double submit dicegah |
| Pengujian SQL Injection | Input diproses sebagai parameter |
| Pengujian XSS | Data tidak dieksekusi sebagai skrip |
| Pemilihan tanggal | Informasi hari libur ditampilkan |
| API eksternal gagal | Pesan kesalahan dan tombol Retry |

Pengujian endpoint dilakukan menggunakan Postman atau
Thunder Client. Pengujian Zero Reload dilakukan melalui
Chrome DevTools pada tab Network dengan filter Fetch/XHR
dan Doc.

Tabel tersebut merupakan skenario dan hasil yang diharapkan,
bukan pernyataan bahwa seluruh pengujian telah lulus.

---

## 8. Panduan Instalasi Lokal

### Prasyarat

- Node.js dan npm.
- MySQL.
- Git.
- Visual Studio Code atau editor lainnya.

### Langkah 1 – Clone Repository

```bash
git clone https://github.com/adeliafebriana152-beep/pemweb-uas-kelompok-08.git
cd pemweb-uas-kelompok-08
```

### Langkah 2 – Instal Dependensi

```bash
npm install
```

### Langkah 3 – Konfigurasi Environment

Salin file .env.example menjadi .env.

Git Bash, Linux, atau macOS:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Sesuaikan konfigurasi database:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=db_pemweb_uts_kelompok_8
```

Isi DB_PASSWORD sesuai konfigurasi MySQL lokal.

### Langkah 4 – Import Database

1. Aktifkan MySQL.
2. Buka MySQL Workbench atau phpMyAdmin.
3. Import file Database.sql.
4. Pastikan database dan tabel tersedia.

Lakukan backup apabila database dengan nama yang sama
sudah tersedia.

### Langkah 5 – Jalankan Aplikasi

```bash
npm run dev
```

Buka aplikasi melalui browser:

http://localhost:3000

---

## 9. Git Workflow dan Kolaborasi Tim

### 9.1 Branch Utama

| Branch | Fungsi |
|---|---|
| main | Versi stabil aplikasi |
| development | Integrasi hasil pengembangan seluruh anggota |

### 9.2 Branch Milestone 1

| Branch | Modul |
|---|---|
| feature/frontend-event-adel | Event |
| feature/frontend-panitia-emilia | Panitia |
| feature/frontend-peserta-sisilia | Peserta |
| feature/frontend-tugas-catherine | Tugas |

### 9.3 Branch Milestone 2

| Branch | Modul |
|---|---|
| feature/api-event-adel | Event |
| feature/api-panitia-emilia | Panitia |
| feature/api-peserta-sisil | Peserta |
| feature/api-tugas-catherine | Tugas |

### 9.4 Alur Kolaborasi

1. Pengembangan dilakukan pada branch fitur masing-masing.
2. Perubahan dibuat melalui commit secara bertahap.
3. Branch fitur di-push ke GitHub.
4. Pull Request dibuat menuju development.
5. Anggota kelompok melakukan Peer Code Review.
6. Seluruh modul diintegrasikan dan diuji bersama.
7. Development di-merge ke main.
8. Versi final ditandai menggunakan Git Tag.

### 9.5 Git Tag Milestone 2

Nama tag:

`v2.0-milestone2`

Tag dibuat pada versi final branch main setelah proses
integrasi, review, dan pengujian seluruh modul selesai.
Tag dapat dibuat melalui GitHub Release atau terminal.

### 9.6 Keamanan Repository

File .env dan folder node_modules/ dikecualikan dari
repository melalui .gitignore.

File .env.example digunakan sebagai contoh konfigurasi
tanpa menyertakan kredensial database pribadi.

---

## 10. Kesimpulan

Milestone 1 Eventify berfokus pada modernisasi frontend
menggunakan JavaScript ES6+, manipulasi DOM, Custom Modal,
Event Delegation, dan validasi Regex.

Milestone 2 melanjutkan pengembangan tersebut melalui
integrasi RESTful JSON API, Fetch API, Zero Reload,
lima UI State, validasi server, keamanan database,
serta Public REST API Hari Libur Nasional.

Seluruh proses pengembangan dilakukan secara kolaboratif
menggunakan Git dan GitHub melalui branch fitur,
commit bertahap, Pull Request, dan Peer Code Review.
