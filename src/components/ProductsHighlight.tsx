'use client';

import Link from 'next/link';
import Image from 'next/image';
import styles from './ProductsHighlight.module.css';

const products = [
  {
    id: '1',
    nome: 'Cedro',
    categoria: 'Madeira Nobre',
    preco: 3500.00,
    imagem: 'https://picsum.photos/seed/cedro/400/300',
    descricao: 'Madeira nobre com aroma agradável, ideal para móveis finos.'
  },
  {
    id: '2',
    nome: 'Ipê',
    categoria: 'Madeira Nobre',
    preco: 5500.00,
    imagem: 'https://picsum.photos/seed/ipe/400/300',
    descricao: 'Extremamente resistente, perfeita para decks e estruturas.'
  },
  {
    id: '3',
    nome: 'Jatobá',
    categoria: 'Madeira Nobre',
    preco: 4500.00,
    imagem: 'https://picsum.photos/seed/jatoba/400/300',
    descricao: 'Alta durabilidade e resistência, ideal para pisos.'
  }
];

export default function ProductsHighlights() {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Produtos em Destaque</h2>
        <p className={styles.subtitle}>Conheça nossas madeiras mais procuradas</p>

        <div className={styles.grid}>
          {products.map((product) => (
            <div key={product.id} className={styles.card}>
              <div className={styles.imageContainer}>
                <img
                  src={product.imagem}
                  alt={product.nome}
                  className={styles.image}
                />
              </div>

              <div className={styles.content}>
                <span className={styles.category}>{product.categoria}</span>
                <h3 className={styles.productName}>{product.nome}</h3>
                <p className={styles.description}>{product.descricao}</p>

                <div className={styles.footer}>
                  <span className={styles.price}>{formatPrice(product.preco)}</span>
                  <Link href={`/catalogo/${product.id}`} className={styles.button}>
                    Ver Detalhes
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}