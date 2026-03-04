type Props = { orderNumber: string; onContinue: () => void }

export default function OrderConfirmationPage({ orderNumber, onContinue }: Props) {
  return (
    <div style={{ textAlign: 'center', padding: '80px 24px', maxWidth: '500px', margin: '0 auto' }} data-testid="order-confirmation">
      <div style={{ fontSize: '64px', marginBottom: '24px' }}>✅</div>
      <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '12px' }}>Order Placed!</h1>
      <p style={{ color: '#6b7280', marginBottom: '8px' }}>Thank you for your purchase.</p>
      <p style={{ fontSize: '18px', fontWeight: 600, color: '#4f46e5', marginBottom: '32px' }} data-testid="order-number">
        Order #{orderNumber}
      </p>
      <button onClick={onContinue}
        style={{ padding: '12px 32px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 600, cursor: 'pointer' }}
        data-testid="continue-shopping-btn">
        Continue Shopping
      </button>
    </div>
  )
}
