// Header público — solo logo + botón Acceder (sin menú)
export default function Header({ onLoginClick }) {
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 48px', height: '68px',
      background: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(46,125,50,0.12)',
      boxShadow: '0 2px 16px rgba(26,77,46,0.07)',
    }}>
      <div className="brand" style={{
        fontSize: '22px', fontWeight: 800, letterSpacing: '-0.02em',
        color: 'var(--green-deep)',
      }}>
        Dev<span style={{ color: 'var(--green-lime)' }}>Genius</span>
      </div>

      <button
        onClick={onLoginClick}
        className="btn-primary"
        style={{ padding: '10px 28px', fontSize: '14px' }}
      >
        Acceder
      </button>
    </nav>
  )
}
