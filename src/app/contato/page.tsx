'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    assunto: '',
    mensagem: ''
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nome || !formData.email || !formData.mensagem) {
      setStatus('error');
      setMessage('Por favor, preencha todos os campos obrigatórios');
      return;
    }

    setStatus('loading');

    try {
      // Simular envio
      await new Promise(resolve => setTimeout(resolve, 1500));

      setStatus('success');
      setMessage('Mensagem enviada com sucesso! Entraremos em contato em breve.');
      setFormData({
        nome: '',
        email: '',
        telefone: '',
        assunto: '',
        mensagem: ''
      });

      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 4000);
    } catch (error) {
      setStatus('error');
      setMessage('Erro ao enviar mensagem. Tente novamente.');
    }
  };

  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1 className={styles.title}>Entre em Contato</h1>
          <p className={styles.subtitle}>
            Estamos aqui para responder suas dúvidas e ajudar com seus projetos
          </p>
        </div>
      </section>

      {/* Seção Principal */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.content}>
            {/* Formulário */}
            <div className={styles.formSection}>
              <h2 className={styles.formTitle}>Envie uma Mensagem</h2>
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                  <label htmlFor="nome">Nome *</label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    disabled={status === 'loading'}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="email">E-mail *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={status === 'loading'}
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="telefone">Telefone</label>
                  <input
                  type="tel"
                    id="telefone"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleChange}
                    disabled={status === 'loading'}
                    placeholder="(61) 9999-9999"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="assunto">Assunto</label>
                  <select
                    id="assunto"
                    name="assunto"
                    value={formData.assunto}
                    onChange={handleChange}
                    disabled={status === 'loading'}
                  >
                    <option value="">Selecione um assunto</option>
                    <option value="orcamento">Solicitar Orçamento</option>
                    <option value="duvida">Dúvida sobre Produto</option>
                    <option value="pedido">Acompanhar Pedido</option>
                    <option value="reclamacao">Reclamação/Sugestão</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="mensagem">Mensagem *</label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    value={formData.mensagem}
                    onChange={handleChange}
                    disabled={status === 'loading'}
                    rows={6}
                    required
                  />
                </div>

                {message && (
                  <div className={`${styles.message} ${styles[status]}`}>
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className={styles.submitButton}
                >
                  {status === 'loading' ? 'Enviando...' : 'Enviar Mensagem'}
                </button>
              </form>
            </div>

            {/* Informações de Contato */}
            <div className={styles.infoSection}>
              <h2 className={styles.infoTitle}>Informações de Contato</h2>

              {/* WhatsApp */}
              <div className={styles.contactCard}>
                <span className={styles.icon}>💬</span>
                <div className={styles.contactContent}>
                  <h3>WhatsApp</h3>
                  <div className={styles.contactDetails}>
                    <p>
                      <strong>Atendente Rafaela:</strong><br />
                      <a href="https://wa.me/556199961228" target="_blank" rel="noopener noreferrer">
                        +55 61 9996-1228
                      </a>
                    </p>
                    <p>
                      <strong>Francisco:</strong><br />
                      <a href="https://wa.me/5561992995902" target="_blank" rel="noopener noreferrer">
                        +55 61 9299-5902
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className={styles.contactCard}>
                <span className={styles.icon}>📧</span>
                <div className={styles.contactContent}>
                  <h3>E-mail</h3>
                  <p>
                    <a href="mailto:gustavohlxavier@gmail.com">
                      gustavohlxavier@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Instagram */}
              <div className={styles.contactCard}>
                <span className={styles.icon}>📷</span>
                <div className={styles.contactContent}>
                  <h3>Instagram</h3>
                  <p>
                    <a href="https://www.instagram.com/madeireirax/" target="_blank" rel="noopener noreferrer">
                      @madeireirax
                    </a>
                  </p>
                </div>
              </div>

              {/* Localização */}
              <div className={styles.contactCard}>
                <span className={styles.icon}>📍</span>
                <div className={styles.contactContent}>
                  <h3>Localização</h3>
                  <p>
                    QNO 08 CONJ A LOTE 26/28 ST. DE OFICINA - SETOR "O" - DF, <br />
                    Ceilândia Norte, Brasília - DF, 72251-801
                  </p>
                </div>
              </div>

              {/* Horário de Atendimento */}
              <div className={styles.contactCard}>
                <span className={styles.icon}>⏰</span>
                <div className={styles.contactContent}>
                  <h3>Horário de Atendimento</h3>
                  <p>
                    Segunda a Sexta: 08:00 - 18:00<br />
                    Sábado: 08:00 - 13:00<br />
                    Domingo: Fechado
                  </p>
                </div>
              </div>

              {/* Redes Sociais */}
              <div className={styles.socialSection}>
                <h3 className={styles.socialTitle}>Siga-nos nas Redes Sociais</h3>
                <div className={styles.socialLinks}>
                  <a href="https://www.instagram.com/madeireirax/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    📷 Instagram
                  </a>
                  <a href="https://wa.me/556199961228" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                    💬 WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className={styles.mapSection}>
        <div className={styles.container}>
          <h2 className={styles.mapTitle}>Nos Encontre</h2>
          <div className={styles.mapContainer}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3803.2324894850987!2d-48.12923!3d-15.8010591!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935bcd0f8888f671%3A0x73392fa18a52ce4d!2sMadeireira%20Xavier!5e0!3m2!1spt-BR!2sbr!4v1234567890"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: '12px' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <h2 className={styles.ctaTitle}>Dúvidas Frequentes?</h2>
          <p className={styles.ctaSubtitle}>
            Confira nossa seção de perguntas frequentes ou entre em contato conosco
          </p>
          <a href="/faq" className={styles.ctaButton}>
            Ver FAQ
          </a>
        </div>
      </section>
    </main>
  );
}