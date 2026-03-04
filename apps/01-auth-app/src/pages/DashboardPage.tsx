import { User } from '../App'

type Props = {
  user: User
  onLogout: () => void
}

export default function DashboardPage({ user, onLogout }: Props) {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.logo}>MyApp</h1>
        <div style={styles.userSection}>
          <span style={styles.userName} data-testid="user-name">{user.name}</span>
          <button
            onClick={onLogout}
            style={styles.logoutButton}
            data-testid="logout-button"
          >
            Sign out
          </button>
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.welcomeBanner} data-testid="welcome-banner">
          <h2 style={styles.welcomeTitle}>Welcome back, {user.name.split(' ')[0]}! 👋</h2>
          <p style={styles.welcomeSubtitle}>You're successfully logged in.</p>
        </div>

        <div style={styles.statsGrid}>
          {[
            { label: 'Projects', value: '12', icon: '📁' },
            { label: 'Tasks', value: '48', icon: '✅' },
            { label: 'Team Members', value: '6', icon: '👥' },
          ].map(stat => (
            <div key={stat.label} style={styles.statCard} data-testid={`stat-${stat.label.toLowerCase()}`}>
              <span style={styles.statIcon}>{stat.icon}</span>
              <span style={styles.statValue}>{stat.value}</span>
              <span style={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>

        <div style={styles.infoCard}>
          <h3 style={styles.infoTitle}>Your account details</h3>
          <div style={styles.infoRow}>
            <span style={styles.infoKey}>Name</span>
            <span style={styles.infoVal} data-testid="profile-name">{user.name}</span>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.infoKey}>Email</span>
            <span style={styles.infoVal} data-testid="profile-email">{user.email}</span>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.infoKey}>User ID</span>
            <span style={styles.infoVal} data-testid="profile-id">{user.id}</span>
          </div>
        </div>
      </main>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: { minHeight: '100vh', backgroundColor: '#f9fafb' },
  header: { backgroundColor: 'white', borderBottom: '1px solid #e5e7eb', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  logo: { fontSize: '20px', fontWeight: 700, color: '#4f46e5', margin: 0 },
  userSection: { display: 'flex', alignItems: 'center', gap: '16px' },
  userName: { fontSize: '14px', fontWeight: 600, color: '#374151' },
  logoutButton: { padding: '8px 16px', backgroundColor: 'white', color: '#374151', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', cursor: 'pointer', fontWeight: 500 },
  main: { maxWidth: '800px', margin: '0 auto', padding: '40px 24px' },
  welcomeBanner: { backgroundColor: '#4f46e5', color: 'white', borderRadius: '12px', padding: '32px', marginBottom: '32px' },
  welcomeTitle: { fontSize: '24px', fontWeight: 700, margin: '0 0 8px' },
  welcomeSubtitle: { fontSize: '16px', opacity: 0.85, margin: 0 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' },
  statCard: { backgroundColor: 'white', borderRadius: '12px', padding: '24px', textAlign: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' },
  statIcon: { fontSize: '28px' },
  statValue: { fontSize: '32px', fontWeight: 700, color: '#111' },
  statLabel: { fontSize: '14px', color: '#6b7280' },
  infoCard: { backgroundColor: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' },
  infoTitle: { fontSize: '16px', fontWeight: 600, color: '#111', margin: '0 0 16px' },
  infoRow: { display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #f3f4f6' },
  infoKey: { fontSize: '14px', color: '#6b7280' },
  infoVal: { fontSize: '14px', fontWeight: 500, color: '#111' },
}
