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

### 7.3 Modul Peserta - Sisilia
**Penanggung Jawab:** Sisilia (42530010)
#### 1. Pengembangan Fitur

| Berkas | Fitur yang Diimplementasikan |
|---|---|
| `app.js` | Mengaktifkan middleware `express.json()` serta mendaftarkan router REST API `/api/peserta` dan penanganan error JSON agar terpisah dari rute halaman EJS. |
| `routes/apipesertaRouters.js` | Mendefinisikan lima endpoint RESTful JSON API (`GET`, `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id`) menggunakan Prepared Statement (`?`), validasi server, amplop JSON konsisten, dan status HTTP yang sesuai. |
| `routes/pesertaRoutes.js` | Menyesuaikan rute halaman EJS modul peserta agar tetap berjalan berdampingan dengan endpoint JSON API. |
| `public/js/modul-peserta.js` | Menerapkan CRUD tanpa reload (*zero-reload*) menggunakan Fetch API (`async/await`), penanganan error dengan `try...catch...finally`, pemeriksaan `res.ok`, 5 UI State (*Idle, Loading, Success, Empty, Error + Retry*), anti-double submit, pencarian *live search* dengan *debounce*, serta render data aman menggunakan `DocumentFragment`, `textContent`, dan `replaceChildren()`. |

Fitur Milestone 1 seperti Custom Modal, Event Delegation, dan Validasi Regex Real-Time tetap dipertahankan.

#### 2. Kontrak REST API

| Method | Endpoint | Keterangan | Status Code |
|---|---|---|---|
| GET | `/api/peserta?q=...` | Mengambil dan mencari daftar peserta | 200, 500 |
| GET | `/api/peserta/:id` | Mengambil detail satu peserta | 200, 400, 404, 500 |
| POST | `/api/peserta` | Menambahkan data peserta baru | 201, 400, 500 |
| PUT | `/api/peserta/:id` | Memperbarui data peserta berdasarkan ID | 200, 400, 404, 500 |
| DELETE | `/api/peserta/:id` | Menghapus data peserta berdasarkan ID | 200, 400, 404, 500 |

Parameter `q` bersifat opsional untuk pencarian data berdasarkan nama atau email menggunakan `LIKE ?`.

##### Contoh Request Body POST dan PUT

```json
{
  "nama": "Budi Santoso",
  "email": "budi@mail.com"
}
```

##### Contoh Respons GET Daftar (200 OK)
### 7.2 Modul Panitia - Emilia
## Modul Panitia – Milestone 2

**Penanggung Jawab:** [Gusti Ayu Emilia Artika] ([42530023])
## 7. Implementasi Milestone 2 – Integrasi RESTful JSON API dan Fetch API ##
Milestone 2 melanjutkan pengembangan frontend pada Milestone 1 dengan menghubungkan antarmuka aplikasi ke RESTful JSON API. Modul Event menggunakan Express.js dan MySQL sebagai backend serta Fetch API sebagai sarana komunikasi asinkron antara frontend dan backend.

### 7.1 Modul Event - Adelia

**Nama:** Made Adelia Febriana  
**NIM:** 42530007  
**Branch:** `feature/api-event-adel`

Pada Milestone 2, modul Event dikembangkan menggunakan
RESTful JSON API berbasis Express.js dan Fetch API untuk
mendukung operasi CRUD tanpa reload halaman.

#### RESTful JSON API

| Method | Endpoint | Fungsi | HTTP Status |
|---|---|---|---|
| GET | `/api/event` | Daftar event | 200, 500 |
| GET | `/api/event/:id` | Detail event | 200, 404, 500 |
| POST | `/api/event` | Tambah event | 201, 400, 500 |
| PUT | `/api/event/:id` | Edit event | 200, 400, 404, 500 |
| DELETE | `/api/event/:id` | Hapus event | 200, 404, 409, 500 |

Endpoint GET mendukung parameter `q` untuk pencarian
dan `status` untuk filter event.

Penanggung jawab: Made Adelia Febriana (42530007).
### 7.3 Modul Tugas - Catherine

*Nama:* Catherine Soenarjo  
*NIM:* 42530026
*Branch:* feature/api-tugas-catherine

### 1. Pengembangan Fitur

