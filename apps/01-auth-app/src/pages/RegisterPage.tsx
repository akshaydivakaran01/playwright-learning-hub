import { useState, FormEvent } from 'react'
import { User } from '../App'

type Props = {
  onRegister: (user: User) => void
  onGoToLogin: () => void
}

export default function RegisterPage({ onRegister, onGoToLogin }: Props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!name.trim()) newErrors.name = 'Full name is required'
    if (!email) newErrors.email = 'Email is required'
    else if (!email.includes('@')) newErrors.email = 'Please enter a valid email'
    if (!password) newErrors.password = 'Password is required'
    else if (password.length < 8) newErrors.password = 'Password must be at least 8 characters'
    if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
    return newErrors
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 800))
    setIsLoading(false)

    const newUser: User = {
      id: Date.now().toString(),
      name: name.trim(),
      email,
    }
    onRegister(newUser)
  }

  const isFormValid = name && email && password && confirmPassword

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>Create account</h1>
          <p style={styles.subtitle}>Join us today</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div style={styles.fieldGroup}>
            <label htmlFor="name" style={styles.label}>Full name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Jane Smith"
              style={{ ...styles.input, borderColor: errors.name ? '#dc2626' : '#d1d5db' }}
              data-testid="name-input"
            />
            {errors.name && <p style={styles.fieldError} role="alert">{errors.name}</p>}
          </div>

          <div style={styles.fieldGroup}>
            <label htmlFor="reg-email" style={styles.label}>Email address</label>
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              style={{ ...styles.input, borderColor: errors.email ? '#dc2626' : '#d1d5db' }}
              data-testid="email-input"
            />
            {errors.email && <p style={styles.fieldError} role="alert">{errors.email}</p>}
          </div>

          <div style={styles.fieldGroup}>
            <label htmlFor="reg-password" style={styles.label}>Password</label>
            <input
              id="reg-password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              style={{ ...styles.input, borderColor: errors.password ? '#dc2626' : '#d1d5db' }}
              data-testid="password-input"
            />
            {errors.password && <p style={styles.fieldError} role="alert">{errors.password}</p>}
          </div>

          <div style={styles.fieldGroup}>
            <label htmlFor="confirm-password" style={styles.label}>Confirm password</label>
            <input
              id="confirm-password"
              type="password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              placeholder="Repeat your password"
              style={{ ...styles.input, borderColor: errors.confirmPassword ? '#dc2626' : '#d1d5db' }}
              data-testid="confirm-password-input"
            />
            {errors.confirmPassword && <p style={styles.fieldError} role="alert">{errors.confirmPassword}</p>}
          </div>

          <button
            type="submit"
            disabled={!isFormValid || isLoading}
            style={{
              ...styles.submitButton,
              opacity: !isFormValid || isLoading ? 0.6 : 1,
              cursor: !isFormValid || isLoading ? 'not-allowed' : 'pointer',
            }}
            data-testid="register-button"
          >
            {isLoading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p style={styles.loginPrompt}>
          Already have an account?{' '}
          <button onClick={onGoToLogin} style={styles.linkButton} data-testid="go-to-login">
            Sign in
          </button>
        </p>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f5f5', padding: '24px' },
  card: { backgroundColor: 'white', borderRadius: '12px', padding: '40px', width: '100%', maxWidth: '420px', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' },
  header: { marginBottom: '32px', textAlign: 'center' },
  title: { fontSize: '28px', fontWeight: 700, color: '#111', margin: '0 0 8px' },
  subtitle: { fontSize: '16px', color: '#666', margin: 0 },
  fieldGroup: { marginBottom: '20px' },
  label: { display: 'block', fontSize: '14px', fontWeight: 600, color: '#374151', marginBottom: '8px' },
  input: { width: '100%', padding: '10px 14px', border: '1px solid', borderRadius: '8px', fontSize: '16px', outline: 'none', boxSizing: 'border-box' },
  fieldError: { color: '#dc2626', fontSize: '13px', marginTop: '4px' },
  submitButton: { width: '100%', padding: '12px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 600 },
  loginPrompt: { textAlign: 'center', marginTop: '24px', fontSize: '14px', color: '#666' },
  linkButton: { background: 'none', border: 'none', color: '#4f46e5', cursor: 'pointer', fontWeight: 600, fontSize: '14px', padding: 0 },
}
