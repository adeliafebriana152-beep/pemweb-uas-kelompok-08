
const initEventList = () => {
    const list = document.querySelector('#event-list');

    if (!list) return;

    const tbody = list.querySelector('#event-table-body');
    const count = list.querySelector('#event-count');

    const rows = [...tbody.querySelectorAll('[data-event-row]')];

    count.textContent = `Menampilkan ${rows.length} event`;
};

initEventList();
