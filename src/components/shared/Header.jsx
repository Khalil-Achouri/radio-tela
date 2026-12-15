import { useState } from 'react';
import BrandLogo from './BrandLogo.jsx';

const navItems = [
  { label: 'Accueil', href: '/#accueil', active: true },
  { label: 'Actualités', href: '/#actualites' },
  { label: 'Articles', href: '/articles' },
  { label: 'Météo', href: '/meteo' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchMessage, setSearchMessage] = useState('');

  function handleSearch(event) {
    event.preventDefault();
    if (!searchTerm.trim()) return;
    
    setSearchMessage('La recherche sera connectée prochainement.');
  }

  return (
    <header className="site-header">
      <div className="header-inner page-container">
        <BrandLogo />

        <button
          className={`mobile-menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>

        <nav className={`main-nav${menuOpen ? ' main-nav--open' : ''}`} aria-label="Navigation principale">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={item.active ? 'nav-link nav-link--active' : 'nav-link'}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <form className="header-search" role="search" onSubmit={handleSearch}>
          <button type="submit" aria-label="Rechercher">
            <SearchIcon />
          </button>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => { setSearchTerm(event.target.value); setSearchMessage(''); }}
            placeholder="Rechercher un article, une actualité..."
            aria-label="Rechercher un article ou une actualité"
          />
          {searchMessage && <span className="search-feedback" role="status">{searchMessage}</span>}
        </form>
      </div>
    </header>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.2" />
      <path d="m15.4 15.4 4.2 4.2" />
    </svg>
  );
}
