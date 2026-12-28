const ambil = selector => document.querySelector(selector);

const daftar = ambil('#daftar-tugas');
const form = ambil('#form-tugas');
const appTugas = ambil('#app-tugas');
const filter = ambil('#filter-tugas');

const API = '/api/tugas';
let tugas = [];
let idEdit = null;
let idHapus = null;
let requestTerakhir = 0;
let timerCari;
let timerToast;
let sibuk = false;

// Validasi (Milestone 1) 
if (form) {
  form.noValidate = true;

  const aturan = {
    nama_task: [/^.{1,150}$/, 'Isi nama tugas, maksimal 150 karakter.'],
    divisi: [/^(Konsumsi|Humas|PubDekDok|Kesekretariatan|Acara)$/, 'Pilih Konsumsi, Humas, PubDekDok, Kesekretariatan, atau Acara.'],
    prioritas: [/^(tinggi|sedang|rendah)$/, 'Pilih prioritas tugas.'],
    status_task: [/^(belum|proses|selesai)$/, 'Pilih status tugas.'],
    tgl_deadline: [/^\d{4}-\d{2}-\d{2}$/, 'Isi tanggal deadline yang valid.'],
    panitia_id: [/^(\d+)?$/, 'Pilih penanggung jawab dari daftar.']
  };

  const validasi = field => {
    const [pola, pesan] = aturan[field.name];
    const valid = pola.test(field.value.trim()) && field.validity.valid;

    field.classList.toggle('valid', valid);
    field.classList.toggle('invalid', !valid);
    field.setAttribute('aria-invalid', String(!valid));
    ambil('#error-' + field.name).textContent = valid ? '' : pesan;
  };

  form.addEventListener('input', event => {
    if (aturan[event.target.name]) validasi(event.target);
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (sibuk) return;

    form.querySelectorAll('input:not([type="hidden"]), select').forEach(validasi);
    const salah = form.querySelector('.invalid');

    if (salah) salah.focus();
    else simpanTugas();
  });
}

// Fetch API & UI (Milestone 2) 
const request = async (url, method = 'GET', body, ulang = muatTugas) => {
  if (sibuk) return;

  clearTimeout(timerCari);
  const nomor = ++requestTerakhir;
  sibuk = method !== 'GET' || url.startsWith(API + '/');

  const tombol = document.querySelectorAll('#app-tugas button, #tambah');
  tombol.forEach(btn => btn.disabled = sibuk);

  ambil('#muat').hidden = false;
  ambil('#error-api').hidden = true;

  try {
    const params = new URLSearchParams({
      event_id: appTugas.dataset.event
    });

    url += (url.includes('?') ? '&' : '?') + params;

    const res = await fetch(url, {
      method,
      signal: AbortSignal.timeout(15000),
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined
    });

    const hasil = await res.json().catch(() => ({}));

    if (!res.ok || !hasil.sukses) {
      throw new Error(hasil.pesan || 'HTTP Error ' + res.status);
    }

    if (nomor === requestTerakhir) return hasil;

  } catch (err) {
    if (nomor !== requestTerakhir) return;

    ambil('#error-api span').textContent =
      err.name === 'TypeError' || err.name === 'TimeoutError'
        ? 'Koneksi gagal. Periksa jaringan dan server.'
        : err.message;

    ambil('#error-api').hidden = false;
    ambil('#ulang').onclick = ulang;

  } finally {
    if (nomor === requestTerakhir) {
      sibuk = false;
      ambil('#muat').hidden = true;
      tombol.forEach(btn => btn.disabled = false);
    }
  }
};

// Toast Notif
const toast = pesan => {
  const el = ambil('#toast-tugas');

  el.textContent = pesan;
  el.hidden = false;
  el.classList.remove('tersembunyi');

  clearTimeout(timerToast);
  timerToast = setTimeout(() => el.classList.add('tersembunyi'), 3000);
};

