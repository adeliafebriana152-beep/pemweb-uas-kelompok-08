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

const deleteForms = document.querySelectorAll('[data-delete-form]');

deleteForms.forEach(function (form) {
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        openModal(form);
    });
});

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
