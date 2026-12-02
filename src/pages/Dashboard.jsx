import { useState } from "react"
import Menu from "../components/Menu"
import Cursos from "./Cursos"
import CursoHTML from "./CursoHTML"
import AdminPanel from "./AdminPanel"
import Perfil from "./Perfil"

export default function Dashboard({ token, usuario, onLogout }) {
  const [vista, setVista] = useState('cursos')
  const [cursoActivo, setCursoActivo] = useState(null)

  const getDisplayName = (usuario) => {
    if (!usuario) return ''
    const source = usuario.Nombre || usuario.NombreUsuario || ''
    const firstPart = source.split('.')[0].split('@')[0].split(' ')[0]
    return firstPart ? firstPart.charAt(0).toUpperCase() + firstPart.slice(1).toLowerCase() : source
  }

  const verCurso = (curso) => {
    // Navega al curso si está activo (el botón ya valida esto en Cursos.jsx)
    // Por ahora solo existe el visor de HTML; adaptar si se agregan más cursos
    setCursoActivo(curso)
    setVista('curso-html')
  }

  const displayName = getDisplayName(usuario)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', display: 'flex', flexDirection: 'column' }}>
      {/* Navbar */}
      <nav style={{
        background: 'var(--bg-white)',
        borderBottom: '1px solid var(--border-light)',
        boxShadow: '0 2px 12px rgba(26,77,46,0.06)',
        padding: '0 48px', height: '68px', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div className="brand" style={{ fontSize: '22px', fontWeight: 800, color: 'var(--green-deep)', cursor: 'pointer' }}
          onClick={() => setVista('cursos')}>
          Dev<span style={{ color: 'var(--green-lime)' }}>Genius</span>
        </div>

        <Menu onNavigate={(item) => { if (item === 'Mis Cursos') setVista('cursos') }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {usuario && usuario.Rol === 'admin' && (
            <button onClick={() => setVista('admin')} style={{
              padding: '10px 18px', borderRadius: '100px',
              background: 'rgba(46,125,50,0.1)', border: '1.5px solid rgba(46,125,50,0.2)',
              color: 'var(--green-deep)', fontSize: '13px', cursor: 'pointer',
              fontFamily: 'Syne', fontWeight: 700, transition: 'all 0.2s'
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(46,125,50,0.18)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(46,125,50,0.1)'}>
              Panel Admin
            </button>
          )}
          {usuario && (
            <div
              onClick={() => setVista('perfil')}
              style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
              title="Ver perfil"
            >
              <div style={{
                width: '34px', height: '34px', borderRadius: '50%',
                background: 'rgba(46,125,50,0.12)',
                border: '2px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '16px', transition: 'border-color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--green-mid)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >🧑‍💻</div>
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', fontFamily: 'Syne' }}>
                {usuario.NombreUsuario}
              </span>
            </div>
          )}
          <button onClick={onLogout} style={{
            padding: '9px 20px', borderRadius: '100px',
            background: 'rgba(198,40,40,0.07)', border: '1.5px solid rgba(198,40,40,0.2)',
            color: '#c62828', fontSize: '13px', cursor: 'pointer',
            fontFamily: 'Syne', fontWeight: 700, transition: 'all 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(198,40,40,0.14)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(198,40,40,0.07)'}>
            Cerrar Sesión
          </button>
        </div>
      </nav>

      <div style={{ padding: '32px 48px', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-light)' }}>
        <h1 style={{ fontSize: '30px', fontWeight: 800, margin: 0 }}>Bienvenido, {displayName}</h1>
        <p style={{ margin: '10px 0 0', color: 'var(--text-muted)', fontSize: '15px' }}>
          Aquí tienes tu contenido y tu progreso listo.
        </p>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Se pasa token para que Cursos pueda autenticar la petición */}
        {vista === 'cursos' && <Cursos token={token} onVerCurso={verCurso} />}
        {vista === 'curso-html' && (
          <CursoHTML
            token={token}
            curso={cursoActivo}
            onVolver={() => setVista('cursos')}
          />
        )}
        {vista === 'admin' && <AdminPanel token={token} />}
        {vista === 'perfil' && (
          <Perfil
            usuario={usuario}
            onVolver={() => setVista('cursos')}
            onLogout={onLogout}
          />
        )}
      </div>
    </div>
  )
}
