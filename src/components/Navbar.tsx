'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

type CartItem = {
  id: string;
  nome: string;
  preco: number;
  quantidade: number;
  imagem: string;
};

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);

  useEffect(() => {
    const updateCartCount = () => {
      try {
        const cart = localStorage.getItem('madeireira-cart');
        if (cart) {
          const items: CartItem[] = JSON.parse(cart);
          const count = items.reduce((sum, item) => sum + item.quantidade, 0);
          setCartCount(count);
        } else {
          setCartCount(0);
        }
      } catch {
        setCartCount(0);
      }
    };

    updateCartCount();

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'madeireira-cart') {
        updateCartCount();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const allProducts = [
    { id: '1', nome: 'Cedro' },
    { id: '2', nome: 'Ipê' },
    { id: '3', nome: 'Jatobá' },
    { id: '4', nome: 'Mogno' },
    { id: '5', nome: 'Pinus' },
    { id: '6', nome: 'Eucalipto' },
    { id: '7', nome: 'MDF' },
    { id: '8', nome: 'Compensado' },
    { id: '9', nome: 'OSB' },
    { id: '10', nome: 'Freijó' },
    { id: '11', nome: 'Tauari' },
    { id: '12', nome: 'Cumaru' },
    { id: '13', nome: 'Garapeira' }
  ];

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredProducts([]);
      return;
    }
    const filtered = allProducts.filter((p) =>
      p.nome.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredProducts(filtered.slice(0, 5));
  }, [searchQuery]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo} onClick={closeMobile}>
        Madeireira Xavier
      </Link>

      <ul className={styles.menu}>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/catalogo">Catálogo</Link>
        </li>
        <li>
          <Link href="/sobre">Sobre</Link>
        </li>
        <li>
          <Link href="/contato">Contato</Link>
        </li>
      </ul>

      <div className={styles.searchContainer}>
        <div className={styles.searchBox}>
          <svg
            className={styles.searchIcon}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
            <path
              d="m21 21-4.35-4.35"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="text"
            placeholder="Buscar produtos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        {filteredProducts.length > 0 && (
          <ul className={styles.searchDropdown}>
            {filteredProducts.map((prod) => (
              <li key={prod.id}>
                <Link
                  href={`/catalogo/${prod.id}`}
                  onClick={() => {
                    setSearchQuery('');
                    closeMobile();
                  }}
                >
                  {prod.nome}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link href="/carrinho" className={styles.cart} onClick={closeMobile}>
        <svg
          className={styles.cartIcon}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="9" cy="21" r="1" stroke="currentColor" strokeWidth="2" />
          <circle cx="20" cy="21" r="1" stroke="currentColor" strokeWidth="2" />
          <path
            d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
      </Link>

      <button
        className={styles.hamburger}
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Menu"
      >
        {mobileOpen ? (
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M18 6L6 18M6 6l12 12"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M3 12h18M3 6h18M3 18h18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>

      {mobileOpen && (
        <div className={styles.mobileOverlay} onClick={closeMobile}>
          <ul className={styles.mobileMenu} onClick={(e) => e.stopPropagation()}>
            <li>
              <Link href="/" onClick={closeMobile}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/catalogo" onClick={closeMobile}>
                Catálogo
              </Link>
            </li>
            <li>
              <Link href="/sobre" onClick={closeMobile}>
                Sobre
              </Link>
            </li>
            <li>
              <Link href="/contato" onClick={closeMobile}>
                Contato
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;