| Berkas | Fitur yang Diimplementasikan |
|---|---|
| `models/panitiaModel.js` | Mengembangkan pencarian berdasarkan nama, NIM, divisi, dan jabatan menggunakan `LIKE ?`. |
| `controllers/panitiaController.js` | Menambahkan fungsi CRUD REST API, validasi server, respons JSON, dan HTTP status code. |
| `routes/apiPanitiaRoutes.js` | Mendefinisikan lima endpoint REST API Panitia. |
| `app.js` | Mendaftarkan route REST API Panitia dan menggunakan `express.json()`. |
| `public/js/modul-panitia.js` | Menerapkan CRUD tanpa reload menggunakan Fetch API, live search dengan debounce, manipulasi DOM, 5 UI State, dan anti-double submit. |
| `views/pages/panitia/index.ejs` | Menggabungkan tabel dan form Tambah serta Edit dalam satu halaman. |
| `public/css/style.css` | Menambahkan tampilan UI State dan spinner loading khusus modul Panitia. |

Fitur Milestone 1 seperti Custom Modal, Event Delegation, dan Validasi Regex Real-Time tetap dipertahankan.
| `models/tugasModel.js` | Menambahkan pencarian data berdasarkan nama tugas menggunakan `LIKE ?` dan prepared statement. |
| `controllers/tugasController.js` | Menyesuaikan render halaman dan menggunakan kembali fungsi validasi backend. |
| `controllers/api/apiTugasController.js` | Menangani operasi CRUD melalui REST API dengan respons JSON yang konsisten, validasi server, dan HTTP status code yang sesuai. |
| `routes/api/apiTugas.js` | Mendefinisikan lima endpoint REST API dan menangani kesalahan server. |
| `public/js/modul-tugas.js` | Menerapkan CRUD tanpa reload menggunakan Fetch API dan `async/await`, penanganan error dengan `try...catch...finally`, pemeriksaan `res.ok`, 5 UI State, anti-double submit, live search dengan debounce, filter otomatis, serta render data menggunakan `DocumentFragment`, `textContent`, dan `replaceChildren()`. |
| `main-task.ejs` dan `form.ejs` | Menggabungkan tampilan daftar dan formulir menggunakan EJS `include` serta mengatur tampilannya melalui manipulasi DOM. |
| `public/css/style.css` | Menambahkan tampilan loading dan menyesuaikan tampilan formulir serta tombol ketika proses berlangsung. |

Fitur Milestone 1 seperti Custom Modal, Event Delegation, Validasi Regex Real-Time, dan Toast Notification tetap dipertahankan.

### 2. Kontrak REST API

| Method | Endpoint | Keterangan | Status Code |
|---|---|---|---|
| GET | `/api/event/:eventId/panitia?q=...` | Menampilkan dan mencari data panitia | 200, 404, 500 |
| GET | `/api/event/:eventId/panitia/:id` | Menampilkan detail panitia | 200, 404, 500 |
| POST | `/api/event/:eventId/panitia` | Menambahkan panitia | 201, 400, 404, 500 |
| PUT | `/api/event/:eventId/panitia/:id` | Memperbarui panitia | 200, 400, 404, 500 |
| DELETE | `/api/event/:eventId/panitia/:id` | Menghapus panitia | 200, 404, 500 |

Parameter `eventId` digunakan untuk menentukan event, sedangkan parameter `q` bersifat opsional untuk pencarian data panitia.
| GET | `/api/tugas?event_id=1&q=...` | Mengambil dan mencari daftar tugas | 200, 400, 404, 500 |
| GET | `/api/tugas/:id?event_id=1` | Mengambil detail tugas | 200, 400, 404, 500 |
| POST | `/api/tugas?event_id=1` | Menambahkan tugas | 201, 400, 404, 500 |
| PUT | `/api/tugas/:id?event_id=1` | Memperbarui tugas | 200, 400, 404, 500 |
| DELETE | `/api/tugas/:id?event_id=1` | Menghapus tugas | 200, 400, 404, 500 |

Parameter `event_id` wajib disertakan untuk menentukan event yang dipilih. Parameter `q`, `divisi`, dan `status` bersifat opsional untuk pencarian dan filter data.

#### Contoh Request Body POST dan PUT

