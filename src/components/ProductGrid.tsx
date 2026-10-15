import type { Category, Product } from '../types'
import { ProductCard } from './ProductCard'

interface ProductGridProps {
  products: Product[]
  activeCategory: 'All' | Category
  onCategoryChange: (category: 'All' | Category) => void
  onAdd: (product: Product) => void
}

const categories: Array<'All' | Category> = ['All', 'Running', 'Lifestyle', 'Basketball']

export function ProductGrid({ products, activeCategory, onCategoryChange, onAdd }: ProductGridProps) {
  return (
    <section className="collection-section" id="shop">
      <div className="section-heading" id="collections"><div><p className="eyebrow">THE COLLECTION</p><h2>Designed to<br /><em>move you.</em></h2></div><p className="section-note">Objects for everyday<br />motion and momentum.</p></div>
      <div className="category-tabs" role="tablist" aria-label="Filter products by category">
        {categories.map((category) => <button className={activeCategory === category ? 'is-active' : ''} type="button" role="tab" aria-selected={activeCategory === category} key={category} onClick={() => onCategoryChange(category)}>{category}</button>)}
      </div>
      {products.length > 0 ? <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div> : <div className="no-results"><p>No shoes found.</p><button type="button" onClick={() => onCategoryChange('All')}>View all styles</button></div>}
    </section>
  )
}
