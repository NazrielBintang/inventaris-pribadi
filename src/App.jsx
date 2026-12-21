<p>Inventaris pribadi — versi main terverifikasi</p>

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

  return (
    <div className="wadah">
      <header className="header-app">
        <h1>Inventaris Pribadi</h1>
        <p>Catatan barang pribadi dengan penyimpanan lokal & alur PR</p>
      </header>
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
