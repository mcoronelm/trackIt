import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Register() {
  const { register } = useAuth()
  const [form, setForm]       = useState({ email: '', username: '', password: '', confirm: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) { setError('Las contraseñas no coinciden.'); return }
    if (form.password.length < 8) { setError('La contraseña debe tener al menos 8 caracteres.'); return }
    setLoading(true)
    setError('')
    try {
      await register(form.email, form.username, form.password)
    } catch (err) {
      const data = err.response?.data
      const msg  = data?.email?.[0] || data?.username?.[0] || data?.password?.[0] || data?.detail || 'Error al registrarse.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg)',
      padding: '1rem',
    }}>
      <div style={{ width: '100%', maxWidth: 400 }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span style={{ fontFamily: 'var(--font-head)', fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.04em' }}>
            Track<span style={{ color: 'var(--accent)' }}>It</span>
          </span>
          <p style={{ color: 'var(--text-3)', marginTop: '0.5rem', fontSize: '0.875rem' }}>
            Crea tu cuenta gratis
          </p>
        </div>

        <div style={{
          background: 'var(--bg2)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '2rem',
        }}>
          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem' }}>
            Crear cuenta
          </h1>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={form.email} onChange={set('email')} placeholder="tu@email.com" autoFocus required />
            </div>
            <div className="form-group">
              <label>Nombre de usuario</label>
              <input value={form.username} onChange={set('username')} placeholder="juanperez" required />
            </div>
            <div className="form-group">
              <label>Contraseña</label>
              <input type="password" value={form.password} onChange={set('password')} placeholder="Mínimo 8 caracteres" required />
            </div>
            <div className="form-group">
              <label>Confirmar contraseña</label>
              <input type="password" value={form.confirm} onChange={set('confirm')} placeholder="••••••••" required />
            </div>

            {error && (
              <p style={{ color: '#f87171', fontSize: '0.8125rem', marginBottom: '1rem' }}>{error}</p>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ width: '100%', justifyContent: 'center', padding: '0.7rem' }}
            >
              {loading ? 'Creando cuenta…' : 'Crear cuenta'}
            </button>
          </form>
        </div>

        <p style={{ textAlign: 'center', marginTop: '1.25rem', color: 'var(--text-3)', fontSize: '0.875rem' }}>
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" style={{ color: 'var(--accent)', fontWeight: 500 }}>Inicia sesión</Link>
        </p>
      </div>
    </div>
  )
}
