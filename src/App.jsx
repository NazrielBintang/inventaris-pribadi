import { useState, useEffect } from "react";
import "./App.css";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";

function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("inventaris-pribadi-items");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            name: "Kabel Jack Audio 6.5mm",
            category: "Audio",
            condition: "Baik",
            quantity: 2,
            checked: false,
          },
        ];
  });
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    localStorage.setItem("inventaris-pribadi-items", JSON.stringify(items));
  }, [items]);

  const handleAddItem = (newItem) => {
    setItems([...items, newItem]);
  };

  const handleToggleItem = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      ),
    );
  };

  const handleDeleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const totalJenis = items.length;
  const totalUnit = items.reduce(
    (acc, item) => acc + Number(item.quantity || 0),
    0,
  );
  const perluCek = items.filter((item) => item.condition !== "Baik").length;

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Inventaris Pribadi</h1>
        <p>Ringkasan stok & manajemen barang — cabang fitur</p>
      </header>

      <section className="ringkasan">
        <div className="stat-box">
          <div className="stat-label">Total Jenis Barang</div>
          <div className="stat-value">{totalJenis}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Total Unit</div>
          <div className="stat-value">{totalUnit}</div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Perlu Cek / Rusak</div>
          <div className="stat-value">{perluCek}</div>
        </div>
      </section>

      <section className="kartu">
        <h2>Tambah Barang</h2>
        <ItemForm onAddItem={handleAddItem} />
      </section>
      <section className="kartu">
        <h2>Daftar Barang</h2>
        <div className="baris" style={{ marginBottom: "12px" }}>
          <input
            className="input"
            type="text"
            placeholder="Cari nama barang..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <ItemList
          items={items}
          searchQuery={searchQuery}
          onToggleItem={handleToggleItem}
          onDeleteItem={handleDeleteItem}
        />
      </section>
    </div>
  );
}

export default App;
