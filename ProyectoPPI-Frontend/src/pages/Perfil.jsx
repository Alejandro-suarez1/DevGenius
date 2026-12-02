export default function Perfil({ usuario, onVolver, onLogout }) {
  const inicialesNombre = usuario
    ? (usuario.Nombre || usuario.NombreUsuario || '?')
        .split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2)
    : '?'

  const campoInfo = (label, valor) => (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: '6px',
      padding: '16px 20px',
      background: 'var(--bg-light)',
      borderRadius: '12px',
      border: '1px solid var(--border-light)',
    }}>
      <span style={{ fontSize: '11px', fontFamily: 'Syne', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
        {label}
      </span>
      <span style={{ fontSize: '15px', color: 'var(--text-primary)', fontWeight: 500 }}>
        {valor || <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Sin información</span>}
      </span>
    </div>
  )

  return (
    <div style={{ flex: 1, overflowY: 'auto', padding: '40px 48px', background: 'var(--bg-base)' }}>
      <div style={{ maxWidth: '680px', margin: '0 auto' }}>

        {/* Botón volver */}
        <button onClick={onVolver} style={{
            background: 'rgba(46,125,50,0.08)',
            border: '1.5px solid rgba(46,125,50,0.2)',
            borderRadius: '100px',
            cursor: 'pointer',
            color: 'var(--green-deep)',
            fontSize: '13px',
            display: 'flex', alignItems: 'center', gap: '6px',
            marginBottom: '28px',
            padding: '7px 16px',
            fontFamily: 'Syne', fontWeight: 700,
            transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(46,125,50,0.16)'; e.currentTarget.style.borderColor = 'var(--green-mid)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(46,125,50,0.08)'; e.currentTarget.style.borderColor = 'rgba(46,125,50,0.2)' }}
            >
            ← Volver al Dashboard
            </button>

        {/* Header perfil */}
        <div className="card anim-fade-up" style={{ padding: '36px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '28px' }}>
          {/* Avatar */}
          <div style={{
            width: '88px', height: '88px', borderRadius: '50%', flexShrink: 0,
            background: 'linear-gradient(135deg, var(--green-mid), var(--green-deep))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '32px', fontFamily: 'Syne', fontWeight: 800, color: '#fff',
            boxShadow: '0 8px 24px rgba(46,125,50,0.3)',
          }}>
            {inicialesNombre}
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={{ fontSize: '26px', fontWeight: 800, fontFamily: 'Syne', color: 'var(--green-deep)', marginBottom: '4px' }}>
              {usuario?.Nombre && usuario?.Apellido
                ? `${usuario.Nombre} ${usuario.Apellido}`
                : usuario?.NombreUsuario || 'Usuario'}
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '14px' }}>
              @{usuario?.NombreUsuario}
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{
                fontSize: '11px', fontFamily: 'Syne', fontWeight: 700,
                background: 'rgba(46,125,50,0.1)', color: 'var(--green-mid)',
                padding: '4px 12px', borderRadius: '100px', letterSpacing: '0.06em',
              }}>
                {usuario?.EmailVerificado ? '✓ Email verificado' : '⚠ Email no verificado'}
              </span>
              <span style={{
                fontSize: '11px', fontFamily: 'Syne', fontWeight: 700,
                background: usuario?.Activo ? 'rgba(46,125,50,0.1)' : 'rgba(198,40,40,0.08)',
                color: usuario?.Activo ? 'var(--green-mid)' : '#c62828',
                padding: '4px 12px', borderRadius: '100px', letterSpacing: '0.06em',
              }}>
                {usuario?.Activo ? '● Cuenta activa' : '● Cuenta inactiva'}
              </span>
            </div>
          </div>
        </div>

        {/* Info personal */}
        <div className="card anim-fade-up-1" style={{ padding: '28px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 800, fontFamily: 'Syne', color: 'var(--green-deep)', marginBottom: '18px' }}>
            Información personal
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {campoInfo('NOMBRE', usuario?.Nombre)}
            {campoInfo('APELLIDO', usuario?.Apellido)}
            {campoInfo('NOMBRE DE USUARIO', usuario?.NombreUsuario)}
            {campoInfo('CORREO ELECTRÓNICO', usuario?.CorreoElectronico)}
          </div>
        </div>

        {/* Cerrar sesión */}
        <div className="anim-fade-up-2" style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={onLogout} style={{
            padding: '11px 28px', borderRadius: '100px',
            background: 'rgba(198,40,40,0.07)', border: '1.5px solid rgba(198,40,40,0.2)',
            color: '#c62828', fontSize: '14px', cursor: 'pointer',
            fontFamily: 'Syne', fontWeight: 700, transition: 'all 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(198,40,40,0.14)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(198,40,40,0.07)'}
          >
            Cerrar Sesión
          </button>
        </div>

      </div>
    </div>
  )
}