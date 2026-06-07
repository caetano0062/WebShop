
"use client";

export default function SearchBar({ busca, setBusca }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <input 
        type="text" 
        placeholder="Buscar produtos..." 
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={{ padding: '10px', width: '100%', maxWidth: '400px', borderRadius: '5px', border: '1px solid #ccc' }}
      />
    </div>
  );
}