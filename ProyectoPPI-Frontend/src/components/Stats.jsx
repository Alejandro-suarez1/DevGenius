export default function Stats() {
  const stats = [
    { value: "1,200+", label: "Estudiantes activos", icon: "👥", desc: "Comunidad en crecimiento" },
    { value: "24",     label: "Cursos disponibles",  icon: "📚", desc: "Desde básico a avanzado" },
    { value: "8",      label: "Lenguajes",           icon: "💻", desc: "Los más demandados" },
    { value: "98%",    label: "Satisfacción",        icon: "⭐", desc: "Basado en reseñas reales" },
  ]

  return (
    <section style={{ background: 'var(--bg-white)', padding: '80px 48px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span style={{
            fontSize: '12px', letterSpacing: '0.12em', color: 'var(--green-mid)',
            fontFamily: 'Syne', fontWeight: 700, display: 'block', marginBottom: '12px',
          }}>
            ¿POR QUÉ ELEGIRNOS?
          </span>
          <h2 style={{ fontSize: 'clamp(28px, 3vw, 40px)', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--green-deep)', lineHeight: 1.15 }}>
            Números que hablan<br />
            <span className="shimmer-text">por sí solos</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
          {stats.map((s, i) => (
            <div key={i} className="card" style={{ padding: '36px 24px', textAlign: 'center' }}>
              <div style={{ fontSize: '34px', marginBottom: '14px' }}>{s.icon}</div>
              <div style={{
                fontSize: 'clamp(30px, 3vw, 46px)', fontWeight: 800, fontFamily: 'Syne',
                letterSpacing: '-0.03em', lineHeight: 1,
                color: 'var(--green-mid)',
              }}>
                {s.value}
              </div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', margin: '8px 0 5px', fontFamily: 'Syne' }}>
                {s.label}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{s.desc}</div>
            </div>
          ))}
        </div>

        {/* Feature chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginTop: '56px' }}>
          {["Proyectos reales", "Certificados", "Mentoría 1:1", "Comunidad activa", "Acceso de por vida", "Actualizaciones constantes"].map(tag => (
            <span key={tag} style={{
              padding: '8px 20px',
              background: 'rgba(46,125,50,0.07)',
              border: '1px solid var(--border)',
              borderRadius: '100px', fontSize: '13px',
              color: 'var(--green-deep)', fontWeight: 500,
            }}>
              ✓ {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