const huruf = teks => teks.charAt(0).toUpperCase() + teks.slice(1);

const formatTanggal = str => new Date(str + 'T00:00:00').toLocaleDateString('id-ID', {
  day: 'numeric', month: 'short', year: 'numeric'
});

const buat = (tag, teks, kelas) => {
  const el = document.createElement(tag);
  if (teks !== undefined) el.textContent = teks;
  if (kelas) el.className = kelas;
  return el;
};

// Tampil Data
const tampilkanTugas = () => {
  const fragment = document.createDocumentFragment();

  tugas.forEach((t, i) => {
    const baris = buat('tr');
    baris.dataset.id = t.id;

    const prioritas = buat('td');
    prioritas.append(buat('span', huruf(t.prioritas), 'badge badge-' + t.prioritas));

    const status = buat('td');
    status.append(buat('span', huruf(t.status_task), 'badge badge-' + t.status_task));

    const pic = buat('td');
    if (t.nama_pic) pic.textContent = t.nama_pic;
    else pic.append(buat('span', 'Belum ditentukan', 'muted'));

    const tombolEdit = buat('button', 'Edit', 'btn btn-sm edit-tugas');
    const tombolHapus = buat('button', 'Hapus', 'btn btn-sm btn-danger hapus-tugas');

    tombolEdit.type = tombolHapus.type = 'button';

    const aksi = buat('td', undefined, 'aksi');
    aksi.append(tombolEdit, tombolHapus);

    baris.append(
      buat('td', i + 1),
      buat('td', t.nama_task, 'nama-tugas'),
      buat('td', t.divisi),
      prioritas,
      buat('td', formatTanggal(t.tgl_deadline)),
      status,
      pic,
      aksi
    );

    fragment.append(baris);
  });

  daftar.replaceChildren(fragment);

  const kosong = ambil('#hasil-kosong');
  kosong.hidden = tugas.length > 0;
  kosong.textContent = [...new FormData(filter).values()].some(Boolean)
    ? 'Tugas tidak ditemukan.' : 'Belum ada tugas';
};

// GET daftar
async function muatTugas() {
  const params = new URLSearchParams(new FormData(filter));
  const hasil = await request(API + '?' + params);

  if (hasil) {
    tugas = hasil.data;
    tampilkanTugas();
  }
}

// Buka/Tutup form
const bukaForm = (data = {}) => {
  clearTimeout(timerCari);
  requestTerakhir++;

  ambil('#muat').hidden = true;
  ambil('#error-api').hidden = true;

  const awal = {
    prioritas: 'sedang',
    status_task: 'belum',
    ...data
  };

  form.querySelectorAll('input, select').forEach(field => {
    field.value = awal[field.name] ?? '';
    field.classList.remove('valid', 'invalid');
    field.removeAttribute('aria-invalid');
    ambil('#error-' + field.name).textContent = '';
  });

  idEdit = data.id || null;

  ambil('#judul-form').textContent = idEdit ? 'Edit Tugas' : 'Tambah Tugas';
  ambil('#editor').hidden = false;
  ambil('#panel-daftar').hidden = true;
  ambil('#tambah').hidden = true;
  ambil('#nama_task').focus();
  cekLibur();
};

const tutupForm = () => {
  idEdit = null;

  ambil('#editor').hidden = true;
  ambil('#panel-daftar').hidden = false;
  ambil('#tambah').hidden = false;

  if (appTugas.dataset.mode) {
    history.replaceState(null, '', appTugas.dataset.base);
  }

  muatTugas();
};

//  GET detail
async function editTugas(id) {
  const hasil = await request(
    API + '/' + encodeURIComponent(id),
    'GET',
    undefined,
    () => editTugas(id)
  );

  if (hasil) bukaForm(hasil.data);
}

