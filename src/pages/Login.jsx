import { useState } from "react"
import Header from "../components/Header2"

const API = 'http://localhost:4000/api'

export default function Login({ onLogin, onClose, onRegister }) {
  const [form, setForm] = useState({ NombreUsuario: '', Contrasena: '' })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!form.NombreUsuario || !form.Contrasena) { setError('Completa todos los campos'); return }
    setLoading(true); setError(null)
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'Error al iniciar sesión'); setLoading(false); return }
      onLogin(data.token, data.usuario)
    } catch {
      setError('No se pudo conectar al servidor')
      setLoading(false)
    }
  }

  return (
    <>
      <Header onClose={onClose} />
      <div style={{ minHeight: '100vh', background: 'var(--bg-base)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '400px', height: '400px', borderRadius: '50%', border: '70px solid rgba(46,125,50,0.07)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: '300px', height: '300px', borderRadius: '50%', border: '50px solid rgba(118,196,66,0.09)', pointerEvents: 'none' }} />

        <div className="card anim-scale-in" style={{ width: '100%', maxWidth: '420px', padding: '48px 44px', margin: '20px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div className="brand" style={{ fontSize: '26px', fontWeight: 800, color: 'var(--green-deep)', marginBottom: '8px' }}>
              Dev<span style={{ color: 'var(--green-lime)' }}>Genius</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Accede a tu cuenta y sigue aprendiendo</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '12px', fontFamily: 'Syne', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.06em', display: 'block', marginBottom: '7px' }}>USUARIO</label>
              <input className="form-input" type="text" placeholder="tucorreo@email.com"
                value={form.NombreUsuario}
                onChange={e => setForm(f => ({ ...f, NombreUsuario: e.target.value }))}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontFamily: 'Syne', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.06em', display: 'block', marginBottom: '7px' }}>CONTRASEÑA</label>
              <input className="form-input" type="password" placeholder="••••••••"
                value={form.Contrasena}
                onChange={e => setForm(f => ({ ...f, Contrasena: e.target.value }))}
                onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
            </div>

            {error && (
              <div style={{ background: 'rgba(198,40,40,0.08)', border: '1px solid rgba(198,40,40,0.2)', borderRadius: '10px', padding: '10px 14px', fontSize: '13px', color: '#c62828' }}>
                ⚠️ {error}
              </div>
            )}

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '13px', color: 'var(--green-mid)', cursor: 'pointer', fontWeight: 600 }}>
                ¿Olvidaste tu contraseña?
              </span>
            </div>

            <button onClick={handleSubmit} className="btn-primary" disabled={loading}
              style={{ width: '100%', padding: '14px', fontSize: '15px', marginTop: '4px', opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Ingresando...' : 'Ingresar →'}
            </button>
            <button onClick={onClose} className="btn-ghost" style={{ width: '100%', padding: '13px', fontSize: '14px' }}>
              Cancelar
            </button>
          </div>

          <p style={{ textAlign: 'center', fontSize: '14px', color: 'var(--text-muted)', marginTop: '28px' }}>
            ¿No tienes cuenta?{' '}
            <span onClick={onRegister} style={{ color: 'var(--green-mid)', cursor: 'pointer', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              Regístrate gratis
            </span>
          </p>
        </div>
      </div>
    </>
  )
}
