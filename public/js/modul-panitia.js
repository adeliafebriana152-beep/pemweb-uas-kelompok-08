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
