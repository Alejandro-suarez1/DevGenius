export default function Footer() {
  const links = ["Inicio", "Cursos", "Logros", "Foro", "Sobre Nosotros"]
  return (
    <footer style={{ background: 'var(--green-deep)', color: '#fff', padding: '64px 48px 32px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '60px', marginBottom: '48px' }}>
          <div>
            <div className="brand" style={{ fontSize: '24px', fontWeight: 800, color: '#fff', marginBottom: '14px' }}>
              Dev<span style={{ color: 'var(--green-lime)' }}>Genius</span>
            </div>
            <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, maxWidth: '280px' }}>
              Plataforma educativa para aprender programación desde cero, con proyectos reales y comunidad activa.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: '13px', fontFamily: 'Syne', fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.5)', marginBottom: '18px' }}>
              ENLACES
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '11px' }}>
              {links.map(l => (
                <li key={l}>
                  <a href="#" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = 'var(--green-lime)'}
                    onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.7)'}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 style={{ fontSize: '13px', fontFamily: 'Syne', fontWeight: 700, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.5)', marginBottom: '18px' }}>
              CONTACTO
            </h3>
            {[['📧', 'info@devgenius.com'], ['📞', '+123 456 7890']].map(([icon, text]) => (
              <p key={text} style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', marginBottom: '10px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span>{icon}</span>{text}
              </p>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)' }}>© 2026 DevGenius. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