```json
{
  "nama": "Budi",
  "nim": "42530001",
  "divisi": "Acara",
  "jabatan": "Anggota",
  "jenis_kelamin": "Laki-laki"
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

**200 OK**

```json
{
    "sukses": true,
    "pesan": "Data event berhasil dimuat.",
    "total": 0,
    "data": []
}
```

**404 Not Found**

```json
{
    "sukses": false,
    "pesan": "Event tidak ditemukan."
}
```

#### Fetch API dan Zero Reload

- Operasi CRUD menggunakan Fetch API dan async/await.
- Live search menggunakan debounce 350 ms.
- Filter status melalui query parameter API.
- Reusable modal untuk tambah dan edit event.
- Pemeriksaan response.ok dan penanganan error.
- DocumentFragment dan replaceChildren untuk pembaruan tabel.
- Pencegahan double submit.

#### Lima UI State

| State | Implementasi |
|---|---|
| Idle | Kondisi awal sebelum data dimuat |
| Loading | Spinner saat request berlangsung |
| Success | Data berhasil ditampilkan |
| Empty | Data tidak tersedia |
| Error | Pesan kesalahan dan tombol Coba Lagi |

#### Validasi dan Keamanan

- Validasi Regex secara real-time.
- Validasi input dan ID pada server.
- Prepared statement untuk mencegah SQL Injection.
- Penggunaan textContent untuk mencegah XSS pada rendering data.
- Respons error tanpa membocorkan detail internal server.

#### Pengujian

Pengujian API menggunakan Postman atau Thunder Client,
sedangkan pengujian Zero Reload menggunakan Chrome
DevTools pada tab Network dengan filter Fetch/XHR.


## 8. Panduan Instalasi Lokal
  "nama_task": "Persiapan konsumsi",
  "divisi": "Konsumsi",
  "prioritas": "tinggi",
  "tgl_deadline": "2026-12-30",
  "status_task": "belum",
  "panitia_id": null
}
```

#### Contoh Respons GET Daftar (200 OK)

```json
{
  "sukses": true,
  "pesan": "Data berhasil dimuat",
  "total": 1,
  "data": [
    {
      "id": 1,
      "nama": "Budi Santoso",
      "email": "budi@mail.com"
    }
  ]
}
```

##### Contoh Respons GET Detail (200 OK)
  "pesan": "Data berhasil dimuat.",
  "pesan": "Daftar tugas dimuat.",
  "total": 0,
  "data": []
}
```

#### Contoh Respons GET Detail (200 OK)

```json
{
  "sukses": true,
  "pesan": "Detail ditemukan",
  "total": 1,
  "data": {
    "id": 1,
    "nama": "Budi Santoso",
    "email": "budi@mail.com"
  }
}
```

##### Contoh Respons POST (201 Created)
  "data": {
    "id": 1,
    "nama": "Budi",
    "nim": "42530001",
    "divisi": "Acara",
    "jabatan": "Anggota",
    "jenis_kelamin": "Laki-laki",
  "pesan": "Detail tugas dimuat.",
  "data": {
    "id": 21,
    "nama_task": "Cek makanan",
    "divisi": "Konsumsi",
    "prioritas": "tinggi",
    "tgl_deadline": "2026-12-30",
    "status_task": "belum",
    "panitia_id": null,
    "event_id": 1
  }
}
```

#### Contoh Respons POST (201 Created)

```json
{
  "sukses": true,
  "pesan": "Tersimpan",
  "total": 1,
  "insertId": 1,
  "data": {
    "id": 1,
    "nama": "Budi Santoso",
    "email": "budi@mail.com"
  }
}
```

##### Contoh Respons PUT (200 OK)
  "pesan": "Panitia berhasil ditambahkan.",
  "insertId": 1,
  "data": {
    "id": 1,
    "nama": "Budi",
    "nim": "42530001",
    "divisi": "Acara",
    "jabatan": "Anggota",
    "jenis_kelamin": "Laki-laki",
    "event_id": 1
  }
  "pesan": "Tugas berhasil ditambahkan.",
  "data": {
    "id": 21,
    "nama_task": "Cek makanan",
    "divisi": "Konsumsi",
    "prioritas": "tinggi",
    "tgl_deadline": "2026-12-30",
    "status_task": "belum",
    "panitia_id": null,
    "event_id": 1
  },
  "insertId": 21
}
```

#### Contoh Respons PUT (200 OK)

```json
{
  "sukses": true,
  "pesan": "Diperbarui",
  "total": 1,
  "data": {
    "id": 1,
    "nama": "Budi Santoso Edit",
    "email": "budi@mail.com"
  }
}
```

##### Contoh Respons DELETE (200 OK)
  "pesan": "Panitia berhasil diperbarui.",
  "data": {
    "id": 1,
    "nama": "Budi",
    "nim": "42530001",
    "divisi": "Acara",
    "jabatan": "Koordinator",
    "jenis_kelamin": "Laki-laki",
  "pesan": "Tugas berhasil diperbarui.",
  "data": {
    "id": 21,
    "nama_task": "Cek makanan",
    "divisi": "Konsumsi",
    "prioritas": "tinggi",
    "tgl_deadline": "2026-12-30",
    "status_task": "proses",
    "panitia_id": null,
    "event_id": 1
  }
}
```

#### Contoh Respons DELETE (200 OK)

