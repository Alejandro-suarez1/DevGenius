export default function CourseProgress({ count = 0 }) {
  const courses = [
    { title: "Python — Básico",      progress: 60, icon: "🐍", tag: "Completado 60%" },
    { title: "HTML — Fundamentos",   progress: 85, icon: "🌐", tag: "Completado 85%" },
    { title: "Java — Intermedio",    progress: 40, icon: "☕", tag: "Completado 40%" },
    { title: "CSS — Avanzado",       progress: 70, icon: "🎨", tag: "Completado 70%" },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', maxWidth: '360px' }}>
      {/* Header card */}
      <div className="card" style={{ padding: '18px 22px', background: 'var(--green-deep)' }}>
        <p style={{ fontSize: '11px', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.6)', marginBottom: '4px', fontFamily: 'Syne' }}>
          MI PROGRESO
        </p>
        <p style={{ fontSize: '22px', fontWeight: 800, color: '#fff', fontFamily: 'Syne' }}>
          {count} cursos activos
        </p>
      </div>

      {courses.map((course, i) => (
        <div key={i} className={`card anim-float-${i + 1}`} style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '42px', height: '42px', borderRadius: '12px',
            background: 'var(--bg-light)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '20px', flexShrink: 0,
          }}>
            {course.icon}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '7px' }}>
              <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Syne' }}>
                {course.title}
              </span>
              <span style={{ fontSize: '12px', color: 'var(--green-mid)', fontWeight: 700 }}>
                {course.progress}%
              </span>
            </div>
            <div className="prog-bg" style={{ height: '6px' }}>
              <div className="prog-fill" style={{ width: `${course.progress}%` }} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
