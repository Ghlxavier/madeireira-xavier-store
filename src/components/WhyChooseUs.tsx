'use client';

import styles from './WhyChooseUs.module.css';

const reasons = [
  {
    id: 1,
    titulo: 'Qualidade Garantida',
    descricao: 'Madeiras selecionadas e certificadas, com rigoroso controle de qualidade em cada etapa.',
    icone: '✓'
  },
  {
    id: 2,
    titulo: 'Entrega Rápida',
    descricao: 'Logística eficiente que garante entrega dentro do prazo em todo o Brasil.',
    icone: '⚡'
  },
  {
    id: 3,
    titulo: 'Variedade Premium',
    descricao: 'Amplo catálogo de madeiras nobres, tratadas e de reflorestamento.',
    icone: '🌳'
  },
  {
    id: 4,
    titulo: 'Suporte Especializado',
    descricao: 'Equipe técnica disponível para orientar na escolha do melhor produto.',
    icone: '👥'
  },
  {
    id: 5,
    titulo: 'Preços Competitivos',
    descricao: 'Parcerias diretas com fornecedores garantem os melhores valores.',
    icone: '💰'
  },
  {
    id: 6,
    titulo: 'Sustentabilidade',
    descricao: 'Compromisso com práticas eco-responsáveis e reflorestamento.',
    icone: '🌱'
  }
];

export default function WhyChooseUs() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Por que nos escolher</h2>
        <p className={styles.subtitle}>Somos líderes no mercado de madeiras de qualidade</p>

        <div className={styles.grid}>
          {reasons.map((reason) => (
            <div key={reason.id} className={styles.card}>
              <div className={styles.iconContainer}>
                <span className={styles.icon}>{reason.icone}</span>
              </div>
              <h3 className={styles.cardTitle}>{reason.titulo}</h3>
              <p className={styles.cardDescription}>{reason.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}