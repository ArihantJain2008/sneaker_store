import { useEffect, useMemo, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ProductGrid } from './components/ProductGrid'
import { CartDrawer } from './components/CartDrawer'
import { BrandStory } from './components/BrandStory'
import { Newsletter } from './components/Newsletter'
import { Footer } from './components/Footer'
import { products } from './data/products'
import type { CartItem, Category, Product } from './types'
import './index.css'

function App() {
  const [activeCategory, setActiveCategory] = useState<'All' | Category>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState('')

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  }), [activeCategory, searchQuery])

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setCartOpen(false) }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const addToCart = (product: Product) => {
    setCartItems((items) => {
      const existing = items.find((item) => item.id === product.id)
      if (existing) return items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      return [...items, { ...product, quantity: 1 }]
    })
    setToast(`${product.name} added to your bag`)
  }

  const updateQuantity = (id: number, amount: number) => {
    setCartItems((items) => items.flatMap((item) => item.id === id ? (item.quantity + amount > 0 ? [{ ...item, quantity: item.quantity + amount }] : []) : [item]))
  }

  const removeFromCart = (id: number) => setCartItems((items) => items.filter((item) => item.id !== id))
  const scrollToProducts = () => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })

  return <div className="app-shell">
    <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} searchQuery={searchQuery} onSearchChange={setSearchQuery} />
    <main>
      <Hero onShopClick={scrollToProducts} />
      <ProductGrid products={visibleProducts} activeCategory={activeCategory} onCategoryChange={setActiveCategory} onAdd={addToCart} />
      <BrandStory />
      <Newsletter />
    </main>
    <Footer />
    <CartDrawer items={cartItems} isOpen={cartOpen} onClose={() => setCartOpen(false)} onUpdate={updateQuantity} onRemove={removeFromCart} />
    {toast && <div className="toast" role="status">{toast}<button type="button" aria-label="Dismiss notification" onClick={() => setToast('')}>×</button></div>}
  </div>
}

export default App
