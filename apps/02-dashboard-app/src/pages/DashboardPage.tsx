import { useState, useEffect } from 'react'
import { ALL_USERS, User } from '../App'

type SortField = 'name' | 'role' | 'status' | 'joinedDate'
type SortDir = 'asc' | 'desc'

export default function DashboardPage() {
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState<string>('All')
  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [sortField, setSortField] = useState<SortField>('name')
  const [sortDir, setSortDir] = useState<SortDir>('asc')
  const [apiError, setApiError] = useState(false)

  // Simulate API fetch with delay
  useEffect(() => {
    setIsLoading(true)
    setApiError(false)

    const timer = setTimeout(() => {
      // Check if we should simulate an error (for testing)
      if (window.location.search.includes('error=true')) {
        setApiError(true)
        setIsLoading(false)
        return
      }
      setUsers(ALL_USERS)
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  // Filter and sort
  const filteredUsers = users
    .filter(u => {
      const matchesSearch =
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesRole = roleFilter === 'All' || u.role === roleFilter
      const matchesStatus = statusFilter === 'All' || u.status === statusFilter
      return matchesSearch && matchesRole && matchesStatus
    })
    .sort((a, b) => {
      const aVal = a[sortField]
      const bVal = b[sortField]
      const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0
      return sortDir === 'asc' ? cmp : -cmp
    })

  const handleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDir('asc')
    }
  }

  const clearFilters = () => {
    setSearchQuery('')
    setRoleFilter('All')
    setStatusFilter('All')
  }

  const hasActiveFilters = searchQuery || roleFilter !== 'All' || statusFilter !== 'All'

  if (isLoading) {
    return (
      <div style={styles.loadingContainer} data-testid="loading-state">
        <div style={styles.spinner} data-testid="spinner" aria-label="Loading users" />
        <p style={styles.loadingText}>Loading users...</p>
      </div>
    )
  }

  if (apiError) {
    return (
      <div style={styles.errorContainer} data-testid="error-state" role="alert">
        <p style={styles.errorIcon}>⚠️</p>
        <h2 style={styles.errorTitle}>Failed to load users</h2>
        <p style={styles.errorText}>There was a problem fetching the user list.</p>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>User Management</h1>
          <p style={styles.subtitle} data-testid="user-count">
            {filteredUsers.length} of {users.length} users
          </p>
        </div>
        <button style={styles.addButton} data-testid="add-user-button">
          + Add User
        </button>
      </header>

      {/* Filters */}
      <div style={styles.filtersBar} data-testid="filters-bar">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          style={styles.searchInput}
          aria-label="Search users"
          data-testid="search-input"
        />

        <select
          value={roleFilter}
          onChange={e => setRoleFilter(e.target.value)}
          style={styles.select}
          aria-label="Filter by role"
          data-testid="role-filter"
        >
          <option value="All">All Roles</option>
          <option value="Admin">Admin</option>
          <option value="Editor">Editor</option>
          <option value="Viewer">Viewer</option>
        </select>

        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          style={styles.select}
          aria-label="Filter by status"
          data-testid="status-filter"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            style={styles.clearButton}
            data-testid="clear-filters"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Table */}
      {filteredUsers.length === 0 ? (
        <div style={styles.emptyState} data-testid="empty-state">
          <p style={styles.emptyIcon}>🔍</p>
          <h3 style={styles.emptyTitle}>No users found</h3>
          <p style={styles.emptyText}>Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table} aria-label="Users table">
            <thead>
              <tr style={styles.tableHeaderRow}>
                {([
                  ['name', 'Name'],
                  ['role', 'Role'],
                  ['status', 'Status'],
                  ['joinedDate', 'Joined'],
                ] as [SortField, string][]).map(([field, label]) => (
                  <th
                    key={field}
                    style={styles.th}
                    onClick={() => handleSort(field)}
                    aria-sort={sortField === field ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                    data-testid={`sort-${field}`}
                  >
                    {label}
                    {sortField === field && (
                      <span aria-hidden="true"> {sortDir === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </th>
                ))}
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody data-testid="users-table-body">
              {filteredUsers.map(user => (
                <tr key={user.id} style={styles.tableRow} data-testid={`user-row-${user.id}`}>
                  <td style={styles.td}>
                    <div style={styles.nameCell}>
                      <span style={styles.avatar}>
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </span>
                      <div>
                        <div style={styles.userName} data-testid={`user-name-${user.id}`}>{user.name}</div>
                        <div style={styles.userEmail}>{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={styles.td}>
                    <span style={{ ...styles.roleBadge, ...getRoleStyle(user.role) }}>
                      {user.role}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <span style={{ ...styles.statusBadge, backgroundColor: user.status === 'Active' ? '#dcfce7' : '#f3f4f6', color: user.status === 'Active' ? '#166534' : '#6b7280' }}>
                      {user.status}
                    </span>
                  </td>
                  <td style={styles.td}>{user.joinedDate}</td>
                  <td style={styles.td}>
                    <button style={styles.editBtn} aria-label={`Edit ${user.name}`} data-testid={`edit-${user.id}`}>
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

function getRoleStyle(role: string): React.CSSProperties {
  const map: Record<string, React.CSSProperties> = {
    Admin: { backgroundColor: '#ede9fe', color: '#5b21b6' },
    Editor: { backgroundColor: '#dbeafe', color: '#1d4ed8' },
    Viewer: { backgroundColor: '#f3f4f6', color: '#374151' },
  }
  return map[role] || {}
}

const styles: Record<string, React.CSSProperties> = {
  container: { maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' },
  title: { fontSize: '28px', fontWeight: 700, color: '#111', margin: '0 0 4px' },
  subtitle: { fontSize: '14px', color: '#6b7280', margin: 0 },
  addButton: { padding: '10px 20px', backgroundColor: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: 600, cursor: 'pointer' },
  filtersBar: { display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' },
  searchInput: { padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', flex: '1', minWidth: '200px' },
  select: { padding: '10px 14px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '14px', backgroundColor: 'white', cursor: 'pointer' },
  clearButton: { padding: '10px 16px', backgroundColor: 'white', color: '#dc2626', border: '1px solid #fecaca', borderRadius: '8px', fontSize: '14px', cursor: 'pointer' },
  tableWrapper: { borderRadius: '12px', border: '1px solid #e5e7eb', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableHeaderRow: { backgroundColor: '#f9fafb' },
  th: { padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer', userSelect: 'none' },
  tableRow: { borderTop: '1px solid #e5e7eb' },
  td: { padding: '16px', fontSize: '14px', color: '#111' },
  nameCell: { display: 'flex', alignItems: 'center', gap: '12px' },
  avatar: { width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#4f46e5', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 600, flexShrink: 0 },
  userName: { fontWeight: 600 },
  userEmail: { fontSize: '12px', color: '#6b7280', marginTop: '2px' },
  roleBadge: { padding: '3px 10px', borderRadius: '99px', fontSize: '12px', fontWeight: 600 },
  statusBadge: { padding: '3px 10px', borderRadius: '99px', fontSize: '12px', fontWeight: 500 },
  editBtn: { padding: '6px 12px', backgroundColor: 'white', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '13px', cursor: 'pointer' },
  loadingContainer: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', gap: '16px' },
  spinner: { width: '40px', height: '40px', border: '4px solid #e5e7eb', borderTopColor: '#4f46e5', borderRadius: '50%', animation: 'spin 0.8s linear infinite' },
  loadingText: { color: '#6b7280', fontSize: '16px' },
  errorContainer: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px', textAlign: 'center' },
  errorIcon: { fontSize: '48px', margin: '0 0 16px' },
  errorTitle: { fontSize: '20px', fontWeight: 700, color: '#111', margin: '0 0 8px' },
  errorText: { color: '#6b7280' },
  emptyState: { textAlign: 'center', padding: '80px 24px' },
  emptyIcon: { fontSize: '48px', margin: '0 0 16px' },
  emptyTitle: { fontSize: '18px', fontWeight: 600, color: '#111', margin: '0 0 8px' },
  emptyText: { color: '#6b7280', margin: 0 },
}
