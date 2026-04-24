import { CartItem } from '@/types/cart';

const CART_KEY = 'madeireira-cart';

export function addToCart(product: Omit<CartItem, 'quantidade'>, quantidade: number): void {
  if (typeof window === 'undefined') return;
  let cart: CartItem[] = [];
  try {
    cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    cart = [];
  }
  const existingIndex = cart.findIndex(item => item.id === product.id);
  if (existingIndex > -1) {
    cart[existingIndex].quantidade += quantidade;
  } else {
    cart.push({ ...product, quantidade });
  }
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
}

export function removeFromCart(id: string): void {
  if (typeof window === 'undefined') return;
  let cart: CartItem[] = [];
  try {
    cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    cart = [];
  }
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function clearCart(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(CART_KEY);
}