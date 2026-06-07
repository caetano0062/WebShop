
import Link from 'next/link';
import LikeButton from './LikeButton';
import styles from './ProductCard.module.css';

export default function ProductCard({ produto }) {
  return (
    <div className={styles.card}>
      <h2>{produto.nome}</h2>
      <p>R$ {produto.preco.toFixed(2)}</p>
      <Link href={`/produtos/${produto.id}`} className={styles.linkDetalhes}>
        Ver Detalhes
      </Link>
      <LikeButton />
    </div>
  );
}