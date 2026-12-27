/* =========================================
   FITUR 1: CUSTOM MODAL & FETCH API DELETE
========================================= */

const modal = document.getElementById('panitiaModal');
const modalCancel = document.getElementById('modalCancel');
const modalConfirm = document.getElementById('modalConfirm');
const tbody = document.querySelector('#panitiaTableBody');

let selectedId = null;

// Membuka modal
function openModal(id) {
    selectedId = id;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
}

// Menutup modal
function closeModal() {
    selectedId = null;
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
}

/* =========================================
   FITUR 2: EVENT DELEGATION
========================================= */

if (modal && tbody) {

    // Event Delegation tombol Hapus
    tbody.addEventListener('click', event => {
        const button = event.target.closest('[data-delete-id]');

        if (!button || modalConfirm.disabled) return;

        openModal(button.dataset.deleteId);
    });

    // Tombol Batal
    modalCancel.addEventListener('click', closeModal);

    // Klik di luar modal
    modal.addEventListener('click', event => {
        if (event.target === modal && !modalConfirm.disabled) {
            closeModal();
        }
    });

    // Tombol Escape
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !modalConfirm.disabled) {
            closeModal();
        }
    });

    // Tombol konfirmasi Hapus
    modalConfirm.addEventListener('click', hapusPanitia);
}

/* =========================================
   FITUR 3: VALIDASI FORM REAL-TIME
========================================= */

const validationForm = document.querySelector('[data-validation-form]');

const polaValidasi = {
    nim: /^\d{1,20}$/,
    divisi: /^[A-Za-z][A-Za-z\s\-\/&.]{1,49}$/,
    jabatan: /^[A-Za-z][A-Za-z\s\-\/&.]{1,49}$/
};

function validasiInput(input) {
    const namaInput = input.name;
    const nilai = input.value.trim();
    const pesan = validationForm.querySelector(
        `[data-error="${namaInput}"]`
    );

    let error = '';

    if (nilai === '') {
        error = 'Bagian ini wajib diisi.';
    } else if (namaInput === 'nama' && nilai.length > 100) {
        error = 'Nama maksimal 100 karakter.';
    } else if (
        polaValidasi[namaInput] &&
        !polaValidasi[namaInput].test(nilai)
    ) {
        error = namaInput === 'nim'
            ? 'NIM hanya boleh berisi angka, maksimal 20 digit.'
            : 'Isi minimal 2 karakter dan gunakan format yang benar.';
    }

    pesan.textContent = error;

    input.classList.remove('input-valid', 'input-invalid');

    if (error) {
        input.classList.add('input-invalid');
        return false;
    }

    input.classList.add('input-valid');
    return true;
}

if (validationForm) {
    const inputs = validationForm.querySelectorAll(
        'input[name="nama"], input[name="nim"], input[name="divisi"], input[name="jabatan"]'
    );

    inputs.forEach(function (input) {
        input.addEventListener('input', function () {
            validasiInput(input);
        });
    });

    validationForm.addEventListener('submit', function (event) {
        let semuaValid = true;

        inputs.forEach(function (input) {
            if (!validasiInput(input)) {
                semuaValid = false;
            }
        });

        if (!semuaValid) {
            event.preventDefault();
        }
    });
}

/* =========================================
   FITUR 4: FETCH API READ & LIVE SEARCH
========================================= */

const panitiaFilter = document.getElementById('panitiaFilter');
const searchInput = document.getElementById('searchPanitia');
const resetSearch = document.getElementById('resetSearch');
const noSearchResult = document.getElementById('noSearchResult');
const panitiaTableBody = document.getElementById('panitiaTableBody');
const panitiaStatus = document.getElementById('panitiaStatus');
const panitiaSpinner = document.getElementById('panitiaSpinner');
const retryPanitia = document.getElementById('retryPanitia');

let searchTimer;
let requestId = 0;

