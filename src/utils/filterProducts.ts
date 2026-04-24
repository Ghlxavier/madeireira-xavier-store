interface Product {
  id: string;
  nome: string;
  categoria: string;
  marca: string;
  preco: number;
  espessura: number;
  qtdVendida: number;
}

interface FilterState {
  categoria?: string;
  marca?: string;
  precoMin?: number;
  precoMax?: number;
  espessura?: number;
  busca?: string;
  ordenacao?: 'maisVendidos' | 'precoMenor' | 'precoMaior' | 'aZ';
}

function filtrarProdutos(produtos: Product[], filtros: FilterState): Product[] {
  let resultado: Product[] = produtos.filter(p => {
    if (filtros.categoria && p.categoria !== filtros.categoria) return false;
    if (filtros.marca && p.marca !== filtros.marca) return false;
    if (filtros.precoMin !== undefined && p.preco < filtros.precoMin) return false;
    if (filtros.precoMax !== undefined && p.preco > filtros.precoMax) return false;
    if (filtros.espessura !== undefined && p.espessura !== filtros.espessura) return false;
    if (filtros.busca) {
      const termo = filtros.busca.toLowerCase();
      if (!p.nome.toLowerCase().includes(termo) && !p.id.toLowerCase().includes(termo)) {
        return false;
      }
    }
    return true;
  });

  if (filtros.ordenacao) {
    resultado.sort((a, b) => {
      switch (filtros.ordenacao) {
        case 'maisVendidos':
          return b.qtdVendida - a.qtdVendida;
        case 'precoMenor':
          return a.preco - b.preco;
        case 'precoMaior':
          return b.preco - a.preco;
        case 'aZ':
          return a.nome.toLowerCase().localeCompare(b.nome.toLowerCase());
        default:
          return 0;
      }
    });
  }

  return resultado;
}