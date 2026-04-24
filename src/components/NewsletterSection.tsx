'use client';

import { useState } from 'react';
import styles from './NewsletterSection.module.css';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      setStatus('error');
      setMessage('Por favor, insira seu e-mail');
      return;
    }

    setStatus('loading');

    try {
      // Simular chamada à API
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Aqui você pode integrar com serviço real (Mailchimp, SendGrid, etc)
      console.log('Email cadastrado:', email);

      setStatus('success');
      setMessage('E-mail cadastrado com sucesso! ✓');
      setEmail('');

      // Limpar mensagem após 3 segundos
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 3000);
    } catch (error) {
      setStatus('error');
      setMessage('Erro ao cadastrar. Tente novamente.');
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Receba Nossas Novidades</h2>
          <p className={styles.subtitle}>
            Fique por dentro de promoções, novos produtos e dicas sobre madeiras
          </p>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <input
                type="email"
                placeholder="Seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'loading'}
                className={styles.input}
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className={styles.button}
              >
                {status === 'loading' ? 'Enviando...' : 'Inscrever'}
              </button>
            </div>

            {message && (
              <div className={`${styles.message} ${styles[status]}`}>
                {message}
              </div>
            )}
          </form>

          <p className={styles.terms}>
            Não enviamos spam. Você pode se desinscrever a qualquer momento.
          </p>
        </div>

        <div className={styles.benefits}>
          <div className={styles.benefit}>
            <span className={styles.icon}>📧</span>
            <span>Novidades exclusivas</span>
          </div>
          <div className={styles.benefit}>
            <span className={styles.icon}>🎁</span>
            <span>Promoções especiais</span>
          </div>
          <div className={styles.benefit}>
            <span className={styles.icon}>💡</span>
            <span>Dicas e tendências</span>
          </div>
        </div>
      </div>
    </section>
  );
}