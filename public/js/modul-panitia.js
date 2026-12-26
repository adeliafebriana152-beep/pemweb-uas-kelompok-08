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

        const edit = document.createElement('a');
        edit.textContent = 'Edit';
        edit.className = 'btn btn-sm';
        edit.href = location.pathname + '/' + p.id + '/edit';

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
