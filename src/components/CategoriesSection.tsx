'use client';

import styles from './CategoriesSection.module.css';

const categories = [
  {
    id: 1,
    nome: 'Reflorestadas',
    descricao: 'Madeiras de plantio sustentável',
    emoji: '🌲',
    cor: '#8d6e63'
  },
  {
    id: 2,
    nome: 'Nativas',
    descricao: 'Espécies nobres da floresta',
    emoji: '🌿',
    cor: '#a1887f'
  },
  {
    id: 3,
    nome: 'Exóticas',
    descricao: 'Madeiras importadas premium',
    emoji: '🌴',
    cor: '#bcaaa4'
  },
  {
    id: 4,
    nome: 'Tratadas',
    descricao: 'Resistência e durabilidade',
    emoji: '♻️',
    cor: '#d7ccc8'
  }
];

export default function CategoriesSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Categorias de Madeira</h2>
        <p className={styles.subtitle}>Explore nossos produtos por tipo de madeira</p>

        <div className={styles.grid}>
          {categories.map((category) => (
            <div key={category.id} className={styles.card}>
              <div className={styles.icon}>{category.emoji}</div>
              <h3 className={styles.cardTitle}>{category.nome}</h3>
              <p className={styles.cardDescription}>{category.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}