import { useState } from 'react'
import { PRODUCTS, Product } from '../data/products'
import { CartItem } from '../App'

type Props = {
  cart: CartItem[]
  onAddToCart: (p: Product) => void
  onGoToCart: () => void
}

export default function ProductsPage({ cart, onAddToCart, onGoToCart }: Props) {
  const [category, setCategory] = useState('All')
  const [maxPrice, setMaxPrice] = useState(200)
  const [search, setSearch] = useState('')

  const categories = ['All', 'Electronics', 'Clothing', 'Books', 'Home']

  const filtered = PRODUCTS.filter(p => {
    const matchCat = category === 'All' || p.category === category
    const matchPrice = p.price <= maxPrice
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchPrice && matchSearch
  })

  const cartQty = (id: number) => cart.find(i => i.product.id === id)?.quantity ?? 0

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 24px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px' }}>Products</h1>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '32px', flexWrap: 'wrap' }} data-testid="product-filters">
        <input
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', minWidth: '200px' }}
          aria-label="Search products"
          data-testid="product-search"
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={{ padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', backgroundColor: 'white' }}
          aria-label="Filter by category"
          data-testid="category-filter"
        >
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <label htmlFor="max-price" style={{ fontSize: '14px', color: '#374151' }}>Max price: ${maxPrice}</label>
          <input
            id="max-price"
            type="range"
            min={10}
            max={200}
            value={maxPrice}
            onChange={e => setMaxPrice(Number(e.target.value))}
            data-testid="price-filter"
          />
        </div>
      </div>

      {/* Count */}
      <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '20px' }} data-testid="product-count">
        {filtered.length} products
      </p>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '80px 0' }} data-testid="no-products">
          <p style={{ fontSize: '18px', color: '#6b7280' }}>No products match your filters.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '24px' }} data-testid="products-grid">
          {filtered.map(product => (
            <div key={product.id} style={{ backgroundColor: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', border: '1px solid #f3f4f6' }} data-testid={`product-card-${product.id}`}>
              <span style={{ fontSize: '12px', color: '#6b7280', backgroundColor: '#f3f4f6', padding: '3px 8px', borderRadius: '4px' }}>
                {product.category}
              </span>
              <h2 style={{ fontSize: '16px', fontWeight: 600, margin: '12px 0 8px' }} data-testid={`product-name-${product.id}`}>
                {product.name}
              </h2>
              <p style={{ fontSize: '13px', color: '#6b7280', marginBottom: '16px' }}>{product.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '20px', fontWeight: 700, color: '#111' }} data-testid={`product-price-${product.id}`}>
                  ${product.price}
                </span>
                <span style={{ fontSize: '13px', color: '#f59e0b' }}>★ {product.rating}</span>
              </div>
              {!product.inStock ? (
                <p style={{ color: '#dc2626', fontSize: '13px', marginTop: '12px' }} data-testid={`out-of-stock-${product.id}`}>
                  Out of stock
                </p>
              ) : (
                <button
                  onClick={() => onAddToCart(product)}
                  style={{ width: '100%', marginTop: '16px', padding: '10px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}
                  data-testid={`add-to-cart-${product.id}`}
                  aria-label={`Add ${product.name} to cart`}
                >
                  {cartQty(product.id) > 0 ? `In cart (${cartQty(product.id)})` : 'Add to Cart'}
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
