export interface Product {
  id: string;
  nome: string;
  preco: number;
  categoria: string;
  imagem: string;
  marca?: string;
  espessura?: string;
  qtdVendida?: number;
}