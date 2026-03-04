import { useState, FormEvent } from 'react'
import { USERS, VALID_PASSWORD, User } from '../App'

type Props = {
  onLogin: (user: User) => void
  onGoToRegister: () => void
}

export default function LoginPage({ onLogin, onGoToRegister }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!email) {
      setError('Email is required')
      return
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address')
      return
    }
    if (!password) {
      setError('Password is required')
      return
    }

    setIsLoading(true)

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800))

    const user = USERS.find(u => u.email === email)

    if (!user) {
      setError('No account found with this email address')
      setIsLoading(false)
      return
    }

    if (password !== VALID_PASSWORD) {
      setError('Incorrect password. Please try again.')
      setIsLoading(false)
      return
    }

    setIsLoading(false)
    onLogin(user)
  }

  const isFormValid = email.length > 0 && password.length > 0

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Welcome back</h1>
          <p style={styles.subtitle}>Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {error && (
            <div role="alert" style={styles.errorAlert}>
              {error}
            </div>
          )}

          <div style={styles.fieldGroup}>
            <label htmlFor="email" style={styles.label}>
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={styles.input}
              autoComplete="email"
              data-testid="email-input"
            />
          </div>

          <div style={styles.fieldGroup}>
            <label htmlFor="password" style={styles.label}>
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              style={styles.input}
              autoComplete="current-password"
              data-testid="password-input"
            />
          </div>

          <div style={styles.rememberRow}>
            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={e => setRememberMe(e.target.checked)}
                style={{ marginRight: 8 }}
              />
              Remember me
            </label>
          </div>

          <button
            type="submit"
            disabled={!isFormValid || isLoading}
            style={{
              ...styles.submitButton,
              opacity: !isFormValid || isLoading ? 0.6 : 1,
              cursor: !isFormValid || isLoading ? 'not-allowed' : 'pointer',
            }}
            data-testid="login-button"
          >
            {isLoading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p style={styles.registerPrompt}>
          Don't have an account?{' '}
          <button
            onClick={onGoToRegister}
            style={styles.linkButton}
            data-testid="go-to-register"
          >
            Create one
          </button>
        </p>

        <div style={styles.testCredentials}>
          <p style={styles.testLabel}>Test credentials:</p>
          <p style={styles.testValue}>Email: alice@test.com</p>
          <p style={styles.testValue}>Password: password123</p>
        </div>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: '24px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '40px',
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 4px 24px rgba(0,0,0,0.1)',
  },
  header: { marginBottom: '32px', textAlign: 'center' },
  title: { fontSize: '28px', fontWeight: 700, color: '#111', margin: '0 0 8px' },
  subtitle: { fontSize: '16px', color: '#666', margin: 0 },
  errorAlert: {
    backgroundColor: '#fef2f2',
    border: '1px solid #fecaca',
    color: '#dc2626',
    borderRadius: '8px',
    padding: '12px 16px',
    marginBottom: '20px',
    fontSize: '14px',
  },
  fieldGroup: { marginBottom: '20px' },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: 600,
    color: '#374151',
    marginBottom: '8px',
  },
  input: {
    width: '100%',
    padding: '10px 14px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '16px',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.2s',
  },
  rememberRow: { marginBottom: '24px' },
  checkboxLabel: { display: 'flex', alignItems: 'center', fontSize: '14px', color: '#374151', cursor: 'pointer' },
  submitButton: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#4f46e5',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 600,
    transition: 'opacity 0.2s',
  },
  registerPrompt: { textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#666' },
  linkButton: {
    background: 'none',
    border: 'none',
    color: '#4f46e5',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '14px',
    padding: 0,
  },
  testCredentials: {
    marginTop: '24px',
    padding: '16px',
    backgroundColor: '#f0fdf4',
    borderRadius: '8px',
    border: '1px solid #bbf7d0',
  },
  testLabel: { fontSize: '12px', fontWeight: 700, color: '#166534', margin: '0 0 4px' },
  testValue: { fontSize: '12px', color: '#166534', margin: '2px 0' },
}