function setPanitiaState(state, pesan, retry = false) {
    panitiaStatus.className = 'panitia-status ' + state;

    noSearchResult.textContent = pesan;

    panitiaSpinner.hidden = state !== 'loading';

    retryPanitia.hidden = !retry;
}

// Menampilkan data panitia
function renderPanitia(data) {
    const fragment = document.createDocumentFragment();

    data.forEach((p, i) => {
        const row = document.createElement('tr');

        const values = [
            i + 1,
            p.nama,
            p.nim,
            p.divisi,
            p.jabatan,
            p.jenis_kelamin
        ];

        values.forEach(value => {
            const td = document.createElement('td');
            td.textContent = value;
            row.appendChild(td);
        });

        const aksi = document.createElement('td');
        aksi.className = 'aksi';

        const edit = document.createElement('button');
        edit.type = 'button';
        edit.textContent = 'Edit';
        edit.className = 'btn btn-sm';
        edit.dataset.editId = p.id;

        const hapus = document.createElement('button');
        hapus.textContent = 'Hapus';
        hapus.className = 'btn btn-sm btn-danger';
        hapus.type = 'button';
        hapus.dataset.deleteId = p.id;

        aksi.append(edit, hapus);
        row.appendChild(aksi);

        fragment.appendChild(row);
    });

    panitiaTableBody.replaceChildren(fragment);
}

// Mengambil dan mencari data panitia
async function loadPanitia() {
    const currentId = ++requestId;

    try {
        setPanitiaState('loading', 'Memuat data panitia...');
        resetSearch.disabled = true;

        const q = searchInput.value.trim();
        const api = panitiaFilter.dataset.api;

        const res = await fetch(
            api + '?q=' + encodeURIComponent(q)
        );

        const hasil = await res.json().catch(() => ({}));

        if (!res.ok) {
            throw new Error(hasil.pesan || 'Gagal memuat data.');
        }

        if (currentId !== requestId) return false;

        renderPanitia(hasil.data);

        if (hasil.data.length === 0) {
            setPanitiaState('empty', 'Data panitia tidak ditemukan.');
        } else {
            setPanitiaState('success', 'Data berhasil dimuat.');
        }

        return true;

    } catch (err) {
        if (currentId !== requestId) return false;

        panitiaTableBody.replaceChildren();

        setPanitiaState('error', err.message, true);

        return false;

    } finally {
        if (currentId === requestId) {
            resetSearch.disabled = false;
        }
    }
}

// Event Live Search dan Reset
if (panitiaFilter) {
    loadPanitia();

    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(loadPanitia, 300);
    });

    resetSearch.addEventListener('click', () => {
        clearTimeout(searchTimer);
        searchInput.value = '';
        loadPanitia();
    });
    retryPanitia.addEventListener('click', loadPanitia);
}

/* =========================================
   FITUR 5: FETCH API CREATE & UPDATE
========================================= */

const formPanitia = document.getElementById('formPanitia');
const judulForm = document.getElementById('judulForm');
const pesanForm = document.getElementById('pesanForm');
const tambahPanitia = document.getElementById('tambahPanitia');
const batalPanitia = document.getElementById('batalPanitia');

// Membuka dan membersihkan form
function bukaForm() {
    validationForm.reset();
    validationForm.elements.id.value = '';
    pesanForm.textContent = '';

    validationForm.querySelectorAll('.input-valid, .input-invalid')
        .forEach(input => {
            input.classList.remove('input-valid', 'input-invalid');
        });

    validationForm.querySelectorAll('[data-error]')
        .forEach(pesan => {
            pesan.textContent = '';
        });

    formPanitia.hidden = false;
}

