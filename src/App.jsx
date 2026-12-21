import { useState, useEffect } from "react";
import "./App.css";
import ItemForm from "./components/ItemForm";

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

  useEffect(() => {
    localStorage.setItem("inventaris-pribadi-items", JSON.stringify(items));
  }, [items]);

  const handleAddItem = (newItem) => {
    setItems([...items, newItem]);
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
      <p className="meta-text">Total jenis barang tersimpan: {items.length}</p>
    </div>
  );
}

export default App;
