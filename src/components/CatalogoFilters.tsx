import React, { useState, ChangeEvent } from 'react';

type Category = 'MDF' | 'Fita de Borda' | 'Hardware';
type Brand = 'Duratex' | 'Flora' | 'Berneck' | 'Sudati' | 'Placas do Brasil' | 'Guararapes' | 'Genérica';
type PriceRange = '0-100' | '100-300' | '300-500' | '500+';
type Thickness = '3mm' | '6mm' | '9mm' | '15mm' | '18mm' | '25mm';
type SortBy = 'Mais vendidos' | 'Preço menor' | 'Preço maior' | 'A-Z';

interface FilterState {
  category: Category | null;
  brand: Brand | null;
  priceRange: PriceRange | null;
  thickness: Thickness | null;
  search: string;
  sortBy: SortBy;
}

interface FiltrosProdutosProps {
  onFiltersChange: (filters: FilterState) => void;
}

const categories: Category[] = ['MDF', 'Fita de Borda', 'Hardware'];
const brands: Brand[] = ['Duratex', 'Flora', 'Berneck', 'Sudati', 'Placas do Brasil', 'Guararapes', 'Genérica'];
const priceRanges: PriceRange[] = ['0-100', '100-300', '300-500', '500+'];
const thicknesses: Thickness[] = ['3mm', '6mm', '9mm', '15mm', '18mm', '25mm'];
const sortOptions: SortBy[] = ['Mais vendidos', 'Preço menor', 'Preço maior', 'A-Z'];

const initialFilters: FilterState = {
  category: null,
  brand: null,
  priceRange: null,
  thickness: null,
  search: '',
  sortBy: 'Mais vendidos',
};

const FiltrosProdutos: React.FC<FiltrosProdutosProps> = ({ onFiltersChange }) => {
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const updateFilter = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    setFilters((prev) => {
      const newFilters = { ...prev, [key]: value };
      onFiltersChange(newFilters);
      return newFilters;
    });
  };

  const handleSelectChange = <K extends keyof Omit<FilterState, 'search' | 'sortBy'>>(
    key: K,
    e: ChangeEvent<HTMLSelectElement>
  ) => {
    const value = e.target.value === '' ? null : (e.target.value as FilterState[K]);
    updateFilter(key, value);
  };

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    updateFilter('search' as const, e.target.value);
  };

  const handleSortChange = (e: ChangeEvent<HTMLSelectElement>) => {
    updateFilter('sortBy' as const, e.target.value as SortBy);
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    onFiltersChange(initialFilters);
  };

  return (
    <div className="filtros-produtos">
      <div className="filtro-grupo">
        <label htmlFor="categoria">Categoria:</label>
        <select
          id="categoria"
          value={filters.category || ''}
          onChange={(e) => handleSelectChange('category' as const, e)}
        >
          <option value="">Todas as categorias</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filtro-grupo">
        <label htmlFor="marca">Marca:</label>
        <select
          id="marca"
          value={filters.brand || ''}
          onChange={(e) => handleSelectChange('brand' as const, e)}
        >
          <option value="">Todas as marcas</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      <div className="filtro-grupo">
        <label htmlFor="preco">Faixa de Preço:</label>
        <select
          id="preco"
          value={filters.priceRange || ''}
          onChange={(e) => handleSelectChange('priceRange' as const, e)}
        >
          <option value="">Todas as faixas</option>
          {priceRanges.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>

      <div className="filtro-grupo">
        <label htmlFor="espessura">Espessura:</label>
        <select
          id="espessura"
          value={filters.thickness || ''}
          onChange={(e) => handleSelectChange('thickness' as const, e)}
        >
          <option value="">Todas as espessuras</option>
          {thicknesses.map((thick) => (
            <option key={thick} value={thick}>
              {thick}
            </option>
          ))}
        </select>
      </div>

      <div className="filtro-grupo">
        <label htmlFor="busca">Buscar por nome/código:</label>
        <input
          id="busca"
          type="text"
          value={filters.search}
          onChange={handleSearchChange}
          placeholder="Digite o nome ou código"
        />
      </div>

      <div className="filtro-grupo">
        <label htmlFor="ordenacao">Ordenar por:</label>
        <select id="ordenacao" value={filters.sortBy} onChange={handleSortChange}>
          {sortOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <button className="btn-reset" onClick={resetFilters}>
        Resetar Filtros
      </button>
    </div>
  );
};

export default FiltrosProdutos;