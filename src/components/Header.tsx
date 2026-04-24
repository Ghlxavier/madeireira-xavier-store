// Header.tsx
'use client';

import React, { useState } from 'react';
import styles from './Header.module.css';

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleSearch = () => setSearchOpen(!searchOpen);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="/" className={styles.logo}>
          Madeireira Xavier
        </a>

        <nav className={styles.desktopMenu}>
          <a href="#home" className={styles.navLink}>HOME</a>
          <a href="#catalogo" className={styles.navLink}>CATÁLOGO</a>
          <a href="#sobre" className={styles.navLink}>SOBRE NÓS</a>
          <a href="#contato" className={styles.navLink}>CONTATO</a>
        </nav>

        <div className={styles.desktopSearch}>
          <input
            className={styles.searchInput}
            type="search"
            placeholder="Buscar produtos..."
          />
        </div>

        <div className={styles.desktopIcons}>
          <a href="#conta" className={styles.icon}>
            👤
          </a>
          <a href="#carrinho" className={styles.iconCart}>
            🛒
            <span className={styles.cartBadge}>0</span>
          </a>
        </div>

        <div className={styles.mobileControls}>
          <button
            className={styles.mobileSearchBtn}
            onClick={toggleSearch}
            aria-label="Buscar"
          >
            🔍
          </button>
          {searchOpen && (
            <input
              className={styles.mobileSearchField}
              type="search"
              placeholder="Buscar..."
              autoFocus
              onBlur={toggleSearch}
            />
          )}
          <button
            className={styles.hamburgerBtn}
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-label="Menu"
          >
            <span className={styles.srOnly}>Menu</span>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          <nav>
            <a href="#home" className={styles.mobileNavLink} onClick={toggleMenu}>
              HOME
            </a>
            <a href="#catalogo" className={styles.mobileNavLink} onClick={toggleMenu}>
              CATÁLOGO
            </a>
            <a href="#sobre" className={styles.mobileNavLink} onClick={toggleMenu}>
              SOBRE NÓS
            </a>
            <a href="#contato" className={styles.mobileNavLink} onClick={toggleMenu}>
              CONTATO
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;