import { Plus } from 'lucide-react'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  onAdd: (product: Product) => void
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.alt} loading="lazy" />
        <button className="add-button" type="button" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to bag`}><Plus size={20} /></button>
      </div>
      <div className="product-info">
        <div><h3>{product.name}</h3><p>{product.category}</p></div>
        <strong>₹{product.price.toLocaleString('en-IN')}</strong>
      </div>
      <p className="product-color">{product.color}</p>
    </article>
  )
}
