'use client';

import { useState, useMemo, useEffect } from 'react';
import CatalogCard from './CatalogCard';
import { products } from '@/lib/products';
import { Product } from '@/types/product';
import styles from './page.module.css';

interface FilterState {
  categoria: string | null;
  marca: string | null;
  precoMin: number;
  precoMax: number;
  espessura: string | null;
  busca: string;
  ordenacao: 'mais-vendidos' | 'preco-menor' | 'preco-maior' | 'a-z';
}

export default function CatalogoPage() {
  const [filters, setFilters] = useState<FilterState>({
    categoria: null,
    marca: null,
    precoMin: 0,
    precoMax: 10000,
    espessura: null,
    busca: '',
    ordenacao: 'mais-vendidos',
  });

  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);

  // Extrair categorias únicas
  const categories = useMemo(() => {
    const cats = Array.from(new Set(products.map((p) => p.categoria)));
    return ['Todos', ...cats];
  }, []);

  // Extrair marcas únicas
  const marcas = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.marca).filter(Boolean))).sort();
  }, []);

  // Extrair espessuras únicas
  const espessuras = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.espessura).filter(Boolean))).sort();
  }, []);

  // Aplicar filtros e ordenação
  useEffect(() => {
    let resultado = products.filter((product) => {
      // Filtro por categoria
      if (filters.categoria && product.categoria !== filters.categoria) return false;

      // Filtro por marca
      if (filters.marca && product.marca !== filters.marca) return false;

      // Filtro por faixa de preço
      if (product.preco < filters.precoMin || product.preco > filters.precoMax) return false;

      // Filtro por espessura
      if (filters.espessura && product.espessura !== filters.espessura) return false;

      // Filtro por busca (nome ou id)
      if (filters.busca) {
        const termo = filters.busca.toLowerCase();
        if (
          !product.nome.toLowerCase().includes(termo) &&
          !product.id.toLowerCase().includes(termo)
        ) {
          return false;
        }
      }

      return true;
    });

    // Aplicar ordenação
    switch (filters.ordenacao) {
      case 'a-z':
        resultado.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
        break;
      case 'preco-menor':
        resultado.sort((a, b) => a.preco - b.preco);
        break;
      case 'preco-maior':
        resultado.sort((a, b) => b.preco - a.preco);
        break;
      case 'mais-vendidos':
      default:
        resultado.sort((a, b) => (b.qtdVendida || 0) - (a.qtdVendida || 0));
        break;
    }

    setFilteredProducts(resultado);
  }, [filters]);

  // Handlers para atualizar filtros
  const handleCategoryChange = (categoria: string | null) => {
    setFilters((prev) => ({ ...prev, categoria }));
  };

  const handleMarcaChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, marca: e.target.value || null }));
  };

  const handlePrecoMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({ ...prev, precoMin: Number(e.target.value) || 0 }));
  };

  const handlePrecoMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({ ...prev, precoMax: Number(e.target.value) || 10000 }));
  };

  const handleEspessuraChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({ ...prev, espessura: e.target.value || null }));
  };

  const handleBuscaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({ ...prev, busca: e.target.value }));
  };

  const handleOrdenacaoChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters((prev) => ({
      ...prev,
      ordenacao: e.target.value as FilterState['ordenacao'],
    }));
  };

  const handleResetFilters = () => {
    setFilters({
      categoria: null,
      marca: null,
      precoMin: 0,
      precoMax: 10000,
      espessura: null,
      busca: '',
      ordenacao: 'mais-vendidos',
    });
  };

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Catálogo de Madeiras</h1>

        {/* Filtros por categoria com botões */}
        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat === 'Todos' ? null : cat)}
              className={`${styles.filterBtn} ${
                filters.categoria === cat || (cat === 'Todos' && filters.categoria === null)
                  ? styles.active
                  : ''
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filtros avançados */}
        <div className={styles.advancedFilters}>
          {/* Campo de busca */}
          <div className={styles.filterGroup}>
            <label htmlFor="busca">Buscar por nome/código:</label>
            <input
              id="busca"
              type="text"
              value={filters.busca}
              onChange={handleBuscaChange}
              placeholder="Digite o nome ou código do produto"
              className={styles.filterInput}
            />
          </div>

          {/* Filtro por marca */}
          <div className={styles.filterGroup}>
            <label htmlFor="marca">Marca:</label>
            <select
              id="marca"
              value={filters.marca || ''}
              onChange={handleMarcaChange}
              className={styles.filterSelect}
            >
              <option value="">Todas as marcas</option>
              {marcas.map((marca) => (
                <option key={marca} value={marca}>
                  {marca}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro por espessura */}
          <div className={styles.filterGroup}>
            <label htmlFor="espessura">Espessura:</label>
            <select
              id="espessura"
              value={filters.espessura || ''}
              onChange={handleEspessuraChange}
              className={styles.filterSelect}
            >
              <option value="">Todas as espessuras</option>
              {espessuras.map((esp) => (
                <option key={esp} value={esp}>
                  {esp}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro por preço mínimo */}
          <div className={styles.filterGroup}>
            <label htmlFor="precoMin">Preço mínimo (R$):</label>
            <input
              id="precoMin"
              type="number"
              value={filters.precoMin}
              onChange={handlePrecoMinChange}
              placeholder="0"
              className={styles.filterInput}
            />
          </div>

          {/* Filtro por preço máximo */}
          <div className={styles.filterGroup}>
            <label htmlFor="precoMax">Preço máximo (R$):</label>
            <input
              id="precoMax"
              type="number"
              value={filters.precoMax}
              onChange={handlePrecoMaxChange}
              placeholder="10000"
              className={styles.filterInput}
            />
          </div>

          {/* Ordenação */}
          <div className={styles.filterGroup}>
            <label htmlFor="ordenacao">Ordenar por:</label>
            <select
              id="ordenacao"
              value={filters.ordenacao}
              onChange={handleOrdenacaoChange}
              className={styles.filterSelect}
            >
              <option value="mais-vendidos">Mais vendidos</option>
              <option value="preco-menor">Preço: Menor para Maior</option>
              <option value="preco-maior">Preço: Maior para Menor</option>
              <option value="a-z">A-Z</option>
            </select>
          </div>

          {/* Botão de reset */}
          <button onClick={handleResetFilters} className={styles.resetBtn}>
            Resetar Filtros
          </button>
        </div>

        {/* Quantidade de produtos encontrados */}
        <div className={styles.resultInfo}>
          <p>
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
          </p>
        </div>

        {/* Grid de produtos */}
        {filteredProducts.length > 0 ? (
          <div className={styles.grid}>
            {filteredProducts.map((product) => (
              <CatalogCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className={styles.noProducts}>
            <p>Nenhum produto encontrado com os filtros selecionados.</p>
            <button onClick={handleResetFilters} className={styles.resetBtn}>
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </main>
  );
}