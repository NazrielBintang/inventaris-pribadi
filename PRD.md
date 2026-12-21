## 1. Tujuan

Mencatat barang pribadi (nama, kategori, kondisi, jumlah, status) dengan penyimpanan otomatis di browser.

## 2. Kontrak Data

- Key localStorage: "inventaris-pribadi-items"
- Objek: { id, name, category, condition, quantity, checked }
  - category: "Elektronik" | "Audio" | "Dokumen" | "Lainnya"
  - condition: "Baik" | "Perlu Cek" | "Rusak"

## 3. Fitur Bertahap

- PR 1 (feat/form-input): Form tambah barang + validasi nama wajib & jumlah >= 1.
- PR 2 (feat/filter-search): Filter kategori/status + search bar case-insensitive.
- PR 3 (feat/ringkasan-stats): Ringkasan total item, total unit, dan aksi toggle/hapus.