// POST/PUT 
async function simpanTugas() {
  const data = Object.fromEntries(new FormData(form));

  const hasil = await request(
    idEdit ? API + '/' + idEdit : API,
    idEdit ? 'PUT' : 'POST',
    data,
    () => form.requestSubmit()
  );

  if (hasil) {
    toast(hasil.pesan);
    tutupForm();
  }
}

// DELETE
async function hapusTugas() {
  ambil('#modal-hapus').close();

  const hasil = await request(API + '/' + idHapus, 'DELETE');

  if (hasil) {
    toast(hasil.pesan);
    muatTugas();
  }
}

if (daftar) {
  const modal = ambil('#modal-hapus');

  ambil('#tambah').addEventListener('click', () => bukaForm());
  ambil('#batal-form').addEventListener('click', tutupForm);

  daftar.addEventListener('click', event => {
    const tombol = event.target.closest('.edit-tugas, .hapus-tugas');
    if (!tombol) return;

    const baris = tombol.closest('tr');
    const id = Number(baris.dataset.id);

    if (tombol.classList.contains('edit-tugas')) {
      editTugas(id);
      return;
    }

    idHapus = id;
    ambil('#nama-hapus').textContent = baris.cells[1].textContent;

    modal.classList.add('aktif');
    modal.showModal();
  });

  modal.addEventListener('close', () => modal.classList.remove('aktif'));
  ambil('#batal-hapus').addEventListener('click', () => modal.close());

  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });

  ambil('#setuju-hapus').addEventListener('click', hapusTugas);

  // Live search, filter, reset
  ambil('#cari-tugas').addEventListener('input', () => {
    clearTimeout(timerCari);
    timerCari = setTimeout(muatTugas, 300);
  });

  filter.addEventListener('change', event => {
    if (event.target.tagName === 'SELECT') muatTugas();
  });

  filter.addEventListener('submit', event => {
    event.preventDefault();
    muatTugas();
  });

  filter.addEventListener('reset', () => setTimeout(muatTugas, 0));
}

// cek hari libur (API Eksternal)
let cekTerakhir = 0;

async function cekLibur() {
  const nomor = ++cekTerakhir;
  const tanggal = ambil('#tgl_deadline').value;
  const info = ambil('#info-libur');
  const ulang = ambil('#ulang-libur');

  ulang.hidden = true;
  info.textContent = '';
  info.removeAttribute('aria-busy');

  if (!tanggal) return;

  const [tahun, bulan, hari] = tanggal.split('-').map(Number);

  info.textContent = 'Memeriksa hari libur...';
  info.setAttribute('aria-busy', 'true');

  try {
    const res = await fetch('https://api-harilibur.vercel.app/api?year=' + tahun, {
      signal: AbortSignal.timeout(8000)
    });

    if (!res.ok) throw new Error();

    const data = await res.json();

    if (nomor !== cekTerakhir) return;
    if (!Array.isArray(data) || !data.length) throw new Error();

    const libur = data.find(item => {
      const [y, m, d] = item.holiday_date.split('-').map(Number);
      return y === tahun && m === bulan && d === hari && item.is_national_holiday;
    });

    info.textContent = libur
      ? 'Hari libur nasional: ' + libur.holiday_name
      : 'Tanggal ini tidak tercantum sebagai hari libur nasional.';

  } catch (err) {
    if (nomor !== cekTerakhir) return;

    info.textContent = 'Kalender libur tidak tersedia. Tugas tetap bisa disimpan.';
    ulang.hidden = false;

  } finally {
    if (nomor === cekTerakhir) info.removeAttribute('aria-busy');
  }
}

if (form) {
  ambil('#tgl_deadline').addEventListener('change', cekLibur);
  ambil('#ulang-libur').addEventListener('click', cekLibur);
}

//muat halaman
if (daftar) {
  const mode = appTugas.dataset.mode;

  if (mode === 'create') bukaForm();
  else if (mode) editTugas(mode);
  else muatTugas();
}