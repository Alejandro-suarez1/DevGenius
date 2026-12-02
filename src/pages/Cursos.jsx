import React from 'react'

const API = 'http://localhost:4000/api'

export default function Cursos({ token, onVerCurso }) {
  const [cursos, setCursos] = React.useState([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    // Traer todos los cursos publicados desde el backend
    fetch(`${API}/cursos`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    })
      .then(r => r.json())
      .then(data => {
        // El backend ya filtra EstaPublicado=1; aquí sólo usamos lo que llega
        setCursos(Array.isArray(data) ? data : [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [token])

  const niveles = {
    principiante: { label: 'Principiante', color: '#2e7d32', bg: 'rgba(46,125,50,0.1)' },
    intermedio: { label: 'Intermedio', color: '#f57c00', bg: 'rgba(245,124,0,0.1)' },
    avanzado: { label: 'Avanzado', color: '#c62828', bg: 'rgba(198,40,40,0.1)' }
  }
  const iconos = { 1: '⚡', 2: '⚛️', 3: '🗄️', 4: '🌐' }

  if (loading) return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '40px', marginBottom: '12px' }}>⏳</div>
        <p style={{ color: 'var(--text-muted)', fontFamily: 'Syne' }}>Cargando cursos...</p>
      </div>
    </div>
  )

  return (
    <div style={{ padding: '40px 48px', maxWidth: '1100px', margin: '0 auto', width: '100%' }}>
      <div className="anim-fade-up" style={{ marginBottom: '36px' }}>
        <h2 style={{ fontSize: '32px', fontWeight: 800, color: 'var(--green-deep)', fontFamily: 'Syne', marginBottom: '8px' }}>
          Mis Cursos
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
          {cursos.length} cursos disponibles — aprende a tu ritmo
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {cursos.map((curso, i) => {
          const nivel = niveles[curso.NivelDificultad] || niveles.principiante
          // Activo = se puede ingresar al curso; EstaPublicado = visible (ya filtrado por backend)
          const puedeIngresar = !!curso.Activo

          return (
            <div
              key={curso.CursoID}
              className={`card anim-fade-up-${Math.min(i + 1, 4)}`}
              style={{
                padding: '28px',
                cursor: puedeIngresar ? 'pointer' : 'default',
                position: 'relative',
                overflow: 'hidden',
                opacity: 1,
              }}
              onClick={() => puedeIngresar && onVerCurso(curso)}
            >
              {/* Badge de estado */}
              {puedeIngresar ? (
                <div style={{
                  position: 'absolute', top: '14px', right: '14px',
                  background: 'var(--green-mid)', color: '#fff',
                  fontSize: '10px', fontFamily: 'Syne', fontWeight: 700,
                  letterSpacing: '0.08em', padding: '4px 10px', borderRadius: '100px',
                }}>
                  DISPONIBLE
                </div>
              ) : (
                <div style={{
                  position: 'absolute', top: '14px', right: '14px',
                  background: 'rgba(120,120,120,0.12)', color: '#777',
                  fontSize: '10px', fontFamily: 'Syne', fontWeight: 700,
                  letterSpacing: '0.08em', padding: '4px 10px', borderRadius: '100px',
                  border: '1px solid rgba(120,120,120,0.2)'
                }}>
                  PRÓXIMAMENTE
                </div>
              )}

              <div style={{
                width: '52px', height: '52px', borderRadius: '14px',
                background: 'var(--bg-light)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '26px', marginBottom: '18px',
              }}>
                {iconos[curso.CursoID] || '📘'}
              </div>

              <h3 style={{ fontSize: '16px', fontWeight: 800, fontFamily: 'Syne', color: 'var(--text-primary)', marginBottom: '8px', lineHeight: 1.3 }}>
                {curso.Titulo}
              </h3>

              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '20px', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {curso.Descripcion}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{
                  fontSize: '11px', fontFamily: 'Syne', fontWeight: 700,
                  color: nivel.color, background: nivel.bg,
                  padding: '4px 12px', borderRadius: '100px', letterSpacing: '0.05em',
                }}>
                  {nivel.label.toUpperCase()}
                </span>
                <span style={{ fontSize: '13px', color: 'var(--green-mid)', fontWeight: 700 }}>
                  +{curso.XPRecompensa} XP
                </span>
              </div>

              {puedeIngresar ? (
                <button
                  className="btn-primary"
                  style={{ width: '100%', padding: '11px', fontSize: '14px', marginTop: '16px' }}
                  onClick={e => { e.stopPropagation(); onVerCurso(curso) }}
                >
                  Ir al curso →
                </button>
              ) : (
                <div style={{ marginTop: '16px', padding: '10px 0', borderTop: '1px solid var(--border-light)', fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  🔒 Próximamente
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
