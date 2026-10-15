export type Category = 'Running' | 'Lifestyle' | 'Basketball'

export interface Product {
  id: number
  name: string
  category: Category
  price: number
  color: string
  image: string
  alt: string
}

export interface CartItem extends Product {
  quantity: number
}
