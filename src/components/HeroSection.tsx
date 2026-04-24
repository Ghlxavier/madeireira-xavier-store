'use client';

import Link from 'next/link';
import styles from './HeroSection.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <h1 className={styles.title}>Madeira de Qualidade para Seus Projetos</h1>
        
        <p className={styles.subtitle}>
          Fornecedor premium de madeiras nobres e tratadas. Entregamos qualidade e pontualidade em todo o Brasil.
        </p>

        <div className={styles.buttons}>
          <Link href="/catalogo" className={styles.primary}>
            Explorar Catálogo
          </Link>
          <Link href="/carrinho" className={styles.secondary}>
            Solicitar Orçamento
          </Link>
        </div>
      </div>
    </section>
  );
}