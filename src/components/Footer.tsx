'use client';

import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Seção 1: Sobre */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Madeireira Xavier</h3>
          <p className={styles.description}>
            Fornecedor premium de madeiras nobres e tratadas. Qualidade garantida desde 2002.
          </p>
          <div className={styles.contact}>
            <p>
              <span className={styles.label}>📍</span> Brasília - DF, Brasil
            </p>
            <p>
              <span className={styles.label}>📞</span> (61) 9996-1228
            </p>
            <p>
              <span className={styles.label}>📧</span> mad_xavier@hotmail.com
            </p>
          </div>
        </div>

        {/* Seção 2: Produtos */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Produtos</h3>
          <ul className={styles.links}>
            <li>
              <Link href="/catalogo">Catálogo Completo</Link>
            </li>
            <li>
              <Link href="/catalogo?tipo=reflorestadas">Reflorestadas</Link>
            </li>
            <li>
              <Link href="/catalogo?tipo=nativas">Nativas</Link>
            </li>
            <li>
              <Link href="/catalogo?tipo=exoticas">Exóticas</Link>
            </li>
            <li>
              <Link href="/catalogo?tipo=tratadas">Tratadas</Link>
            </li>
          </ul>
        </div>

        {/* Seção 3: Empresa */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Empresa</h3>
          <ul className={styles.links}>
            <li>
              <Link href="/sobre">Sobre Nós</Link>
            </li>
            <li>
              <Link href="/contato">Contato</Link>
            </li>
            <li>
              <Link href="/faq">FAQ</Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <Link href="/politicas">Políticas</Link>
            </li>
          </ul>
        </div>

        {/* Seção 4: Redes Sociais */}
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Siga-nos</h3>
          <div className={styles.social}>
            <a href="https://facebook.com/madeireiraxavier" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              f
            </a>
            <a href="https://instagram.com/madeireirax" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              📷
            </a>
            <a href="https://whatsapp.com/madeireiraxavier" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              💬
            </a>
            <a href="https://youtube.com/@madeireiraxavier" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              ▶️
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className={styles.divider} />

      {/* Copyright */}
      <div className={styles.bottom}>
        <p className={styles.copyright}>
          &copy; {currentYear} Madeireira Xavier. Todos os direitos reservados.
        </p>
        <div className={styles.legal}>
          <Link href="/privacidade">Privacidade</Link>
          <Link href="/termos">Termos de Uso</Link>
        </div>
      </div>
    </footer>
  );
}