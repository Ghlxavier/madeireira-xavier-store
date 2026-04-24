export interface NavRoute {
  name: string;
  path: string;
}

export type AppPathname = '/' | '/catalogo' | '/carrinho' | '/checkout' | '/sobre' | '/contato' | `/produto/${string}`;