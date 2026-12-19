
const initEventList = () => {
    const list = document.querySelector('#event-list');

    if (!list) return;

    const tbody = list.querySelector('#event-table-body');
    const count = list.querySelector('#event-count');
    const rows = [...tbody.querySelectorAll('[data-event-row]')];

    count.textContent = `Menampilkan ${rows.length} event`;

    const modal = document.querySelector('#event-modal');
    const dialog = modal.querySelector('[role="dialog"]');
    const modalTitle = modal.querySelector('#event-modal-title');
    const message = modal.querySelector('#event-modal-message');
    const details = modal.querySelector('#event-modal-details');
    const cancel = modal.querySelector('#event-modal-cancel');
    const deleteForm = modal.querySelector('#event-delete-form');
    const confirmButton = modal.querySelector('#event-confirm-delete');

    let previousFocus = null;

    const openModal = (trigger, row) => {

        previousFocus = trigger;

        confirmButton.textContent = 'Ya, hapus event';

        const title = row
            .querySelector('[data-label="Judul"]')
            .textContent.trim();
        
        const isDelete = trigger.dataset.action === 'delete';

        details.replaceChildren();

        modalTitle.textContent = isDelete
            ? `Hapus Event?`
            : `Detail Event`;

        message.textContent =
            isDelete
                ? `Event "${title}" akan dihapus permanen. ` +
                  `Peserta dan panitia terkait akan kehilangan relasi event, ` +
                  `sedangkan tugas terkait ikut terhapus.`
                : title;

        details.hidden = isDelete;
        deleteForm.hidden = !isDelete;
        confirmButton.hidden = !isDelete;

        cancel.textContent = isDelete ? 'Batal' : 'Tutup';

        if (isDelete) { 
        deleteForm.setAttribute(
            'action',
            trigger.dataset.deleteUrl
        );
        } else{
            deleteForm.removeAttribute('action');
            const fields = [
                ['Deskripsi',
                row.dataset.description || 'Tidak ada deskripsi'],
                ['Kategori',
                'Tanggal',
                'Waktu',
                'Lokasi',
                'Kuota',
                'Peserta',
                'Panitia',
                'Tugas',
                'Status'
            ].map(label => [
                label,
                row.querySelector(
                    `[data-label="${label}"]`
                ).textContent.trim()
            ])
        ];
          fields.forEach(([label, value]) => {
            const dt = document.createElement('dt');
            const dd = document.createElement('dd');
            dt.textContent = label;
            dd.textContent = value;
            details.append(dt, dd);
          });
        }

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');

        list.inert = true;
        document.body.classList.add('event-modal-open');

        cancel.focus();
    };

    const closeModal = () => {

        modal.classList.remove('is-open');

        list.inert = false;
        previousFocus?.focus();

        modal.setAttribute('aria-hidden', 'true');

        document.body.classList.remove('event-modal-open');

        deleteForm.removeAttribute('action');
        confirmButton.disabled = true;

        previousFocus = null;
    };

    tbody.addEventListener('click', event => {

        const trigger = event.target.closest('button[data-action]');

        if (!trigger || !tbody.contains(trigger)) return;

        const row = trigger.closest('[data-event-row]');

        if (!row || 
            !['detail', 'delete'].includes(trigger.dataset.action)
        ) return;

        openModal(trigger, row);
    });

    modal.addEventListener('click', event => {

        if (
            event.target === modal ||
            event.target.closest('[data-close-modal]')
        ) {
            closeModal();
        }
    });

    document.addEventListener('keydown', event => {

        if (!modal.classList.contains('is-open')) return;

        if (event.key === 'Escape') {
            event.preventDefault();
            closeModal();
        }

        if (event.key === 'Tab') {

            const focusable = [
                ...dialog.querySelectorAll('button:not([disabled])')
            ].filter(button => !button.closest('[hidden]'));

            const first = focusable[0];
            const last = focusable.at(-1);

            if (event.shiftKey && document.activeElement === first) {

                event.preventDefault();
                last.focus();

            } else if (
                !event.shiftKey &&
                document.activeElement === last
            ) {

                event.preventDefault();
                first.focus();
            }
        }
    });

    deleteForm.addEventListener('submit', event => {

        const action = deleteForm.getAttribute('action') || '';

        if (
            !modal.classList.contains('is-open') ||
            deleteForm.hidden ||
            !/^\/event\/\d+\/delete$/.test(action)
        ) {

            event.preventDefault();
            return;
        }

        confirmButton.disabled = true;
        confirmButton.textContent = 'Menghapus...';
    });
};

initEventList();
