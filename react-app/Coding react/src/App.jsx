import { useState } from "react";

function App() {
  const [items, setItems] = useState([
    "Belajar React",
    "Mengejar Praktikum",
    "Review Materi"
  ]);
  const [showList, setShowList] = useState(true);

  return (
    <div>
      <h3>Daftar Aktifitas</h3>
      {showList && (
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      )}
      {items.length === 0 ? (
        <p>Data tidak tersedia</p>
      ):(
        <p>Jumlah aktifitas: {items.length}</p>
      )}
      <button onClick={() => setShowList(!showList)}>
        {showList ? "Sembunyikan" : "Tampilkan"}
      </button>
    </div>
    
  );
}

export default App;