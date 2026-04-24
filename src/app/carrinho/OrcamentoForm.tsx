'use client';

import { ClientData } from '@/lib/whatsappGenerator';
import styles from './page.module.css';

interface Props {
  data: ClientData;
  onChange: (data: ClientData) => void;
}

export default function OrcamentoForm({ data, onChange }: Props) {
  const handleChange =
    (field: keyof ClientData) => (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange({ ...data, [field]: e.target.value });
    };

  return (
    <div className={styles.formContainer}>
      <h2>Dados para Orçamento</h2>
      <div className={styles.formGrid}>
        <div>
          <label htmlFor="nome">Nome completo *</label>
          <input
            id="nome"
            type="text"
            placeholder="Seu nome"
            value={data.name}
            onChange={handleChange('name')}
            className={styles.input}
            required
          />
        </div>
        <div>
          <label htmlFor="email">E-mail *</label>
          <input
            id="email"
            type="email"
            placeholder="seu@email.com"
            value={data.email}
            onChange={handleChange('email')}
            className={styles.input}
            required
          />
        </div>
        <div>
          <label htmlFor="tel">Telefone/WhatsApp *</label>
          <input
            id="tel"
            type="tel"
            placeholder="(11) 98765-4321"
            value={data.tel}
            onChange={handleChange('tel')}
            className={styles.input}
            required
          />
        </div>
      </div>
    </div>
  );
}