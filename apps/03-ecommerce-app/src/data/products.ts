export type Product = {
  id: number
  name: string
  category: 'Electronics' | 'Clothing' | 'Books' | 'Home'
  price: number
  rating: number
  inStock: boolean
  description: string
}

export const PRODUCTS: Product[] = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 79.99, rating: 4.5, inStock: true, description: 'Premium sound quality with noise cancellation.' },
  { id: 2, name: 'Mechanical Keyboard', category: 'Electronics', price: 129.99, rating: 4.7, inStock: true, description: 'Tactile switches for a satisfying typing experience.' },
  { id: 3, name: 'Running Shoes', category: 'Clothing', price: 89.99, rating: 4.3, inStock: true, description: 'Lightweight and comfortable for long runs.' },
  { id: 4, name: 'Winter Jacket', category: 'Clothing', price: 149.99, rating: 4.6, inStock: false, description: 'Warm and stylish for cold weather.' },
  { id: 5, name: 'Clean Code Book', category: 'Books', price: 34.99, rating: 4.8, inStock: true, description: 'Essential reading for software developers.' },
  { id: 6, name: 'TypeScript Deep Dive', category: 'Books', price: 29.99, rating: 4.6, inStock: true, description: 'Master TypeScript from basics to advanced.' },
  { id: 7, name: 'Desk Lamp', category: 'Home', price: 49.99, rating: 4.2, inStock: true, description: 'Adjustable LED lamp for your workspace.' },
  { id: 8, name: 'Coffee Maker', category: 'Home', price: 89.99, rating: 4.4, inStock: true, description: 'Brew the perfect cup every morning.' },
]
