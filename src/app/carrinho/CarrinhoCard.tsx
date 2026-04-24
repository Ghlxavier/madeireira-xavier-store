'use client';

import { CartItem } from '@/lib/whatsappGenerator';
import styles from './page.module.css';

interface Props {
  item: CartItem;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export default function CarrinhoCard({ item, onUpdateQuantity, onRemove }: Props) {
  const formatCurrency = (value: number): string =>
    value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const handleQtyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const qty = parseInt(e.target.value) || 1;
    onUpdateQuantity(qty);
  };

  return (
    <div className={styles.cartCard}>
      <div className={styles.cartCardContent}>
        <h3 className={styles.productName}>{item.name}</h3>
        <p className={styles.unitPrice}>Unitário: {formatCurrency(item.price)}</p>
        <div className={styles.qtyControl}>
          <label htmlFor={`qty-${item.id}`}>Quantidade:</label>
          <input
            id={`qty-${item.id}`}
            type="number"
            min="1"
            max="999"
            value={item.quantity}
            onChange={handleQtyChange}
            className={styles.qtyInput}
          />
        </div>
        <div className={styles.itemTotal}>
          Subtotal: {formatCurrency(item.price * item.quantity)}
        </div>
      </div>
      <button className={styles.removeBtn} onClick={onRemove} title="Remover produto">
        ✕
      </button>
    </div>
  );
}