import { useState } from 'react'
import ProductsPage from './pages/ProductsPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import OrderConfirmationPage from './pages/OrderConfirmationPage'
import { Product } from './data/products'

export type CartItem = { product: Product; quantity: number }
type Route = 'products' | 'cart' | 'checkout' | 'confirmation'

export default function App() {
  const [route, setRoute] = useState<Route>('products')
  const [cart, setCart] = useState<CartItem[]>([])
  const [orderNumber, setOrderNumber] = useState('')

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id)
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
  }

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      setCart(prev => prev.filter(item => item.product.id !== productId))
    } else {
      setCart(prev =>
        prev.map(item =>
          item.product.id === productId ? { ...item, quantity } : item
        )
      )
    }
  }

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.product.id !== productId))
  }

  const placeOrder = (orderNum: string) => {
    setOrderNumber(orderNum)
    setCart([])
    setRoute('confirmation')
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div>
      {/* Persistent nav header */}
      <nav style={navStyle}>
        <span style={{ fontWeight: 700, fontSize: '18px', color: '#4f46e5' }}>ShopHub</span>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <button onClick={() => setRoute('products')} style={navLink}>Products</button>
          <button onClick={() => setRoute('cart')} style={navLink} data-testid="cart-nav">
            Cart
            {cartCount > 0 && (
              <span style={cartBadge} data-testid="cart-badge">{cartCount}</span>
            )}
          </button>
        </div>
      </nav>

      {route === 'products' && (
        <ProductsPage cart={cart} onAddToCart={addToCart} onGoToCart={() => setRoute('cart')} />
      )}
      {route === 'cart' && (
        <CartPage
          cart={cart}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
          onCheckout={() => setRoute('checkout')}
          onContinueShopping={() => setRoute('products')}
        />
      )}
      {route === 'checkout' && (
        <CheckoutPage cart={cart} onPlaceOrder={placeOrder} onBack={() => setRoute('cart')} />
      )}
      {route === 'confirmation' && (
        <OrderConfirmationPage orderNumber={orderNumber} onContinue={() => setRoute('products')} />
      )}
    </div>
  )
}

const navStyle: React.CSSProperties = {
  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  padding: '16px 32px', backgroundColor: 'white', borderBottom: '1px solid #e5e7eb',
  position: 'sticky', top: 0, zIndex: 10,
}
const navLink: React.CSSProperties = {
  background: 'none', border: 'none', fontSize: '15px', cursor: 'pointer',
  color: '#374151', fontWeight: 500, position: 'relative',
}
const cartBadge: React.CSSProperties = {
  position: 'absolute', top: '-8px', right: '-12px',
  backgroundColor: '#4f46e5', color: 'white', borderRadius: '50%',
  width: '18px', height: '18px', fontSize: '11px', fontWeight: 700,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
}
