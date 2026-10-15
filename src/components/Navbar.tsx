import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'

interface NavbarProps {
  cartCount: number
  onCartOpen: () => void
  onSearchChange: (value: string) => void
  searchQuery: string
}

export function Navbar({ cartCount, onCartOpen, onSearchChange, searchQuery }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" onClick={closeMenu}>SOLE<span>.</span></a>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
        <a href="#shop" onClick={closeMenu}>Shop</a>
        <a href="#collections" onClick={closeMenu}>Collections</a>
        <a href="#story" onClick={closeMenu}>About</a>
      </nav>
      <div className="nav-actions">
        <button className="icon-button search-toggle" type="button" aria-label="Search products" onClick={() => setSearchOpen((open) => !open)}>
          {searchOpen ? <X size={19} /> : <Search size={19} />}
        </button>
        <button className="bag-button" type="button" aria-label={`Open shopping bag with ${cartCount} items`} onClick={onCartOpen}>
          <ShoppingBag size={19} />
          <span>{cartCount}</span>
        </button>
        <button className="icon-button menu-toggle" type="button" aria-label="Toggle menu" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {searchOpen && (
        <div className="search-bar-wrap">
          <Search size={18} />
          <input autoFocus value={searchQuery} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search the collection" aria-label="Search the collection" />
          {searchQuery && <button type="button" aria-label="Clear search" onClick={() => onSearchChange('')}><X size={17} /></button>}
        </div>
      )}
    </header>
  )
}
