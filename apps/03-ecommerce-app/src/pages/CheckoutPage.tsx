import { useState, FormEvent } from 'react'
import { CartItem } from '../App'

type CheckoutProps = {
  cart: CartItem[]
  onPlaceOrder: (orderNumber: string) => void
  onBack: () => void
}

export default function CheckoutPage({ cart, onPlaceOrder, onBack }: CheckoutProps) {
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', zip: '', cardNumber: '', cardExpiry: '', cardCvv: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }))

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Full name is required'
    if (!form.email || !form.email.includes('@')) e.email = 'Valid email is required'
    if (!form.address.trim()) e.address = 'Address is required'
    if (!form.city.trim()) e.city = 'City is required'
    if (!form.zip || !/^\d{5}$/.test(form.zip)) e.zip = 'Valid 5-digit ZIP required'
    if (!form.cardNumber || form.cardNumber.replace(/\s/g, '').length !== 16) e.cardNumber = 'Valid 16-digit card number required'
    if (!form.cardExpiry || !/^\d{2}\/\d{2}$/.test(form.cardExpiry)) e.cardExpiry = 'Format: MM/YY'
    if (!form.cardCvv || !/^\d{3}$/.test(form.cardCvv)) e.cardCvv = '3-digit CVV required'
    return e
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setIsSubmitting(true)
    await new Promise(r => setTimeout(r, 1000))
    onPlaceOrder(`ORD-${Date.now().toString().slice(-6)}`)
  }

  const Field = ({ id, label, field, placeholder, type = 'text' }: { id: string; label: string; field: string; placeholder: string; type?: string }) => (
    <div style={{ marginBottom: '16px' }}>
      <label htmlFor={id} style={{ display: 'block', fontSize: '14px', fontWeight: 600, color: '#374151', marginBottom: '6px' }}>{label}</label>
      <input id={id} type={type} value={(form as any)[field]} onChange={set(field)} placeholder={placeholder}
        style={{ width: '100%', padding: '10px 14px', border: `1px solid ${errors[field] ? '#dc2626' : '#d1d5db'}`, borderRadius: '8px', fontSize: '15px', boxSizing: 'border-box' }}
        data-testid={`${field}-input`} />
      {errors[field] && <p style={{ color: '#dc2626', fontSize: '13px', marginTop: '4px' }} role="alert">{errors[field]}</p>}
    </div>
  )

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '32px 24px' }}>
      <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#4f46e5', cursor: 'pointer', marginBottom: '24px', fontSize: '14px' }}>← Back to Cart</button>
      <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '32px' }}>Checkout</h1>

      <form onSubmit={handleSubmit} noValidate>
        <h2 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px', color: '#374151' }}>Shipping Information</h2>
        <Field id="name" label="Full name" field="name" placeholder="Jane Smith" />
        <Field id="email" label="Email address" field="email" placeholder="jane@example.com" type="email" />
        <Field id="address" label="Street address" field="address" placeholder="123 Main St" />
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
          <Field id="city" label="City" field="city" placeholder="New York" />
          <Field id="zip" label="ZIP Code" field="zip" placeholder="10001" />
        </div>

        <h2 style={{ fontSize: '16px', fontWeight: 600, margin: '24px 0 16px', color: '#374151' }}>Payment</h2>
        <Field id="cardNumber" label="Card number" field="cardNumber" placeholder="1234 5678 9012 3456" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Field id="cardExpiry" label="Expiry (MM/YY)" field="cardExpiry" placeholder="12/26" />
          <Field id="cardCvv" label="CVV" field="cardCvv" placeholder="123" />
        </div>

        <div style={{ marginTop: '24px', padding: '16px', backgroundColor: '#f9fafb', borderRadius: '8px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '16px' }}>
            <span>Order Total</span>
            <span data-testid="checkout-total">${total.toFixed(2)}</span>
          </div>
        </div>

        <button type="submit" disabled={isSubmitting}
          style={{ width: '100%', padding: '14px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 600, cursor: isSubmitting ? 'not-allowed' : 'pointer', opacity: isSubmitting ? 0.7 : 1 }}
          data-testid="place-order-button">
          {isSubmitting ? 'Placing order...' : 'Place Order'}
        </button>
      </form>
    </div>
  )
}