async function editPanitia(id) {
    const tombol = validationForm.querySelector('[type="submit"]');

    tambahPanitia.disabled = true;
    batalPanitia.disabled = true;
    tombol.disabled = true;

    try {
        setPanitiaState('loading', 'Mengambil detail panitia...');

        const api = panitiaFilter.dataset.api;
        const res = await fetch(api + '/' + id);
        const hasil = await res.json().catch(() => ({}));

        if (!res.ok) {
            throw new Error(hasil.pesan || 'Gagal mengambil data.');
        }

        const data = hasil.data;

        bukaForm();
        judulForm.textContent = 'Edit Panitia';

        validationForm.elements.id.value = data.id;
        validationForm.elements.nama.value = data.nama;
        validationForm.elements.nim.value = data.nim;
        validationForm.elements.divisi.value = data.divisi;
        validationForm.elements.jabatan.value = data.jabatan;
        validationForm.elements.jenis_kelamin.value = data.jenis_kelamin;
        setPanitiaState('success', 'Detail panitia berhasil dimuat.');

    } catch (err) {
        setPanitiaState('error', err.message);

    } finally {
        tambahPanitia.disabled = false;
        batalPanitia.disabled = false;
        tombol.disabled = false;
    }
}

async function simpanPanitia(event) {
    // Jika validasi lama gagal, jangan kirim request
    if (event.defaultPrevented) return;

    event.preventDefault();

    const tombol = validationForm.querySelector('[type="submit"]');

    if (tombol.disabled) return;

    const id = validationForm.elements.id.value;
    const api = panitiaFilter.dataset.api;

    const data = {
        nama: validationForm.elements.nama.value,
        nim: validationForm.elements.nim.value,
        divisi: validationForm.elements.divisi.value,
        jabatan: validationForm.elements.jabatan.value,
        jenis_kelamin: validationForm.elements.jenis_kelamin.value
    };

    tombol.disabled = true;
    tambahPanitia.disabled = true;
    batalPanitia.disabled = true;
    tombol.textContent = 'Menyimpan...';

    try {
        setPanitiaState('loading', 'Menyimpan data panitia...');

        const res = await fetch(id ? api + '/' + id : api, {
            method: id ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const hasil = await res.json().catch(() => ({}));

        if (!res.ok) {
            throw new Error(hasil.pesan || 'Gagal menyimpan data.');
        }

        validationForm.reset();
        formPanitia.hidden = true;

        if (await loadPanitia()) {
        setPanitiaState('success', hasil.pesan);
    }
    
    } catch (err) {
    pesanForm.textContent = err.message;
    setPanitiaState('error', err.message);

    } finally {
        tombol.disabled = false;
        tambahPanitia.disabled = false;
        batalPanitia.disabled = false;
        tombol.textContent = 'Simpan';
    }
}

if (formPanitia) {

    // Tombol Tambah
    tambahPanitia.addEventListener('click', () => {
        bukaForm();
        judulForm.textContent = 'Tambah Panitia';
    });

    // Tombol Batal
    batalPanitia.addEventListener('click', () => {
        formPanitia.hidden = true;
    });

    // Tombol Edit
    panitiaTableBody.addEventListener('click', event => {
        const edit = event.target.closest('[data-edit-id]');

        if (!edit || tambahPanitia.disabled) return;

        editPanitia(edit.dataset.editId);
    });

    // Simpan data
    validationForm.addEventListener('submit', simpanPanitia);
}

async function hapusPanitia() {
    if (!selectedId || modalConfirm.disabled) return;

    modalConfirm.disabled = true;
    modalCancel.disabled = true;
    modalConfirm.textContent = 'Menghapus...';

    try {
         setPanitiaState('loading', 'Menghapus data panitia...');

        const api = panitiaFilter.dataset.api;

        const res = await fetch(api + '/' + selectedId, {
            method: 'DELETE'
        });

        const hasil = await res.json().catch(() => ({}));

        if (!res.ok) {
            throw new Error(hasil.pesan || 'Gagal menghapus data.');
        }

        closeModal();

        if (await loadPanitia()) {
        setPanitiaState('success', hasil.pesan);
    }

   } catch (err) {
    closeModal();

    setPanitiaState('error', err.message);

    } finally {
        modalConfirm.disabled = false;
        modalCancel.disabled = false;
        modalConfirm.textContent = 'Hapus';
    }
}