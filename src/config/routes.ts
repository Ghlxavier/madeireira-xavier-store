import { NavRoute } from '@/types/navigation';

export const ROUTES: NavRoute[] = [
  { name: 'Home', path: '/' },
  { name: 'Catálogo', path: '/catalogo' },
  { name: 'Carrinho', path: '/carrinho' },
  { name: 'Checkout', path: '/checkout' },
  { name: 'Sobre Nós', path: '/sobre' },
  { name: 'Contato', path: '/contato' },
];

export const getProductPath = (id: string): string => `/produto/${id}`;