import { useState } from "react";

function ItemList({ items, searchQuery, onToggleItem, onDeleteItem }) {
  const [categoryFilter, setCategoryFilter] = useState("Semua");
  const [statusFilter, setStatusFilter] = useState("Semua");
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = items.filter((item) => {
    const matchCategory =
      categoryFilter === "Semua" || item.category === categoryFilter;
    const matchStatus =
      statusFilter === "Belum Dicek"
        ? !item.checked
        : statusFilter === "Sudah Dicek"
          ? item.checked
          : true;
    const matchSearch = item.name.toLowerCase().includes(normalizedQuery);
    return matchCategory && matchStatus && matchSearch;
  });

  return (
    <div>
      <div className="baris" style={{ marginBottom: "10px" }}>
        {["Semua", "Elektronik", "Audio", "Dokumen", "Lainnya"].map((cat) => (
          <button
            key={cat}
            type="button"
            className={`tombol tombol-filter ${categoryFilter === cat ? "aktif" : ""}`}
            onClick={() => setCategoryFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="baris">
        {["Semua", "Belum Dicek", "Sudah Dicek"].map((st) => (
          <button
            key={st}
            type="button"
            className={`tombol tombol-filter ${statusFilter === st ? "aktif" : ""}`}
            onClick={() => setStatusFilter(st)}
          >
            {st}
          </button>
        ))}
      </div>

      {filteredItems.length === 0 ? (
        <p className="kosong">
          {normalizedQuery
            ? `Barang "${searchQuery}" tidak ditemukan pada filter aktif.`
            : "Tidak ada barang pada filter ini."}
        </p>
      ) : (
        <ul className="daftar-item">
          {filteredItems.map((item) => (
            <li key={item.id} className="item-baris">
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => onToggleItem(item.id)}
              />
              <span
                className={`item-nama ${item.checked ? "item-selesai" : ""}`}
              >
                {item.name}
              </span>
              <span className="meta-text">
                {item.category} · {item.quantity} unit
              </span>
              <span className={`badge badge-${item.condition}`}>
                {item.condition}
              </span>
              <button
                type="button"
                className="tombol tombol-hapus"
                onClick={() => onDeleteItem(item.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ItemList;
