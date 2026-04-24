import Link from 'next/link';
import { Product } from '@/types/product';
import styles from './CatalogCard.module.css';

export default function CatalogCard({ product }: { product: Product }) {
  const precoFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(product.preco);

  return (
    <Link href={`/orcamento?id=${product.id}`} className={styles.cardLink}>
      <div className={styles.card}>
        <img
          src={product.imagem}
          alt={product.nome}
          className={styles.imagem}
        />
        <div className={styles.content}>
          <h3 className={styles.nome}>{product.nome}</h3>
          <span className={styles.categoria}>{product.categoria}</span>
          <div className={styles.preco}>{precoFormatado}</div>
        </div>
      </div>
    </Link>
  );
}