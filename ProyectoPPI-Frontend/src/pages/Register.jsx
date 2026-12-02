import { useState } from 'react'
import axios from 'axios'
import Header from "../components/Header2"

export default function Register({ onRegisterSuccess, onClose, onLogin }) {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    correo: '',
    usuario: '',
    contrasena: '',
    confirmarContrasena: '',
    aceptaTerminos: false
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (formData.contrasena !== formData.confirmarContrasena) {
      setError('Las contraseñas no coinciden')
      return
    }

    if (!formData.aceptaTerminos) {
      setError('Debes aceptar los términos y condiciones')
      return
    }

    setLoading(true)

    try {
      const response = await axios.post('http://localhost:4000/api/usuarios', {
        Nombre: formData.nombre,
        Apellido: formData.apellido,
        CorreoElectronico: formData.correo,
        NombreUsuario: formData.usuario,
        Contrasena: formData.contrasena
      })

      if (response.status === 201) {
        onRegisterSuccess()
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Error al registrar usuario')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Header onClose={onClose} />
      <div style={{
        minHeight: '100vh', background: 'var(--bg-base)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: '-80px', left: '-80px', width: '400px', height: '400px', borderRadius: '50%', border: '70px solid rgba(46,125,50,0.07)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-60px', right: '-60px', width: '300px', height: '300px', borderRadius: '50%', border: '50px solid rgba(118,196,66,0.09)', pointerEvents: 'none' }} />

        <div className="card anim-scale-in" style={{ width: '100%', maxWidth: '460px', padding: '48px 44px', margin: '20px' }}>
          {/* Header del form */}
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div className="brand" style={{ fontSize: '26px', fontWeight: 800, color: 'var(--green-deep)', marginBottom: '8px' }}>
              Dev<span style={{ color: 'var(--green-lime)' }}>Genius</span>
            </div>
            <h2 style={{ fontSize: '20px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '6px' }}>
              Crea tu cuenta gratis
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
              Únete a más de 1,200 estudiantes aprendiendo hoy
            </p>
          </div>

          {error && (
            <div style={{ color: 'red', textAlign: 'center', marginBottom: '16px' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Nombre completo */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '12px', fontFamily: 'Syne', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.06em', display: 'block', marginBottom: '7px' }}>
                  NOMBRE
                </label>
                <input 
                  className="form-input" 
                  type="text" 
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Juan" 
                  required
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontFamily: 'Syne', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.06em', display: 'block', marginBottom: '7px' }}>
                  APELLIDO
                </label>
                <input 
                  className="form-input" 
                  type="text" 
                  name="apellido"
                  value={formData.apellido}
                  onChange={handleChange}
                  placeholder="Pérez" 
                  required
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '12px', fontFamily: 'Syne', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.06em', display: 'block', marginBottom: '7px' }}>
                CORREO ELECTRÓNICO
              </label>
              <input 
                className="form-input" 
                type="email" 
                name="correo"
                value={formData.correo}
                onChange={handleChange}
                placeholder="tucorreo@email.com" 
                required
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', fontFamily: 'Syne', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.06em', display: 'block', marginBottom: '7px' }}>
                NOMBRE DE USUARIO
              </label>
              <input 
                className="form-input" 
                type="text" 
                name="usuario"
                value={formData.usuario}
                onChange={handleChange}
                placeholder="juanperez123" 
                required
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', fontFamily: 'Syne', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.06em', display: 'block', marginBottom: '7px' }}>
                CONTRASEÑA
              </label>
              <input 
                className="form-input" 
                type="password" 
                name="contrasena"
                value={formData.contrasena}
                onChange={handleChange}
                placeholder="Mínimo 8 caracteres" 
                minLength="8"
                required
              />
            </div>

            <div>
              <label style={{ fontSize: '12px', fontFamily: 'Syne', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.06em', display: 'block', marginBottom: '7px' }}>
                CONFIRMAR CONTRASEÑA
              </label>
              <input 
                className="form-input" 
                type="password" 
                name="confirmarContrasena"
                value={formData.confirmarContrasena}
                onChange={handleChange}
                placeholder="Repite tu contraseña" 
                required
              />
            </div>

            {/* Terms */}
            <label style={{
              display: 'flex', alignItems: 'flex-start', gap: '10px',
              fontSize: '13px', color: 'var(--text-muted)', cursor: 'pointer', marginTop: '4px',
            }}>
              <input 
                type="checkbox" 
                name="aceptaTerminos"
                checked={formData.aceptaTerminos}
                onChange={handleChange}
                style={{ marginTop: '2px', accentColor: 'var(--green-mid)', width: '16px', height: '16px', flexShrink: 0 }} 
              />
              <span>
                Acepto los{' '}
                <span style={{ color: 'var(--green-mid)', fontWeight: 600 }}>Términos y Condiciones</span>
                {' '}y la{' '}
                <span style={{ color: 'var(--green-mid)', fontWeight: 600 }}>Política de Privacidad</span>
              </span>
            </label>

            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%', padding: '14px', fontSize: '15px', marginTop: '4px' }}
              disabled={loading}
            >
              {loading ? 'Creando cuenta...' : 'Crear Cuenta →'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '14px', color: 'var(--text-muted)', marginTop: '24px' }}>
            ¿Ya tienes cuenta?{' '}
            <span
              onClick={onLogin}
              style={{ color: 'var(--green-mid)', cursor: 'pointer', fontWeight: 700, textDecoration: 'underline', textUnderlineOffset: '3px' }}
            >
              Inicia sesión
            </span>
          </p>
        </div>
      </div>
    </>
  )
}
