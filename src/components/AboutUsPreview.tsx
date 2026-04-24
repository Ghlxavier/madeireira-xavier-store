'use client';

import Link from 'next/link';
import styles from './AboutUsPreview.module.css';

export default function AboutUsPreview() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Madeireira Xavier</h2>
          <p className={styles.subtitle}>Tradição e qualidade em madeiras desde 1998</p>

          <div className={styles.text}>
            <p>
              A Madeireira Xavier é uma empresa de referência no mercado de madeiras nobres e tratadas, 
              com mais de 25 anos de experiência no atendimento a profissionais e empreendedores.
            </p>

            <p>
              Nosso compromisso é fornecer produtos de qualidade excepcional, com pontualidade na entrega 
              e preços competitivos. Trabalhamos com as melhores madeiras do Brasil e do mundo, 
              sempre respeitando as práticas de sustentabilidade.
            </p>

            <p>
              Contamos com uma equipe especializada pronta para orientar você na escolha da melhor madeira 
              para seu projeto, garantindo resultados excepcionais e duráveis.
            </p>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.number}>25+</span>
              <span className={styles.label}>Anos de Experiência</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.number}>1000+</span>
              <span className={styles.label}>Clientes Satisfeitos</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.number}>50+</span>
              <span className={styles.label}>Tipos de Madeira</span>
            </div>
          </div>

          <Link href="/sobre" className={styles.button}>
            Saiba Mais Sobre Nós
          </Link>
        </div>

        <div className={styles.image}>
          <div className={styles.imagePlaceholder}>
            <span>🪵</span>
          </div>
        </div>
      </div>
    </section>
  );
}