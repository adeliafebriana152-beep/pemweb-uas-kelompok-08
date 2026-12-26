/* =========================================
   FITUR 1: CUSTOM MODAL KONFIRMASI HAPUS
========================================= */
const modal = document.getElementById('panitiaModal');
const cancelButton = document.getElementById('modalCancel');
const confirmButton = document.getElementById('modalConfirm');

let selectedForm = null;

function openModal(form) {
    selectedForm = form;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    selectedForm = null;
}

/* =========================================
   FITUR 2: EVENT DELEGATION
========================================= */

const tableBody = document.querySelector('.table-wrap tbody');

if (tableBody) {
    tableBody.addEventListener('click', function (event) {
        const deleteButton = event.target.closest('[data-delete-button]');

        if (!deleteButton) return;

        const form = deleteButton.closest('[data-delete-form]');

        if (form) {
        event.preventDefault();
        openModal(form);
        }
    });
}

// Tombol dan event pada Custom Modal
if (modal && cancelButton && confirmButton) {

    cancelButton.addEventListener('click', function () {
        closeModal();
    });

    confirmButton.addEventListener('click', function () {
        if (selectedForm) {
            HTMLFormElement.prototype.submit.call(selectedForm);
        }
    });

    modal.addEventListener('click', function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });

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

let searchTimer;
let requestId = 0;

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

        const form = document.createElement('form');
        form.method = 'POST';
        form.action = location.pathname + '/' + p.id + '/delete';
        form.setAttribute('data-delete-form', '');

        const hapus = document.createElement('button');
        hapus.textContent = 'Hapus';
        hapus.className = 'btn btn-sm btn-danger';
        hapus.type = 'submit';
        hapus.setAttribute('data-delete-button', '');

        form.appendChild(hapus);
        aksi.append(edit, form);
        row.appendChild(aksi);

        fragment.appendChild(row);
    });

    panitiaTableBody.replaceChildren(fragment);
}

// Mengambil dan mencari data panitia
async function loadPanitia() {
    const currentId = ++requestId;

    try {
        noSearchResult.textContent = 'Memuat data...';
        noSearchResult.style.display = 'block';
        resetSearch.disabled = true;

        const q = searchInput.value.trim();
        const api = panitiaFilter.dataset.api;

        const res = await fetch(
            api + '?q=' + encodeURIComponent(q)
        );

        const hasil = await res.json();

        if (!res.ok) {
            throw new Error(hasil.pesan || 'Gagal memuat data.');
        }

        if (currentId !== requestId) return;

        renderPanitia(hasil.data);

        noSearchResult.textContent = 'Data panitia tidak ditemukan.';
        noSearchResult.style.display =
            hasil.data.length === 0 ? 'block' : 'none';

    } catch (err) {
        if (currentId !== requestId) return;

        panitiaTableBody.replaceChildren();
        noSearchResult.textContent = err.message;
        noSearchResult.style.display = 'block';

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
        const api = panitiaFilter.dataset.api;
        const res = await fetch(api + '/' + id);
        const hasil = await res.json();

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

    } catch (err) {
        noSearchResult.textContent = err.message;
        noSearchResult.style.display = 'block';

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
        const res = await fetch(id ? api + '/' + id : api, {
            method: id ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const hasil = await res.json();

        if (!res.ok) {
            throw new Error(hasil.pesan || 'Gagal menyimpan data.');
        }

        validationForm.reset();
        formPanitia.hidden = true;

        await loadPanitia();

        noSearchResult.textContent = hasil.pesan;
        noSearchResult.style.display = 'block';

    } catch (err) {
        pesanForm.textContent = err.message;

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