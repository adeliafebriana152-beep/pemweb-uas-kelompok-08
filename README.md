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

## 4. Pembagian Modul Frontend Anggota

| Anggota | Modul | Berkas JavaScript | Fitur Interaktivitas DOM/Regex |
|---|---|---|---|
| Adelia | Event | `public/js/modul-event.js` | Custom Modal Detail dan Hapus, Event Delegation, Validasi Regex Real-Time, Live Search, Filter Status, Live Counter, Live Preview, dan Anti-XSS. |
| Emilia | Panitia | `public/js/modul-panitia.js` | Custom Modal Hapus, Event Delegation, Validasi Regex Real-Time pada NIM, Divisi, dan Jabatan, Live Search, serta Anti-XSS. |
| Sisilia | Peserta | `public/js/modul-peserta.js` | Custom Modal Detail dan Hapus, Event Delegation, Validasi Regex Real-Time pada NIM, Nomor HP, dan Email, Live Search, Live Counter, serta Anti-XSS. |
| Catherine | Tugas | `public/js/tugas.js` | Custom Modal Hapus, Event Delegation, Validasi Regex Real-Time, Live Search, Toast Notification, serta pesan validasi menggunakan textContent. |

## 5. Implementasi Modernisasi Frontend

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

### 7.2 Modul Panitia - Emilia
## Modul Panitia – Milestone 2

**Penanggung Jawab:** [Gusti Ayu Emilia Artika] ([42530023])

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

### 2. Kontrak REST API

| Method | Endpoint | Keterangan | Status Code |
|---|---|---|---|
| GET | `/api/event/:eventId/panitia?q=...` | Menampilkan dan mencari data panitia | 200, 404, 500 |
| GET | `/api/event/:eventId/panitia/:id` | Menampilkan detail panitia | 200, 404, 500 |
| POST | `/api/event/:eventId/panitia` | Menambahkan panitia | 201, 400, 404, 500 |
| PUT | `/api/event/:eventId/panitia/:id` | Memperbarui panitia | 200, 400, 404, 500 |
| DELETE | `/api/event/:eventId/panitia/:id` | Menghapus panitia | 200, 404, 500 |

Parameter `eventId` digunakan untuk menentukan event, sedangkan parameter `q` bersifat opsional untuk pencarian data panitia.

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

#### Contoh Respons GET Daftar (200 OK)

```json
{
  "sukses": true,
  "pesan": "Data berhasil dimuat.",
  "total": 0,
  "data": []
}
```

#### Contoh Respons GET Detail (200 OK)

```json
{
  "sukses": true,
  "data": {
    "id": 1,
    "nama": "Budi",
    "nim": "42530001",
    "divisi": "Acara",
    "jabatan": "Anggota",
    "jenis_kelamin": "Laki-laki",
    "event_id": 1
  }
}
```

#### Contoh Respons POST (201 Created)

```json
{
  "sukses": true,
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
}
```

#### Contoh Respons PUT (200 OK)

```json
{
  "sukses": true,
  "pesan": "Panitia berhasil diperbarui.",
  "data": {
    "id": 1,
    "nama": "Budi",
    "nim": "42530001",
    "divisi": "Acara",
    "jabatan": "Koordinator",
    "jenis_kelamin": "Laki-laki",
    "event_id": 1
  }
}
```

#### Contoh Respons DELETE (200 OK)

```json
{
  "sukses": true,
  "pesan": "Panitia berhasil dihapus."
}
```

#### Contoh Respons Error (404 Not Found)

```json
{
  "sukses": false,
  "pesan": "Panitia tidak ditemukan."
}
```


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