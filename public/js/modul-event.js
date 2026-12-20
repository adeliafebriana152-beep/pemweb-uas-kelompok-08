const initEventList = () => {
  const list = document.querySelector("#event-list");

  if (!list) return;

  const tbody = list.querySelector("#event-table-body");
  const filter = list.querySelector("#event-filter");
  const search = list.querySelector("#event-search");
  const status = list.querySelector("#event-status");
  const count = list.querySelector("#event-count");
  const empty = list.querySelector("#event-empty");
  const tableWarp = list.querySelector("#event-table-wrap");

  const filterEvents = () => {
    const keyword = search.value.trim().toLowerCase();
    const rows = [...tbody.querySelectorAll("[data-event-row]")];

    let visible = 0;

    rows.forEach((row) => {
      const searchable = ["Judul", "Kategori", "Lokasi"]
        .map((label) =>
          row.querySelector(`[data-label="${label}"]`).textContent.trim(),
        )
        .join(" ")
        .toLowerCase("id");

      const matches =
        searchable.includes(keyword) &&
        (!status.value || row.dataset.status === status.value);
      row.classList.toggle("event-row-hidden", !matches);

      if (matches) {
        visible++;
        row.querySelector('[data-label="No"]').textContent = String(visible);
      }
    });
    count.textContent = `Menampilkan ${visible} dari ${rows.length} event`;
    empty.textContent =
      rows.length || keyword || status.value
        ? "Tidak ada event yang sesuai dengan pencarian"
        : "Belum ada event yang dimuat";

    empty.hidden = visible !== 0;
    tableWarp.hidden = visible === 0;
  };
  search.addEventListener("input", filterEvents);

  status.addEventListener("change", filterEvents);
  filter.addEventListener("submit", (event) => {
    event.preventDefault();
    filterEvents();
  });

  filter.addEventListener("reset", (event) => {
    event.preventDefault();
    search.value = "";
    status.value = "";

    filterEvents();
    search.focus();
  });

  filterEvents();

  count.textContent = `Menampilkan ${tbody.querySelectorAll("[data-event-row]").length} event`;

  const modal = document.querySelector("#event-modal");
  const dialog = modal.querySelector('[role="dialog"]');
  const modalTitle = modal.querySelector("#event-modal-title");
  const message = modal.querySelector("#event-modal-message");
  const details = modal.querySelector("#event-modal-details");
  const cancel = modal.querySelector("#event-modal-cancel");
  const deleteForm = modal.querySelector("#event-delete-form");
  const confirmButton = modal.querySelector("#event-confirm-delete");

  let previousFocus = null;

  const openModal = (trigger, row) => {
    previousFocus = trigger;

    confirmButton.textContent = "Ya, hapus event";

    const title = row.querySelector('[data-label="Judul"]').textContent.trim();

    const isDelete = trigger.dataset.action === "delete";

    details.replaceChildren();

    modalTitle.textContent = isDelete ? `Hapus Event?` : `Detail Event`;

    message.textContent = isDelete
      ? `Event "${title}" akan dihapus permanen. ` +
        `Peserta dan panitia terkait akan kehilangan relasi event, ` +
        `sedangkan tugas terkait ikut terhapus.`
      : title;

    details.hidden = isDelete;
    deleteForm.hidden = !isDelete;
    confirmButton.disabled = !isDelete;

    cancel.textContent = isDelete ? "Batal" : "Tutup";

    if (isDelete) {
      deleteForm.setAttribute("action", trigger.dataset.deleteUrl);
    } else {
      deleteForm.removeAttribute("action");
      const fields = [
        ["Deskripsi", row.dataset.description || "Tidak ada deskripsi"],
        ...[
          "Kategori",
          "Tanggal",
          "Waktu",
          "Lokasi",
          "Kuota",
          "Peserta",
          "Panitia",
          "Tugas",
          "Status",
        ].map((label) => [
          label,
          row.querySelector(`[data-label="${label}"]`).textContent.trim(),
        ]),
      ];
      fields.forEach(([label, value]) => {
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = label;
        dd.textContent = value;
        details.append(dt, dd);
      });
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");

    list.inert = true;
    document.body.classList.add("event-modal-open");

    cancel.focus();
  };

  const closeModal = () => {
    modal.classList.remove("is-open");

    list.inert = false;
    previousFocus?.focus();

    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("event-modal-open");

    deleteForm.removeAttribute("action");
    confirmButton.disabled = true;

    previousFocus = null;
  };

  tbody.addEventListener("click", (event) => {
    const trigger = event.target.closest("button[data-action]");

    if (!trigger || !tbody.contains(trigger)) return;

    const row = trigger.closest("[data-event-row]");

    if (!row || !["detail", "delete"].includes(trigger.dataset.action)) return;

    openModal(trigger, row);
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.closest("[data-close-modal]")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
    }

    if (event.key === "Tab") {
      const focusable = [
        ...dialog.querySelectorAll("button:not([disabled])"),
      ].filter((button) => !button.closest("[hidden]"));

      const first = focusable[0];
      const last = focusable.at(-1);

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  deleteForm.addEventListener("submit", (event) => {
    const action = deleteForm.getAttribute("action") || "";

    if (
      !modal.classList.contains("is-open") ||
      deleteForm.hidden ||
      !/^\/event\/\d+\/delete$/.test(action)
    ) {
      event.preventDefault();
      return;
    }

    confirmButton.disabled = true;
    confirmButton.textContent = "Menghapus...";
  });
};

// Regex untuk validasi formulir Event
const titlePattern = /^(?=.*[\p{L}\p{N}])[^<>\u0000-\u001f\u007f]{1,150}$/u;

const locationPattern = /^(?=.*[\p{L}\p{N}])[^<>\u0000-\u001f\u007f]{1,255}$/u;

const descriptionPattern =
  /^[^\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]*$/u;

const datePattern = /^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/;

const isRealDate = (value) => {
  if (!datePattern.test(value) || Number(value.slice(0, 4)) < 1000)
    return false;

  const date = new Date(`${value}T00:00:00Z`);

  return (
    !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
};

const rules = {
  judul: {
    test: (value) => titlePattern.test(value) && value.length <= 150,
    message:
      "Judul wajib berisi huruf atau angka, maksimal 150 karakter, tanpa < atau >.",
  },

  deskripsi: {
    test: (value) => descriptionPattern.test(value) && value.length <= 16000,
    message:
      "Deskripsi maksimal 16.000 karakter dan tidak boleh berisi karakter kontrol.",
  },

  kategori: {
    test: (value) => /^(Akademik|Non-Akademik)$/.test(value),
    message: "Pilih kategori yang valid.",
  },

  tanggal: {
    test: isRealDate,
    message: "Masukkan tanggal kalender yang valid.",
  },

  waktu: {
    test: (value) => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value),
    message: "Masukkan waktu yang valid.",
  },

  lokasi: {
    test: (value) => locationPattern.test(value) && value.length <= 255,
    message:
      "Lokasi wajib berisi huruf atau angka, maksimal 255 karakter, tanpa < atau >.",
  },

  kuota: {
    test: (value) =>
      /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= 4294967295,
    message:
      "Kuota harus berupa bilangan bulat positif dan maksimal 4.294.967.295.",
  },

  status: {
    test: (value) => /^(dibuka|ditutup|selesai)$/.test(value),
    message: "Pilih status yang valid.",
  },
};

const initEventForm = () => {
  const form = document.querySelector("#event-form");

  if (!form) return;
  const summary = document.querySelector("#event-form-summary");
  const fields = Object.keys(rules).map((name) =>
    form.elements.namedItem(name),
  );

  let submitted = false;
  const validateField = (field) => {
    const { name, value } = field;
    const rule = rules[name];
    const valid = rule.test(value.trim()) && !field.validity.badInput;
    const error = document.querySelector(`#error-${name}`);

    field.classList.toggle("is-valid", valid);
    field.classList.toggle("is-invalid", !valid);
    field.setAttribute("aria-invalid", String(!valid));

    error.textContent = valid ? "" : rule.message;

    return valid;
  };

  const updatePreview = () => {
    const values = Object.fromEntries(
        fields.map(({ name, value }) =>
            [name, value.trim()]
        )
    );
    const setPreview = (name, value) => {
        document.querySelector(`#preview-${name}`)
            .textContent = value;
    };

    setPreview(
        'judul',
        values.judul || 'Judul event'
    );
    setPreview(
        'deskripsi',
        values.deskripsi || 'Deskripsi event belum diisi.'
    );
    setPreview(
        'kategori',
        values.kategori || '-'
    );
    setPreview(
        'tanggal',
        isRealDate(values.tanggal)
            ? new Intl.DateTimeFormat('id-ID', {
                dateStyle: 'medium',
                timeZone: 'UTC'
            }).format(new Date(`${values.tanggal}T00:00:00Z`))
            : '-'
    );
    setPreview(
        'waktu',
        values.waktu || '-'
    );
    setPreview(
        'lokasi',
        values.lokasi || '-'
    );
    setPreview(
        'kuota',
        rules.kuota.test(values.kuota)
            ? `${Number(values.kuota).toLocaleString('id-ID')} orang`
            : '-'
    );

    const badge = document.querySelector('#preview-status');
    const currentStatus = rules.status.test(values.status)
        ? values.status
        : '';
    badge.textContent = currentStatus
        ? currentStatus.charAt(0).toUpperCase() + currentStatus.slice(1)
        : '-';
    badge.classList.remove(
        'badge-dibuka',
        'badge-ditutup',
        'badge-selesai'
    );
    if (currentStatus) {
        badge.classList.add(`badge-${currentStatus}`);
    }
};

  const handleFieldChange = (event) => {
    const field = event.target;
    if (!fields.includes(field)) return;
    validateField(field);
    updatePreview();
    if (submitted) {
      const invalidCount = fields.filter((item) =>
        item.classList.contains("is-invalid"),
      ).length;

      summary.textContent = invalidCount
        ? `Periksa kembali ${invalidCount} kolom yang belum valid.`
        : "Semua kolom valid. Event siap disimpan.";

      summary.classList.toggle("has-error", invalidCount > 0);
    }
  };

  form.addEventListener("input", handleFieldChange);
  form.addEventListener("change", handleFieldChange);
  form.addEventListener("submit", (event) => {
    submitted = true;

    const invalidFields = fields.filter((field) => !validateField(field));

    if (invalidFields.length) {
      event.preventDefault();
      summary.textContent = `Periksa kembali ${invalidFields.length} kolom yang belum valid.`;
      summary.classList.add("has-error");
      invalidFields[0].focus();

      return;
    }

    summary.textContent = "Menyimpan event...";
    summary.classList.remove("has-error");
  });

  form.noValidate = true;
  updatePreview();
};

initEventList();
initEventForm();
