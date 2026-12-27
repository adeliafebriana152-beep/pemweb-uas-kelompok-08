const API = '/api/peserta';
const tbody = document.querySelector('#tbody-peserta');
const stateEl = document.querySelector('#ui-state');
const searchEl = document.querySelector('#search-peserta');
const form = document.querySelector('#form-peserta');
const btnSubmit = form.querySelector('button[type="submit"]');

let timer;

function setState(state, msg = '') {
  const frag = document.createDocumentFragment();
  if (state === 'loading') frag.append(Object.assign(document.createElement('p'), { textContent: 'Memuat...' }));
  if (state === 'empty') frag.append(Object.assign(document.createElement('p'), { textContent: msg || 'Data kosong.' }));
  if (state === 'error') {
    const p = Object.assign(document.createElement('p'), { textContent: msg || 'Gagal memuat.' });
    const btn = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Retry' });
    btn.onclick = () => load(searchEl.value.trim());
    frag.append(p, btn);
  }
  stateEl.replaceChildren(frag);
}

async function api(url, opts = {}) {
  const res = await fetch(url, opts);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.pesan || `HTTP ${res.status}`);
  return data;
}

async function load(q = '') {
  setState('loading');
  try {
    const { data = [] } = await api(q ? `${API}?q=${encodeURIComponent(q)}` : API);
    if (!data.length) {
      tbody.replaceChildren();
      return setState('empty');
    }
    setState('success');
    const frag = document.createDocumentFragment();
    for (const row of data) {
      const tr = document.createElement('tr');
      tr.dataset.id = row.id;
      const tdNama = Object.assign(document.createElement('td'), { textContent: row.nama });
      const tdEmail = Object.assign(document.createElement('td'), { textContent: row.email });
      const btnDel = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Hapus', dataset: { del: row.id } });
      const tdAksi = document.createElement('td');
      tdAksi.append(btnDel);
      tr.append(tdNama, tdEmail, tdAksi);
      frag.append(tr);
    }
    tbody.replaceChildren(frag);
  } catch (e) {
    setState('error', e.message);
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const payload = { nama: fd.get('nama')?.trim(), email: fd.get('email')?.trim() };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email || '')) return setState('error', 'Email tidak valid.');

  btnSubmit.disabled = true;
  try {
    await api(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    form.reset();
    await load(searchEl.value.trim());
  } catch (e) {
    setState('error', e.message);
  } finally {
    btnSubmit.disabled = false;
  }
});

searchEl.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => load(searchEl.value.trim()), 300);
});

tbody.addEventListener('click', async (e) => {
  const id = e.target.closest('[data-del]')?.dataset.del;
  if (!id) return;
  try {
    await api(`${API}/${id}`, { method: 'DELETE' });
    await load(searchEl.value.trim());
  } catch (e) {
    setState('error', e.message);
  }
});

setState('idle');
load();