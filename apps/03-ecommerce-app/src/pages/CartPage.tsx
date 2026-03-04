import { CartItem } from '../App'

type CartProps = {
  cart: CartItem[]
  onUpdateQuantity: (id: number, qty: number) => void
  onRemove: (id: number) => void
  onCheckout: () => void
  onContinueShopping: () => void
}

export default function CartPage({ cart, onUpdateQuantity, onRemove, onCheckout, onContinueShopping }: CartProps) {
  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 24px' }} data-testid="empty-cart">
        <p style={{ fontSize: '48px', marginBottom: '16px' }}>🛒</p>
        <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }}>Your cart is empty</h2>
        <p style={{ color: '#6b7280', marginBottom: '24px' }}>Add some products to get started.</p>
        <button onClick={onContinueShopping} style={btnStyle} data-testid="continue-shopping">
          Continue Shopping
        </button>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '32px 24px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Your Cart</h1>
      <p style={{ color: '#6b7280', marginBottom: '32px' }} data-testid="cart-item-count">{itemCount} item{itemCount !== 1 ? 's' : ''}</p>

      <div data-testid="cart-items">
        {cart.map(item => (
          <div key={item.product.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: '1px solid #e5e7eb' }} data-testid={`cart-item-${item.product.id}`}>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, marginBottom: '4px' }} data-testid={`cart-name-${item.product.id}`}>{item.product.name}</p>
              <p style={{ fontSize: '13px', color: '#6b7280' }}>${item.product.price} each</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #d1d5db', borderRadius: '8px', padding: '4px 8px' }}>
                <button onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)} style={qtyBtn} aria-label={`Decrease quantity of ${item.product.name}`} data-testid={`qty-decrease-${item.product.id}`}>−</button>
                <span style={{ minWidth: '20px', textAlign: 'center', fontWeight: 600 }} data-testid={`qty-${item.product.id}`}>{item.quantity}</span>
                <button onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)} style={qtyBtn} aria-label={`Increase quantity of ${item.product.name}`} data-testid={`qty-increase-${item.product.id}`}>+</button>
              </div>
              <span style={{ fontWeight: 700, minWidth: '70px', textAlign: 'right' }} data-testid={`item-total-${item.product.id}`}>
                ${(item.product.price * item.quantity).toFixed(2)}
              </span>
              <button onClick={() => onRemove(item.product.id)} style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', fontSize: '14px' }} aria-label={`Remove ${item.product.name}`} data-testid={`remove-${item.product.id}`}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '32px', textAlign: 'right' }}>
        <p style={{ fontSize: '20px', fontWeight: 700, marginBottom: '20px' }}>
          Total: <span data-testid="cart-total">${total.toFixed(2)}</span>
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button onClick={onContinueShopping} style={{ ...btnStyle, backgroundColor: 'white', color: '#374151', border: '1px solid #d1d5db' }} data-testid="continue-shopping">
            Continue Shopping
          </button>
          <button onClick={onCheckout} style={btnStyle} data-testid="checkout-button">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  )
}

const btnStyle: React.CSSProperties = { padding: '12px 24px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 600, cursor: 'pointer' }
const qtyBtn: React.CSSProperties = { background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', padding: '0 4px', color: '#374151' }
