(() => {
  const tbody = document.getElementById('tbodyPeserta');
  const searchInput = document.getElementById('searchPeserta');
  const counterEl = document.getElementById('counterPeserta');
  const formPeserta = document.getElementById('formPeserta');

  const modal = document.getElementById('modalPeserta');
  const modalTitle = document.getElementById('modalTitle');
  const modalMessage = document.getElementById('modalMessage');
  const btnBatal = document.getElementById('btnBatalModal');
  const btnKonfirmasi = document.getElementById('btnKonfirmasiModal');
  const toastEl = document.getElementById('toastPeserta');

  let pendingAction = null;
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toastEl || !msg) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 3000);
  };

  const openModal = ({
    title,
    message,
    showConfirm = true,
    confirmText = 'Ya, Hapus',
    onConfirm = null,
  }) => {
    if (!modal) return;
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    btnKonfirmasi.textContent = confirmText;
    btnKonfirmasi.style.display = showConfirm ? 'inline-block' : 'none';
    pendingAction = onConfirm;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    btnBatal?.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    pendingAction = null;
  };

  btnBatal?.addEventListener('click', closeModal);

  btnKonfirmasi?.addEventListener('click', () => {
    const fn = pendingAction;
    closeModal();
    if (typeof fn === 'function') fn();
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-open')) {
      closeModal();
    }
  });

  // Live search + real-time counter
  const updateCounter = () => {
    if (!tbody || !counterEl) return;
    const rows = [...tbody.querySelectorAll('tr')];
    const visible = rows.filter((r) => r.style.display !== 'none').length;
    counterEl.textContent = `Tampil ${visible} dari ${rows.length} peserta`;
  };

  const filterRows = () => {
    if (!tbody || !searchInput) return;
    const q = searchInput.value.trim().toLowerCase();
    tbody.querySelectorAll('tr').forEach((row) => {
      row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
    updateCounter();
  };

  searchInput?.addEventListener('input', filterRows);

  // Event delegation submit form hapus -> Custom Modal
  tbody?.addEventListener('submit', (e) => {
    const deleteForm = e.target.closest('.form-hapus-peserta');
    if (!deleteForm) return;
    e.preventDefault();

    const row = deleteForm.closest('tr');
    const { nama, nim } = row?.dataset || {};
    openModal({
      title: 'Konfirmasi Hapus Peserta',
      message: `Hapus peserta ${nama || '-'} (${nim || '-'})?`,
      showConfirm: true,
      confirmText: 'Ya, Hapus',
      onConfirm: () => deleteForm.submit(),
    });
  });

  // Event delegation tombol Detail di tbody
  tbody?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action="detail"]');
    if (!btn) return;

    const row = btn.closest('tr');
    const { nama, nim, email, noHp, prodi } = row?.dataset || {};
    openModal({
      title: 'Detail Peserta',
      message: `Nama: ${nama || '-'} | NIM: ${nim || '-'} | Email: ${email || '-'} | No HP: ${noHp || '-'} | Prodi: ${prodi || '-'}`,
      showConfirm: false,
    });
  });

  // Validasi Regex real-time (selaras dengan pesertaController.js) & Anti-XSS
  const rules = {
    nama: {
      regex: /^.{1,100}$/,
      msg: 'Nama wajib diisi (maksimal 100 karakter).',
    },
    nim: {
      regex: /^\d{1,20}$/,
      msg: 'NIM harus berupa angka (maksimal 20 digit).',
    },
    email: {
      regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      msg: 'Format email tidak valid.',
    },
    no_hp: {
      regex: /^\d{8,20}$/,
      msg: 'No HP harus berupa angka 8-20 digit.',
    },
    prodi: {
      regex: /^.{1,80}$/,
      msg: 'Prodi wajib diisi (maksimal 80 karakter).',
    },
  };

  const validateInput = (input) => {
    const rule = rules[input.name];
    if (!rule) return true;

    const value = input.value.trim();
    const ok = rule.regex.test(value);

    input.classList.toggle('is-valid', ok);
    input.classList.toggle('is-invalid', !ok);

    const errEl = formPeserta?.querySelector(`.error-msg[data-for="${input.name}"]`);
    if (errEl) {
      errEl.textContent = ok ? '' : rule.msg;
    }
    return ok;
  };

  if (formPeserta) {
    const inputs = [...formPeserta.querySelectorAll('input[name]')];
    inputs.forEach((inp) => inp.addEventListener('input', () => validateInput(inp)));

    formPeserta.addEventListener('submit', (e) => {
      const allValid = inputs.map(validateInput).every(Boolean);
      if (!allValid) {
        e.preventDefault();
        inputs.find((inp) => inp.classList.contains('is-invalid'))?.focus();
        showToast('Periksa kembali isian yang belum valid.');
      }
    });
  }

  // Toast otomatis jika ada alert sukses dari query ?msg= di EJS
  const flashSuccess = document.querySelector('.alert.success');
  if (flashSuccess?.textContent?.trim()) {
    showToast(flashSuccess.textContent.trim());
  }

  updateCounter();
})();