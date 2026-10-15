import { Minus, Plus, X } from 'lucide-react'
import type { CartItem } from '../types'

interface CartDrawerProps {
  items: CartItem[]
  isOpen: boolean
  onClose: () => void
  onUpdate: (id: number, amount: number) => void
  onRemove: (id: number) => void
}

export function CartDrawer({ items, isOpen, onClose, onUpdate, onRemove }: CartDrawerProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return <>
    {isOpen && <button className="drawer-backdrop" type="button" aria-label="Close shopping bag" onClick={onClose} />}
    <aside className={`cart-drawer ${isOpen ? 'is-open' : ''}`} aria-label="Shopping bag" aria-hidden={!isOpen}>
      <div className="drawer-header"><div><p className="eyebrow">YOUR SELECTION</p><h2>Shopping bag <span>({items.reduce((sum, item) => sum + item.quantity, 0)})</span></h2></div><button className="icon-button" type="button" onClick={onClose} aria-label="Close shopping bag"><X size={21} /></button></div>
      {items.length === 0 ? <div className="empty-cart"><div className="empty-mark">+</div><h3>Your bag is empty</h3><p>Beautiful things are waiting to be discovered.</p><button type="button" className="button button-dark" onClick={onClose}>Explore collection</button></div> : <>
        <div className="cart-items">{items.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt={item.alt} /><div className="cart-item-info"><div className="cart-item-top"><div><h3>{item.name}</h3><p>{item.color}</p></div><button className="remove-button" type="button" onClick={() => onRemove(item.id)}>Remove</button></div><div className="cart-item-bottom"><div className="quantity"><button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => onUpdate(item.id, -1)}><Minus size={13} /></button><span>{item.quantity}</span><button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => onUpdate(item.id, 1)}><Plus size={13} /></button></div><strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong></div></div></div>)}</div>
        <div className="cart-summary"><div><span>Subtotal</span><strong>₹{subtotal.toLocaleString('en-IN')}</strong></div><p>Shipping calculated at checkout.</p><button type="button" className="button button-orange">Checkout <span>↗</span></button></div>
      </>}
    </aside>
  </>
}
