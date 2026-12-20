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
   FITUR 4: LIVE SEARCH PANITIA
========================================= */

const searchInput = document.getElementById('searchPanitia');
const noSearchResult = document.getElementById('noSearchResult');

if (searchInput) {
    searchInput.addEventListener('input', function () {
        const keyword = searchInput.value.toLowerCase();
        const rows = document.querySelectorAll('[data-panitia-row]');

        let jumlahTampil = 0;

        rows.forEach(function (row) {
            const data = row.textContent.toLowerCase();

            if (data.includes(keyword)) {
                row.style.display = '';
                jumlahTampil++;
            } else {
                row.style.display = 'none';
            }
        });

        noSearchResult.style.display =
            jumlahTampil === 0 ? 'block' : 'none';
    });
}