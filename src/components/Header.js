
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <h1>Meu Catálogo</h1>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/sobre">Sobre</Link>
        <Link href="/produtos">Produtos</Link>
        <Link href="/carrinho">Carrinho</Link>
      </nav>
    </header>
  );
}