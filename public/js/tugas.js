const toast = document.querySelector('.toast-tugas');
if (toast) {
  setTimeout(() => toast.classList.add('tersembunyi'), 3000);
}

const daftar = document.querySelector('#daftar-tugas');
if (daftar) {
  const cari = document.querySelector('#cari-tugas');
  const kosong = document.querySelector('#hasil-kosong');

  // Cari nama pada hasil filter divisi dan status.
  cari.addEventListener('input', () => {
    const kata = cari.value.trim().toLowerCase();
    let jumlah = 0;

    daftar.querySelectorAll('tr').forEach(baris => {
      const nama = baris.querySelector('.nama-tugas').textContent.toLowerCase();
      baris.hidden = !nama.includes(kata);
      if (!baris.hidden) jumlah++;
    });
    kosong.hidden = jumlah > 0;
  });

  const modal = document.querySelector('#modal-hapus');
  let formHapus;

  daftar.addEventListener('click', event => {
    const tombol = event.target.closest('.hapus-tugas');
    if (!tombol) return;

    formHapus = tombol.form;
    const baris = tombol.closest('tr');
    document.querySelector('#nama-hapus').textContent = baris.querySelector('.nama-tugas').textContent;
    modal.classList.add('aktif');
    modal.showModal();
  });

  modal.addEventListener('close', () => modal.classList.remove('aktif'));
  document.querySelector('#batal-hapus').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  document.querySelector('#setuju-hapus').addEventListener('click', () => {
    modal.close();
    formHapus.requestSubmit();
  });
}

const form = document.querySelector('#form-tugas');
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
    document.querySelector('#error-' + field.name).textContent = valid ? '' : pesan;
  };

  form.addEventListener('input', event => {
    if (aturan[event.target.name]) validasi(event.target);
  });

  form.addEventListener('submit', event => {
    form.querySelectorAll('input, select').forEach(validasi);
    const salah = form.querySelector('.invalid');
    if (salah) {
      event.preventDefault();
      salah.focus();
    }
  });
}
