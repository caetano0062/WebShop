// src/app/produtos/page.js
"use client";
import { useState } from 'react';
import { produtos } from '../../data/produtos';
import ProductCard from '../../components/ProductCard';
import SearchBar from '../../components/SearchBar';

export default function Produtos() {
  const [busca, setBusca] = useState('');


  const produtosFiltrados = produtos.filter((produto) => 
    produto.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Nossos Produtos</h1>
      
     
      <SearchBar busca={busca} setBusca={setBusca} />
      
      <div className="grid">
        {produtosFiltrados.length > 0 ? (
          produtosFiltrados.map((produto) => (
            <ProductCard key={produto.id} produto={produto} />
          ))
        ) : (
          <p>Nenhum produto encontrado para sua busca.</p>
        )}
      </div>
    </div>
  );
}