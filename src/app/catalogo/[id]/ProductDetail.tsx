'use client';

import { useState, useEffect } from 'react';
import ProductGallery from './ProductGallery';
import { addToCart } from '@/lib/cartStorage';
import styles from './page.module.css';

type Product = {
  id: string;
  nome: string;
  preco: number;
  categoria: string;
  descricao: string;
  imagens: string[];
  specs: {
    densidade: string;
    resistencia: string;
    usoRecomendado: string;
  };
};

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const handleAddToCart = () => {
    addToCart(
      {
        id: product.id,
        nome: product.nome,
        preco: product.preco,
        imagem: product.imagens[0],
      },
      quantity
    );
    setShowToast(true);
    setQuantity(1);
  };

  return (
    <div className={styles.productGrid}>
      <div className={styles.leftColumn}>
        <ProductGallery images={product.imagens} />
        <div className={styles.specs}>
          <h3>Especificações Técnicas</h3>
          <dl>
            <dt>Densidade:</dt>
            <dd>{product.specs.densidade}</dd>
            <dt>Resistência:</dt>
            <dd>{product.specs.resistencia}</dd>
            <dt>Uso Recomendado:</dt>
            <dd>{product.specs.usoRecomendado}</dd>
          </dl>
        </div>
      </div>
      <div className={styles.rightColumn}>
        <h1 className={styles.nome}>{product.nome}</h1>
        <p className={styles.categoria}>Categoria: {product.categoria}</p>
        <div className={styles.price}>R$ {product.preco.toFixed(2).replace('.', ',')}</div>
        <div className={styles.descricao}>
          <p>{product.descricao}</p>
        </div>
        <div className={styles.buySection}>
          <label>
            Quantidade:
            <input
              type="number"
              min={1}
              max={100}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className={styles.quantityInput}
            />
          </label>
          <button onClick={handleAddToCart} className={styles.addToCart}>
            Adicionar ao Carrinho
          </button>
        </div>
      </div>
      {showToast && (
        <div className={styles.toast}>
          ✓ Produto adicionado ao carrinho!
        </div>
      )}
    </div>
  );
}