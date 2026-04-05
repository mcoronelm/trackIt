import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

const NAV_ITEMS = [
  { to: '/',          icon: '▦',  label: 'Tablero'  },
  { to: '/stats',     icon: '⌇',  label: 'Métricas' },
  { to: '/companies', icon: '⬡',  label: 'Empresas' },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0,
      width: 220,
      height: '100vh',
      background: 'var(--bg2)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.5rem 0',
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ padding: '0 1.25rem', marginBottom: '2rem' }}>
        <span style={{
          fontFamily: 'var(--font-head)',
          fontSize: '1.25rem',
          fontWeight: 700,
          letterSpacing: '-0.03em',
          color: 'var(--text)',
        }}>
          Track<span style={{ color: 'var(--accent)' }}>It</span>
        </span>
      </div>

      {/* Nav links */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem', padding: '0 0.75rem' }}>
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '0.7rem',
              padding: '0.6rem 0.75rem',
              borderRadius: 'var(--radius)',
              fontSize: '0.875rem',
              fontWeight: isActive ? 500 : 400,
              color: isActive ? 'var(--text)' : 'var(--text-2)',
              background: isActive ? 'var(--bg3)' : 'transparent',
              transition: 'all 0.15s',
              textDecoration: 'none',
            })}
          >
            <span style={{ fontSize: '1rem', lineHeight: 1 }}>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>

      {/* User + logout */}
      <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid var(--border)' }}>
        <div style={{ fontSize: '0.8125rem', color: 'var(--text-2)', marginBottom: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {user?.email}
        </div>
        <button onClick={handleLogout} className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', fontSize: '0.8125rem' }}>
          Cerrar sesión
        </button>
      </div>
    </nav>
  )
}
