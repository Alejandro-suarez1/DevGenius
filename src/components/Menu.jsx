export default function Menu({ onNavigate }) {
  const items = ["Inicio", "Mis Cursos", "Logros", "Foro", "Sobre Nosotros"]
  return (
    <ul style={{ display: 'flex', gap: '32px', listStyle: 'none', margin: 0, padding: 0 }}>
      {items.map(item => (
        <li key={item}
          style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s' }}
          onClick={() => onNavigate && onNavigate(item)}
          onMouseEnter={e => e.target.style.color = 'var(--green-mid)'}
          onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
