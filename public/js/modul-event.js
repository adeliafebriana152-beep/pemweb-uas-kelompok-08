const EVENT_API = '/api/event';
const $ = id => document.getElementById(id);

const STATUS = ['dibuka', 'ditutup', 'selesai'];
const KATEGORI = ['Akademik', 'Non-Akademik'];

const FIELDS = [
    'judul',
    'deskripsi',
    'kategori',
    'tanggal',
    'waktu',
    'lokasi',
    'kuota',
    'status'
];

const eventForm = $('event-form');
const formModal = $('event-form-modal');
const eventModal = $('event-modal');
const tableBody = $('event-table-body');
const filterForm = $('event-filter');
const searchInput = $('event-search');
const statusFilter = $('event-status');

let events = [];
let searchTimer;
let latestRequest = 0;
let isSubmitting = false;
let isDeleting = false;
let previousFocus = null;
let modalRequest = 0;

async function requestAPI(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            Accept: 'application/json',
            ...(options.body
                ? { 'Content-Type': 'application/json' }
                : {}),
            ...options.headers
        }
    });

    let result;

    try {
        result = await response.json();
    } catch {
        throw new Error(
            'Server tidak memberikan respons JSON yang valid.'
        );
    }

    if (!response.ok || result.sukses === false) {

        const error = new Error(
            result.pesan || `Request gagal (${response.status}).`
        );

        error.details = result.errors || {};
        error.status = response.status;

        throw error;
    }

    return result;
}

function capitalize(value) {

    const text = String(value || '');

    return text
        ? text.charAt(0).toUpperCase() + text.slice(1)
        : '-';
}

function dateValue(value) {

    return value
        ? String(value).slice(0, 10)
        : '';
}

function formatTanggal(value) {

    const date = dateValue(value);

    if (!date) return '-';

    const parsed = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsed.getTime())) {
        return date;
    }

    return parsed.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

function formatWaktu(value) {

    return value
        ? String(value).slice(0, 5)
        : '-';
}

function setText(id, value) {

    const element = $(id);

    if (element) {
        element.textContent = value ?? '-';
    }
}

function getField(name) {

    return eventForm.elements.namedItem(name);
}