```json
{
  "sukses": true,
  "pesan": "Dihapus",
  "total": 1
}
```

##### Contoh Respons Error (400 / 404 / 500)
  "pesan": "Panitia berhasil dihapus."
  "pesan": "Tugas berhasil dihapus.",
  "data": null
}
```

#### Contoh Respons Error (404 Not Found)

```json
{
  "sukses": false,
  "pesan": "Data tidak ditemukan."
}
```
  "pesan": "Panitia tidak ditemukan."
}
```

  "pesan": "Tugas tidak ditemukan."
}
```

### 7.4 Integrasi Public REST API Eksternal

**Nama API:** API Hari Libur Indonesia

**URL:** https://api-harilibur.vercel.app/api

**Dokumentasi:** https://github.com/kresnasatya/api-harilibur

**Tujuan:** Membantu panitia mengetahui apakah tanggal deadline tugas bertepatan dengan hari libur nasional sehingga dapat mempertimbangkan jadwal pengerjaan tugas.

**Cara Kerja:**
- Mengakses API secara langsung dari frontend melalui `fetch()` berdasarkan tahun deadline yang dipilih.
- Menggunakan `find()` untuk mencari tanggal yang sesuai dengan hari libur nasional.
- Menampilkan informasi hari libur menggunakan `textContent`.
- Menampilkan loading state selama proses pengambilan data.
- Menggunakan `try...catch...finally` untuk menangani kegagalan permintaan.
- Menyediakan tombol Cek Lagi apabila API gagal diakses.
- Kegagalan API eksternal tidak menghalangi proses penyimpanan tugas selama server aplikasi tetap dapat diakses.

## 7. Panduan Instalasi Lokal

### Prasyarat

Pastikan perangkat telah memiliki:

- Node.js dan npm
- MySQL
- Git
- Visual Studio Code atau editor kode lainnya

### Langkah 1 - Clone Repository

```bash
git clone https://github.com/adeliafebriana152-beep/pemweb-uas-kelompok-08.git
```

Masuk ke direktori proyek:

```bash
cd pemweb-uas-kelompok-08
```

### Langkah 2 - Instal Dependensi

```bash
npm install
```

### Langkah 3 - Konfigurasi Environment

Salin file `.env.example` menjadi `.env`.

```bash
cp .env.example .env
```

Sesuaikan isi file `.env` dengan konfigurasi MySQL lokal:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=db_pemweb_uts_kelompok_8
```

Isi `DB_PASSWORD` sesuai password MySQL yang digunakan.

### Langkah 4 - Import Database

1. Aktifkan layanan MySQL.
2. Buka MySQL Workbench atau phpMyAdmin yang terhubung ke server.
3. Import file `Database.sql` dari direktori proyek.
4. Pastikan database dan tabel berhasil dibuat.

Lakukan backup apabila sebelumnya sudah memiliki data pada
database dengan nama yang sama.

### Langkah 5 - Menjalankan Aplikasi

```bash
npm run dev
```

Buka aplikasi melalui browser:

http://localhost:3000

## 8. Git Workflow dan Kolaborasi Tim

Pengembangan proyek menggunakan Git dan GitHub dengan pembagian
branch sebagai berikut:

- `main`: branch utama untuk versi stabil aplikasi.
- `development`: branch integrasi hasil pengembangan anggota.
- `feature/frontend-...`: branch pengembangan frontend masing-masing
  anggota sesuai modul yang menjadi tanggung jawabnya.

Alur pengembangan:

1. Setiap anggota mengembangkan modul pada branch fitur masing-masing.
2. Perubahan dibuat melalui commit secara bertahap.
3. Branch fitur di-push ke repository GitHub.
4. Setiap anggota mengajukan Pull Request menuju branch `development`.
5. Hasil pengembangan ditinjau dan diuji bersama.
6. Setelah integrasi berhasil, dibuat Pull Request dari
   `development` menuju `main`.

File `.env` dan folder `node_modules` tidak diunggah ke GitHub
untuk menjaga keamanan konfigurasi dan kebersihan repository.

## Kesimpulan

Modernisasi frontend Eventify dilakukan dengan menerapkan
JavaScript ES6+, manipulasi DOM, Custom Modal, Event Delegation,
validasi formulir berbasis Regex, dan interaktivitas tanpa reload
halaman.

Pengembangan ini ditujukan untuk meningkatkan kemudahan pengguna,
efisiensi interaksi, dan keamanan saat menampilkan data,
serta mendukung kolaborasi kelompok melalui penggunaan Git,
branch fitur, commit bertahap, dan Pull Request.