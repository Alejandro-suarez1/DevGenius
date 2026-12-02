// Header para páginas de auth (login/register) — solo logo + cerrar
export default function Header({ onClose }) {
  return (
    <nav style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 48px', height: '68px',
      background: 'rgba(255,255,255,0.97)',
      borderBottom: '1px solid rgba(46,125,50,0.12)',
      boxShadow: '0 2px 12px rgba(26,77,46,0.06)',
    }}>
      <div className="brand" style={{ fontSize: '22px', fontWeight: 800, color: 'var(--green-deep)' }}>
        Dev<span style={{ color: 'var(--green-lime)' }}>Genius</span>
      </div>
      <button
        onClick={onClose}
        style={{
          width: '36px', height: '36px', borderRadius: '10px',
          background: 'rgba(0,0,0,0.04)', border: '1px solid rgba(0,0,0,0.08)',
          color: '#888', fontSize: '16px', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(220,53,53,0.08)'; e.currentTarget.style.color = '#e53935'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.04)'; e.currentTarget.style.color = '#888'; }}
      >✕</button>
    </nav>
  )
}