function createElement(tag, className, text) {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

let notificationTimer;

function showNotification(message, type = 'success') {

    const notification = $('event-notification');

    clearTimeout(notificationTimer);

    notification.className = `alert ${type}`;
    notification.textContent = message;
    notification.hidden = false;

    notificationTimer = setTimeout(() => {
        notification.hidden = true;
    }, 4000);
}

function setEventState(state) {

    const states = [
        'idle',
        'loading',
        'success',
        'empty',
        'error'
    ];

    states.forEach(item => {

        const element = $(`event-state-${item}`);

        if (element) {
            element.hidden = item !== state;
        }

    });

    $('event-list').hidden = state !== 'success';

    $('event-module').setAttribute(
        'aria-busy',
        String(state === 'loading')
    );
}

function updateStatistics(data) {

    setText('event-total', data.length);

    STATUS.forEach(status => {

        const total = data.filter(
            event => event.status === status
        ).length;

        setText(`event-total-${status}`, total);

    });

    const filtered = Boolean(
        searchInput.value.trim() || statusFilter.value
    );

    setText(
        'event-total-label',
        filtered ? 'Event Dimuat' : 'Total Event'
    );

    $('event-filter-note').hidden = !filtered;

    setText(
        'event-count',
        `Menampilkan ${data.length} event`
    );
}

function createCell(label, value, className = '') {

    const td = createElement(
        'td',
        className,
        value ?? '-'
    );

    td.dataset.label = label;

    return td;
}

function createLink(text, href, className = '') {

    const link = createElement('a', className, text);

    link.href = href;

    return link;
}

function createActionButton(text, action, id, danger = false) {

    const button = createElement(
        'button',
        danger
            ? 'btn btn-sm btn-danger'
            : 'btn btn-sm',
        text
    );

    button.type = 'button';
    button.dataset.action = action;
    button.dataset.id = id;

    return button;
}

function createCountCell(label, count, href) {

    const td = createCell(label, '');

    td.appendChild(
        createLink(String(count ?? 0), href)
    );

    return td;
}

function renderEvents(data) {

    const fragment = document.createDocumentFragment();

    data.forEach((event, index) => {

        const id = encodeURIComponent(String(event.id));

        const tr = document.createElement('tr');

        tr.dataset.eventRow = '';
        tr.dataset.id = event.id;
        tr.dataset.status = event.status;

        // No
        tr.appendChild(
            createCell('No', index + 1)
        );

        // Judul
        tr.appendChild(
            createCell(
                'Judul',
                event.judul,
                'event-name'
            )
        );

        // Kategori
        tr.appendChild(
            createCell('Kategori', event.kategori)
        );

        // Tanggal
        tr.appendChild(
            createCell(
                'Tanggal',
                formatTanggal(event.tanggal)
            )
        );

        // Waktu
        tr.appendChild(
            createCell(
                'Waktu',
                formatWaktu(event.waktu)
            )
        );

        // Lokasi
        tr.appendChild(
            createCell('Lokasi', event.lokasi)
        );

        // Kuota
        tr.appendChild(
            createCell('Kuota', event.kuota)
        );

        // Jumlah Peserta
        tr.appendChild(
            createCountCell(
                'Peserta',
                event.jumlah_peserta,
                `/event/${id}/peserta`
            )
        );

        // Jumlah Panitia
        tr.appendChild(
            createCountCell(
                'Panitia',
                event.jumlah_panitia,
                `/event/${id}/panitia`
            )
        );

        // Jumlah Tugas
        tr.appendChild(
            createCountCell(
                'Tugas',
                event.jumlah_tugas,
                `/event/${id}/task`
            )
        );

        // Status
        const statusCell = createCell('Status', '');

        const status = STATUS.includes(event.status)
            ? event.status
            : '';

        const badge = createElement(
            'span',
            status ? `badge badge-${status}` : 'badge',
            capitalize(event.status)
        );

        statusCell.appendChild(badge);
        tr.appendChild(statusCell);

        // Aksi
        const actionCell = createCell('Aksi', '');
        const actions = createElement('div', 'aksi');

        actions.appendChild(
            createActionButton('Detail', 'detail', event.id)
        );

        actions.appendChild(
            createLink(
                'Peserta',
                `/event/${id}/peserta`,
                'btn btn-sm'
            )
        );

        actions.appendChild(
            createLink(
                'Panitia',
                `/event/${id}/panitia`,
                'btn btn-sm'
            )
        );

        actions.appendChild(
            createLink(
                'Tugas',
                `/event/${id}/task`,
                'btn btn-sm'
            )
        );

        actions.appendChild(
            createActionButton('Edit', 'edit', event.id)
        );

        actions.appendChild(
            createActionButton(
                'Hapus',
                'delete',
                event.id,
                true
            )
        );

        actionCell.appendChild(actions);
        tr.appendChild(actionCell);

        fragment.appendChild(tr);

    });

    tableBody.replaceChildren(fragment);
}

async function loadEvents() {

    const requestId = ++latestRequest;

    const q = searchInput.value.trim();
    const status = statusFilter.value;

    const params = new URLSearchParams();

    if (q) params.set('q', q);
    if (status) params.set('status', status);

    setEventState('loading');

    setText('event-count', 'Sedang memuat data...');

    try {

        const result = await requestAPI(
            `${EVENT_API}?${params.toString()}`
        );

        if (requestId !== latestRequest) return;

        if (!Array.isArray(result.data)) {
            throw new Error('Format data event tidak valid.');
        }

        events = result.data;

        updateStatistics(events);

        if (events.length === 0) {

            tableBody.replaceChildren();

            setText(
                'event-empty-message',
                q || status
                    ? 'Tidak ada event yang sesuai dengan pencarian.'
                    : 'Belum ada event yang tersedia.'
            );

            setEventState('empty');

            return;
        }

        renderEvents(events);

        setEventState('success');

    } catch (error) {

        if (requestId !== latestRequest) return;

        events = [];

        tableBody.replaceChildren();

        setText('event-total', '-');

        STATUS.forEach(status => {
            setText(`event-total-${status}`, '-');
        });

        setText('event-count', 'Data gagal dimuat.');

        setText('event-error-message', error.message);

        setEventState('error');

    }
}

searchInput.addEventListener('input', () => {

    clearTimeout(searchTimer);

    latestRequest++;

    searchTimer = setTimeout(() => {
        loadEvents();
    }, 350);

});

filterForm.addEventListener('submit', event => {

    event.preventDefault();

    clearTimeout(searchTimer);

    loadEvents();

});

statusFilter.addEventListener('change', () => {

    clearTimeout(searchTimer);

    loadEvents();

});

filterForm.addEventListener('reset', event => {

    event.preventDefault();

    clearTimeout(searchTimer);

    searchInput.value = '';
    statusFilter.value = '';

    loadEvents();

});

$('event-retry-btn').addEventListener('click', () => {

    clearTimeout(searchTimer);

    loadEvents();

});

const REGEX = {
    judul: /^[\p{L}\p{N}][\p{L}\p{N}\p{M}\s.,:;!?&()'"/+\-–—]*$/u,
    lokasi: /^[\p{L}\p{N}][\p{L}\p{N}\p{M}\s.,:;!?&()'"/+\-–—]*$/u,
    tanggal: /^\d{4}-\d{2}-\d{2}$/,
    waktu: /^([01]\d|2[0-3]):[0-5]\d$/,
    kuota: /^[1-9]\d*$/
};

function validateField(name) {

    const field = getField(name);

    if (!field) return true;

    const value = field.value.trim();

    let message = '';

    switch (name) {

        case 'judul':

            if (!value) {
                message = 'Judul event wajib diisi.';
            } else if (value.length > 150) {
                message = 'Judul maksimal 150 karakter.';
            } else if (!REGEX.judul.test(value)) {
                message = 'Format judul tidak valid.';
            }

            break;

        case 'deskripsi':

            if (value.length > 16000) {
                message = 'Deskripsi maksimal 16000 karakter.';
            }

            break;

        case 'kategori':

            if (!KATEGORI.includes(value)) {
                message = 'Pilih kategori yang valid.';
            }

            break;

        case 'tanggal':

            if (!REGEX.tanggal.test(value)) {
                message = 'Tanggal wajib diisi dengan benar.';
            } else if (!field.validity.valid) {
                message = 'Tanggal tidak valid.';
            }
            break;

        case 'waktu':

            if (!REGEX.waktu.test(value)) {
                message = 'Waktu wajib diisi dengan benar.';
            }

            break;

        case 'lokasi':

            if (!value) {
                message = 'Lokasi event wajib diisi.';
            } else if (value.length > 255) {
                message = 'Lokasi maksimal 255 karakter.';
            } else if (!REGEX.lokasi.test(value)) {
                message = 'Format lokasi tidak valid.';
            }

            break;

        case 'kuota':

            if (
                !REGEX.kuota.test(value) ||
                Number(value) > 4294967295
            ) {
                message = 'Kuota harus berupa bilangan bulat positif yang valid.';
            }

            break;

        case 'status':

            if (!STATUS.includes(value)) {
                message = 'Pilih status yang valid.';
            }

            break;

    }

    setFieldError(name, message);

    return message === '';
}

function setFieldError(name, message) {

    const field = getField(name);
    const errorElement = $(`error-${name}`);

    if (!field) return;

    if (errorElement) {
        errorElement.textContent = message;
    }

    field.classList.toggle(
        'is-invalid',
        Boolean(message)
    );

    field.classList.toggle(
        'is-valid',
        !message && Boolean(field.value.trim())
    );

    field.setAttribute(
        'aria-invalid',
        String(Boolean(message))
    );
}

function validateForm() {

    let valid = true;
    let firstInvalid = null;

    FIELDS.forEach(name => {

        if (!validateField(name)) {

            valid = false;

            if (!firstInvalid) {
                firstInvalid = getField(name);
            }

        }

    });

    setText(
        'event-form-summary',
        valid
            ? ''
            : 'Periksa kembali data yang belum valid.'
    );

    firstInvalid?.focus();

    return valid;
}

function clearValidation() {

    FIELDS.forEach(name => {

        const field = getField(name);

        field.classList.remove(
            'is-valid',
            'is-invalid'
        );

        field.removeAttribute('aria-invalid');

        setText(`error-${name}`, '');

    });

    setText('event-form-summary', '');

    $('event-form-error').hidden = true;

}

function updatePreview() {

    const judul = getField('judul').value.trim();
    const deskripsi = getField('deskripsi').value.trim();
    const kategori = getField('kategori').value;
    const tanggal = getField('tanggal').value;
    const waktu = getField('waktu').value;
    const lokasi = getField('lokasi').value.trim();
    const kuota = getField('kuota').value;
    const status = getField('status').value;

    setText(
        'preview-judul',
        judul || 'Judul event'
    );

    setText(
        'preview-deskripsi',
        deskripsi || 'Deskripsi event belum diisi.'
    );

    setText('preview-kategori', kategori || '-');

    setText(
        'preview-tanggal',
        formatTanggal(tanggal)
    );

    setText(
        'preview-waktu',
        formatWaktu(waktu)
    );

    setText('preview-lokasi', lokasi || '-');

    setText(
        'preview-kuota',
        kuota ? `${kuota} peserta` : '-'
    );

    const previewStatus = $('preview-status');

    previewStatus.textContent = capitalize(status);

    previewStatus.className = STATUS.includes(status)
        ? `badge badge-${status}`
        : 'badge';

}

eventForm.addEventListener('input', event => {

    if (FIELDS.includes(event.target.name)) {

        validateField(event.target.name);

        updatePreview();

    }

});

eventForm.addEventListener('change', event => {

    if (FIELDS.includes(event.target.name)) {

        validateField(event.target.name);

        updatePreview();

    }

});

function openFormModal() {

    previousFocus = document.activeElement;

    formModal.hidden = false;

    document.body.classList.add('event-modal-open');

    getField('judul').focus();

}

function closeFormModal() {

    if (isSubmitting) return;

    formModal.hidden = true;

    document.body.classList.remove('event-modal-open');

    previousFocus?.focus();

}

function resetEventForm() {

    eventForm.reset();

    $('event-id').value = '';

    clearValidation();

    updatePreview();

}

$('event-add-btn').addEventListener('click', () => {

    resetEventForm();

    setText('event-form-title', 'Tambah Event');

    setText('event-form-submit', 'Simpan');

    openFormModal();

});

$('event-form-close').addEventListener(
    'click',
    closeFormModal
);

$('event-form-cancel').addEventListener(
    'click',
    closeFormModal
);

formModal.addEventListener('click', event => {

    if (event.target === formModal) {
        closeFormModal();
    }

});

async function editEvent(id, button) {

    button.disabled = true;

    try {

        const result = await requestAPI(
            `${EVENT_API}/${encodeURIComponent(id)}`
        );

        const event = result.data;

        resetEventForm();

        $('event-id').value = event.id;

        getField('judul').value = event.judul || '';

        getField('deskripsi').value =
            event.deskripsi || '';

        getField('kategori').value =
            event.kategori || '';

        getField('tanggal').value =
            dateValue(event.tanggal);

        getField('waktu').value =
            event.waktu
                ? String(event.waktu).slice(0, 5)
                : '';

        getField('lokasi').value =
            event.lokasi || '';

        getField('kuota').value =
            event.kuota ?? '';

        getField('status').value =
            event.status || 'dibuka';

        setText('event-form-title', 'Edit Event');

        setText('event-form-submit', 'Simpan Perubahan');

        updatePreview();

        openFormModal();

    } catch (error) {

        showNotification(error.message, 'error');

    } finally {

        button.disabled = false;

    }
}

eventForm.addEventListener('submit', async event => {

    event.preventDefault();

    if (isSubmitting) return;

    if (!validateForm()) return;

    const id = $('event-id').value;

    const submitButton = $('event-form-submit');
    const loading = $('event-form-loading');
    const errorBox = $('event-form-error');

    const data = Object.fromEntries(
        new FormData(eventForm)
    );

    delete data.id;

    FIELDS.forEach(name => {

        if (typeof data[name] === 'string') {
            data[name] = data[name].trim();
        }

    });

    data.kuota = Number(data.kuota);

    isSubmitting = true;

    submitButton.disabled = true;
    $('event-form-close').disabled = true;
    $('event-form-cancel').disabled = true;

    loading.hidden = false;
    errorBox.hidden = true;

    let saved = false;

    try {

        const url = id
            ? `${EVENT_API}/${encodeURIComponent(id)}`
            : EVENT_API;

        const method = id ? 'PUT' : 'POST';

        const result = await requestAPI(url, {
            method,
            body: JSON.stringify(data)
        });

        showNotification(
            result.pesan ||
            (id
                ? 'Event berhasil diperbarui.'
                : 'Event berhasil ditambahkan.')
        );

        saved = true;

    } catch (error) {

        errorBox.textContent = error.message;
        errorBox.hidden = false;

        if (
            error.details &&
            !Array.isArray(error.details) &&
            typeof error.details === 'object'
        ) {

            Object.entries(error.details)
                .forEach(([name, message]) => {

                    if (FIELDS.includes(name)) {
                        setFieldError(
                            name,
                            Array.isArray(message)
                                ? message.join(', ')
                                : String(message)
                        );
                    }

                });

        }

    } finally {

        isSubmitting = false;

        submitButton.disabled = false;
        $('event-form-close').disabled = false;
        $('event-form-cancel').disabled = false;

        loading.hidden = true;

    }

    if (saved) {

        closeFormModal();

        await loadEvents();

    }

});

function openActionModal() {

    previousFocus = document.activeElement;

    eventModal.hidden = false;

    eventModal.setAttribute('aria-hidden', 'false');

    eventModal.classList.add('is-open');

    document.body.classList.add('event-modal-open');

    eventModal.querySelector('.event-dialog').focus();

}

function closeActionModal() {

    if (isDeleting) return;

    modalRequest++;

    eventModal.hidden = true;

    eventModal.setAttribute('aria-hidden', 'true');

    eventModal.classList.remove('is-open');

    document.body.classList.remove('event-modal-open');

    previousFocus?.focus();

}

function resetActionModal() {

    $('event-modal-loading').hidden = true;
    $('event-modal-error').hidden = true;
    $('event-modal-details').hidden = true;
    $('event-delete-form').hidden = true;
    $('event-confirm-delete').disabled = true;

    $('event-delete-id').value = '';

    $('event-modal-details').replaceChildren();

    setText('event-modal-title', '');
    setText('event-modal-message', '');
    setText('event-modal-cancel', 'Batal');

}

eventModal.querySelectorAll('[data-close-modal]')
    .forEach(button => {

        button.addEventListener(
            'click',
            closeActionModal
        );

    });

eventModal.addEventListener('click', event => {

    if (event.target === eventModal) {
        closeActionModal();
    }

});

async function showEventDetail(id) {

    const requestId = ++modalRequest;

    resetActionModal();

    setText('event-modal-title', 'Detail Event');

    setText(
        'event-modal-message',
        'Informasi lengkap mengenai event.'
    );

    setText('event-modal-cancel', 'Tutup');

    $('event-modal-loading').hidden = false;

    openActionModal();

    try {

        const result = await requestAPI(
            `${EVENT_API}/${encodeURIComponent(id)}`
        );

        if (requestId !== modalRequest) return;

        const event = result.data;

        const cached = events.find(
            item => String(item.id) === String(id)
        ) || {};

        const details = [
            ['Judul', event.judul],
            ['Deskripsi', event.deskripsi || '-'],
            ['Kategori', event.kategori],
            ['Tanggal', formatTanggal(event.tanggal)],
            ['Waktu', formatWaktu(event.waktu)],
            ['Lokasi', event.lokasi],
            ['Kuota', event.kuota],
            [
                'Jumlah Peserta',
                event.jumlah_peserta ??
                cached.jumlah_peserta ?? '-'
            ],
            [
                'Panitia',
                event.jumlah_panitia ??
                cached.jumlah_panitia ?? '-'
            ],
            [
                'Tugas',
                event.jumlah_tugas ??
                cached.jumlah_tugas ?? '-'
            ],
            ['Status', capitalize(event.status)]
        ];

        const fragment =
            document.createDocumentFragment();

        details.forEach(([label, value]) => {

            fragment.appendChild(
                createElement('dt', '', label)
            );

            fragment.appendChild(
                createElement('dd', '', value ?? '-')
            );

        });

        const detailContainer = $('event-modal-details');

        detailContainer.replaceChildren(fragment);

        detailContainer.hidden = false;

    } catch (error) {

        if (requestId !== modalRequest) return;

        const errorBox = $('event-modal-error');

        errorBox.textContent = error.message;

        errorBox.hidden = false;

    } finally {

        if (requestId === modalRequest) {
            $('event-modal-loading').hidden = true;
        }

    }
}

function confirmDeleteEvent(id) {

    modalRequest++;

    const event = events.find(
        item => String(item.id) === String(id)
    );

    resetActionModal();

    setText(
        'event-modal-title',
        'Konfirmasi Hapus Event'
    );

    setText(
        'event-modal-message',
        `Apakah kamu yakin ingin menghapus event "${event?.judul || id}"? Data yang dihapus tidak dapat dikembalikan.`
    );

    $('event-delete-id').value = id;

    $('event-delete-form').hidden = false;

    $('event-confirm-delete').disabled = false;

    openActionModal();

}

$('event-delete-form').addEventListener(
    'submit',
    async event => {

        event.preventDefault();

        if (isDeleting) return;

        const id = $('event-delete-id').value;

        if (!id) return;

        const confirmButton = $('event-confirm-delete');
        const errorBox = $('event-modal-error');

        isDeleting = true;

        confirmButton.disabled = true;

        eventModal.querySelectorAll('[data-close-modal]')
            .forEach(button => {
                button.disabled = true;
            });

        $('event-modal-loading').hidden = false;

        errorBox.hidden = true;

        let deleted = false;

        try {

            const result = await requestAPI(
                `${EVENT_API}/${encodeURIComponent(id)}`,
                {
                    method: 'DELETE'
                }
            );

            showNotification(
                result.pesan ||
                'Event berhasil dihapus.'
            );

            deleted = true;

        } catch (error) {

            errorBox.textContent = error.message;

            errorBox.hidden = false;

        } finally {

            isDeleting = false;

            confirmButton.disabled = false;

            $('event-modal-loading').hidden = true;

            eventModal.querySelectorAll('[data-close-modal]')
                .forEach(button => {
                    button.disabled = false;
                });

        }

        if (deleted) {

            closeActionModal();

            await loadEvents();

        }

    }
);

let isOpeningEdit = false;

tableBody.addEventListener('click', async event => {

    const button = event.target.closest(
        'button[data-action][data-id]'
    );

    if (!button || !tableBody.contains(button)) return;

    if (isOpeningEdit || isSubmitting || isDeleting) {
        return;
    }

    const action = button.dataset.action;
    const id = button.dataset.id;

    switch (action) {

        case 'detail':

            await showEventDetail(id);

            break;

        case 'edit':

            isOpeningEdit = true;

            $('event-add-btn').disabled = true;

            try {

                await editEvent(id, button);

            } finally {

                isOpeningEdit = false;

                $('event-add-btn').disabled = false;

            }

            break;

        case 'delete':

            confirmDeleteEvent(id);

            break;

    }

});

document.addEventListener('keydown', event => {

    const activeModal = !formModal.hidden
        ? formModal
        : !eventModal.hidden
            ? eventModal
            : null;

    if (!activeModal) return;

    if (event.key === 'Escape') {

        if (activeModal === formModal) {
            closeFormModal();
        } else {
            closeActionModal();
        }

        return;

    }

    if (event.key === 'Tab') {

        const focusable = [
            ...activeModal.querySelectorAll(
                'button, input, select, textarea, a[href], [tabindex="0"]'
            )
        ].filter(element => {

            return !element.disabled &&
                element.tabIndex >= 0 &&
                element.getClientRects().length > 0;

        });

        if (!focusable.length) {

            event.preventDefault();

            activeModal.querySelector('[role="dialog"]')
                ?.focus();

            return;
        }

        const first = focusable[0];

        const last = focusable[focusable.length - 1];

        if (
            event.shiftKey &&
            (
                document.activeElement === first ||
                !focusable.includes(document.activeElement)
            )
        ) {

            event.preventDefault();

            last.focus();

        } else if (
            !event.shiftKey &&
            (
                document.activeElement === last ||
                !focusable.includes(document.activeElement)
            )
        ) {

            event.preventDefault();

            first.focus();

        }

    }

});

function initEventModule() {

    setEventState('idle');

    updatePreview();

    requestAnimationFrame(() => {

        loadEvents();

    });

}

initEventModule();
