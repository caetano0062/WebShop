
import { produtos } from '../../../data/produtos';
import Link from 'next/link';

export default async function DetalhesProduto({ params }) {
  // No Next.js 16 os params chegam como Promise
  const { id } = await params;

  // Encontra o produto pelo ID capturado na URL dinâmica
  const produto = produtos.find((p) => p.id.toString() === id);

  if (!produto) {
    return <h1>Produto não encontrado!</h1>;
  }

  return (
    <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
      <h1>{produto.nome}</h1>
      <h2 style={{ color: '#e74c3c', margin: '15px 0' }}>R$ {produto.preco.toFixed(2)}</h2>
      <p style={{ fontSize: '1.1rem', marginBottom: '30px', color: '#555' }}>{produto.descricao}</p>
      
      <Link href="/produtos" style={{ color: '#0070f3', textDecoration: 'underline', fontWeight: 'bold' }}>
        &larr; Voltar para a lista de produtos
      </Link>
    </div>
  );
}