import { useState } from "react";

function ItemForm({ onAddItem }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Elektronik");
  const [condition, setCondition] = useState("Baik");
  const [quantity, setQuantity] = useState(1);

  const qtyNumber = Number(quantity);
  const tidakValid =
    name.trim() === "" || Number.isNaN(qtyNumber) || qtyNumber < 1;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tidakValid) return;

    onAddItem({
      id: Date.now(),
      name: name.trim(),
      category,
      condition,
      quantity: Math.floor(qtyNumber),
      checked: false,
    });

    setName("");
    setCategory("Elektronik");
    setCondition("Baik");
    setQuantity(1);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="baris">
        <input
          className="input"
          type="text"
          placeholder="Nama barang (wajib diisi)..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select
          className="select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Elektronik">Elektronik</option>
          <option value="Audio">Audio</option>
          <option value="Dokumen">Dokumen</option>
          <option value="Lainnya">Lainnya</option>
        </select>
        <select
          className="select"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        >
          <option value="Baik">Baik</option>
          <option value="Perlu Cek">Perlu Cek</option>
          <option value="Rusak">Rusak</option>
        </select>
        <input
          className="input qty-input"
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <button className="tombol" type="submit" disabled={tidakValid}>
          Simpan
        </button>
      </div>
      {name.trim() === "" && (
        <p className="galat">Nama barang wajib diisi dan jumlah minimal 1.</p>
      )}
    </form>
  );
}

export default ItemForm;
