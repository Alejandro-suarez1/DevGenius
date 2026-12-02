import { useState, useEffect, useCallback } from 'react'

const API = 'http://localhost:4000/api'

function renderContenido(texto) {
  return texto.split('\n').map((line, i) => {
    if (line.trim() === '') return <br key={i} />
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/)
    const rendered = parts.map((part, j) => {
      if (part.startsWith('**') && part.endsWith('**'))
        return <strong key={j} style={{ color: 'var(--green-deep)', fontWeight: 700 }}>{part.slice(2, -2)}</strong>
      if (part.startsWith('`') && part.endsWith('`'))
        return <code key={j} style={{ background: 'rgba(46,125,50,0.1)', color: 'var(--green-mid)', padding: '2px 6px', borderRadius: '6px', fontFamily: 'monospace', fontSize: '13px' }}>{part.slice(1, -1)}</code>
      return part
    })
    return <p key={i} style={{ margin: '6px 0', lineHeight: 1.7, color: 'var(--text-primary)', fontSize: '15px' }}>{rendered}</p>
  })
}

function Quiz({ preguntas, xp, onTerminar }) {
  const [respuestas, setRespuestas] = useState({})
  const [enviado, setEnviado] = useState(false)

  const responder = (pregId, opcionIdx) => {
    if (enviado) return
    setRespuestas(r => ({ ...r, [pregId]: opcionIdx }))
  }

  const enviar = () => {
    if (Object.keys(respuestas).length < preguntas.length) return
    setEnviado(true)
  }

  const correctas = preguntas.filter(p => respuestas[p.pregunta] === p.respuestaCorrecta).length
  const puntaje = Math.round((correctas / preguntas.length) * xp)

  return (
    <div>
      {preguntas.map((p, i) => (
        <div key={p.pregunta} className="card" style={{ padding: '22px', marginBottom: '16px' }}>
          <p style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '15px', color: 'var(--text-primary)', marginBottom: '14px' }}>
            <span style={{ color: 'var(--green-mid)', marginRight: '8px' }}>{i + 1}.</span>
            {p.pregunta}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {p.opciones.map((op, j) => {
              const seleccionada = respuestas[p.pregunta] === j
              const esCorrecta = p.respuestaCorrecta === j
              let bg = 'var(--bg-light)', border = 'var(--border-light)', color = 'var(--text-primary)'
              if (enviado && seleccionada && esCorrecta) { bg = 'rgba(46,125,50,0.12)'; border = 'var(--green-mid)'; color = 'var(--green-deep)' }
              else if (enviado && seleccionada && !esCorrecta) { bg = 'rgba(198,40,40,0.08)'; border = '#c62828'; color = '#c62828' }
              else if (enviado && esCorrecta) { bg = 'rgba(46,125,50,0.08)'; border = 'rgba(46,125,50,0.4)'; color = 'var(--green-mid)' }
              else if (!enviado && seleccionada) { bg = 'rgba(46,125,50,0.1)'; border = 'var(--green-mid)'; color = 'var(--green-deep)' }
              return (
                <div key={j} onClick={() => responder(p.pregunta, j)} style={{
                  padding: '11px 16px', borderRadius: '10px',
                  background: bg, border: `1.5px solid ${border}`,
                  color, fontSize: '14px', cursor: enviado ? 'default' : 'pointer',
                  transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '10px',
                  fontWeight: seleccionada || (enviado && esCorrecta) ? 600 : 400,
                }}>
                  <span style={{
                    width: '22px', height: '22px', borderRadius: '50%',
                    background: seleccionada ? 'var(--green-mid)' : 'rgba(0,0,0,0.06)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '11px', color: seleccionada ? '#fff' : '#999', flexShrink: 0,
                    fontWeight: 700,
                  }}>
                    {enviado && esCorrecta ? '✓' : enviado && seleccionada ? '✗' : String.fromCharCode(65 + j)}
                  </span>
                  {op}
                </div>
              )
            })}
          </div>
          {enviado && respuestas[p.pregunta] !== p.respuestaCorrecta && (
            <div style={{ marginTop: '12px', padding: '12px', background: 'rgba(46,125,50,0.06)', borderRadius: '8px', border: '1px solid rgba(46,125,50,0.2)' }}>
              <p style={{ fontSize: '13px', color: 'var(--green-deep)', fontWeight: 600, marginBottom: '4px' }}>💡 Explicación:</p>
              <p style={{ fontSize: '13px', color: 'var(--text-primary)' }}>{p.explicacion}</p>
            </div>
          )}
        </div>
      ))}

      {!enviado ? (
        <button
          className="btn-primary"
          onClick={enviar}
          disabled={Object.keys(respuestas).length < preguntas.length}
          style={{ padding: '13px 32px', fontSize: '15px', opacity: Object.keys(respuestas).length < preguntas.length ? 0.5 : 1, cursor: Object.keys(respuestas).length < preguntas.length ? 'not-allowed' : 'pointer' }}
        >
          Enviar respuestas →
        </button>
      ) : (
        <div className="card" style={{ padding: '32px', textAlign: 'center', background: correctas === preguntas.length ? 'rgba(46,125,50,0.06)' : 'var(--bg-white)', borderColor: correctas === preguntas.length ? 'var(--green-mid)' : 'var(--border-light)' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>{correctas === preguntas.length ? '🏆' : correctas >= preguntas.length / 2 ? '👏' : '📚'}</div>
          <h3 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '22px', color: 'var(--green-deep)', marginBottom: '8px' }}>
            {correctas}/{preguntas.length} correctas
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>
            {correctas === preguntas.length ? '¡Perfecto! Dominaste HTML.' : correctas >= preguntas.length / 2 ? '¡Buen trabajo! Repasa los temas fallidos.' : 'Repasa las lecciones e inténtalo de nuevo.'}
          </p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(46,125,50,0.1)', border: '1px solid var(--border)', borderRadius: '100px', padding: '8px 20px' }}>
            <span style={{ fontSize: '18px' }}>⚡</span>
            <span style={{ fontFamily: 'Syne', fontWeight: 700, color: 'var(--green-mid)', fontSize: '15px' }}>+{puntaje} XP ganados</span>
          </div>
          <br /><br />
          <button className="btn-primary" onClick={onTerminar} style={{ padding: '12px 28px', fontSize: '14px' }}>
            Volver a Mis Cursos
          </button>
        </div>
      )}
    </div>
  )
}

// ─── Componente del contenido de la lección (aislado para evitar página en blanco) ───
function LeccionContenido({ leccion, leccionActiva, totalLecciones, completadas, onMarcarCompletada, onAnterior, onSiguiente, onVolver }) {
  const esUltima = leccionActiva === totalLecciones - 1

  return (
    <div key={leccion.LeccionID} style={{ flex: 1, overflowY: 'auto', padding: '40px 48px', background: 'var(--bg-base)' }}>
      <div style={{ maxWidth: '740px', margin: '0 auto' }}>
        {/* Header lección */}
        <div className="anim-fade-up" style={{ marginBottom: '32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span style={{ fontSize: '12px', letterSpacing: '0.1em', color: 'var(--green-mid)', fontFamily: 'Syne', fontWeight: 700 }}>
              LECCIÓN {leccionActiva + 1} DE {totalLecciones}
            </span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>·</span>
            <span style={{ fontSize: '11px', background: leccion.Tipo === 'quiz' ? 'rgba(245,124,0,0.1)' : 'rgba(46,125,50,0.08)', color: leccion.Tipo === 'quiz' ? '#f57c00' : 'var(--green-mid)', padding: '3px 10px', borderRadius: '100px', fontFamily: 'Syne', fontWeight: 700, letterSpacing: '0.06em' }}>
              {leccion.Tipo === 'quiz' ? '🧠 QUIZ' : '📖 TEORÍA'}
            </span>
          </div>
          <h1 style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 800, color: 'var(--green-deep)', fontFamily: 'Syne', lineHeight: 1.2 }}>
            {leccion.Titulo}
          </h1>
        </div>

        {/* Contenido: Quiz o Teoría */}
        {leccion.Preguntas && leccion.Preguntas.length > 0 ? (
          <Quiz preguntas={leccion.Preguntas} xp={leccion.XPLeccion} onTerminar={onVolver} />
        ) : (
          <>
            {/* Texto */}
            <div className="card" style={{ padding: '28px 32px', marginBottom: '24px' }}>
              {renderContenido(leccion.Contenido || '')}
            </div>

            {/* Código de ejemplo */}
            {leccion.CodigoEjemplo && (
              <div style={{ marginBottom: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ fontSize: '12px', fontFamily: 'Syne', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
                    💻 EJEMPLO DE CÓDIGO
                  </span>
                </div>
                <div style={{ background: 'var(--green-deep)', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 24px rgba(26,77,46,0.2)' }}>
                  <div style={{ padding: '12px 18px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.2)' }}>
                    {['#ff5f57', '#febc2e', '#28c840'].map((c, i) => (
                      <div key={i} style={{ width: '12px', height: '12px', borderRadius: '50%', background: c }} />
                    ))}
                    <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginLeft: '8px', fontFamily: 'monospace' }}>index.html</span>
                  </div>
                  <pre style={{ padding: '24px', margin: 0, overflowX: 'auto', fontFamily: "'Courier New', Courier, monospace", fontSize: '13px', lineHeight: 1.7, color: '#a8e6cf' }}>
                    <code style={{ color: 'inherit' }}>{leccion.CodigoEjemplo}</code>
                  </pre>
                </div>
              </div>
            )}

            {/* Navegación */}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
              <button
                className="btn-ghost"
                onClick={onAnterior}
                disabled={leccionActiva === 0}
                style={{ padding: '11px 22px', fontSize: '14px', opacity: leccionActiva === 0 ? 0.4 : 1 }}
              >
                ← Anterior
              </button>
              <button
                className="btn-primary"
                onClick={() => onMarcarCompletada(leccionActiva)}
                style={{ padding: '12px 28px', fontSize: '14px' }}
              >
                {completadas.has(leccionActiva) && esUltima
                  ? 'Completado ✓'
                  : esUltima
                  ? 'Ir al Quiz Final →'
                  : 'Siguiente lección →'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default function CursoHTML({ token, onVolver }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [leccionActiva, setLeccionActiva] = useState(0)
  const [completadas, setCompletadas] = useState(new Set())

  useEffect(() => {
    fetch(`${API}/cursos/4/lecciones`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(r => {
        if (!r.ok) throw new Error('No autorizado')
        return r.json()
      })
      .then(d => {
        const lecciones = Array.isArray(d) ? d : (d.lecciones || [])
        const curso = d.curso || {}
        setData({ lecciones, curso })
        setLoading(false)
      })
      .catch(e => { setError(e.message); setLoading(false) })
  }, [token])

  const marcarCompletadaYAvanzar = useCallback((idx) => {
    setCompletadas(prev => new Set([...prev, idx]))
    setLeccionActiva(prev => {
      if (data && prev < data.lecciones.length - 1) return prev + 1
      return prev
    })
  }, [data])

  const irAnterior = useCallback(() => {
    setLeccionActiva(prev => Math.max(0, prev - 1))
  }, [])

  if (loading) return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '40px', marginBottom: '12px' }}>⏳</div>
        <p style={{ color: 'var(--text-muted)', fontFamily: 'Syne' }}>Cargando curso...</p>
      </div>
    </div>
  )

  if (error) return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card" style={{ padding: '40px', textAlign: 'center', maxWidth: '380px' }}>
        <div style={{ fontSize: '40px', marginBottom: '12px' }}>⚠️</div>
        <h3 style={{ fontFamily: 'Syne', color: 'var(--text-primary)', marginBottom: '8px' }}>Error al cargar</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>{error}</p>
        <button className="btn-primary" onClick={onVolver} style={{ padding: '11px 24px', fontSize: '14px' }}>Volver</button>
      </div>
    </div>
  )

  const { curso, lecciones } = data
  const leccion = lecciones[leccionActiva]
  const progreso = lecciones.length > 0 ? Math.round((completadas.size / lecciones.length) * 100) : 0

  if (!leccion) return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: 'var(--text-muted)' }}>No hay lecciones disponibles para este curso.</p>
    </div>
  )

  return (
    <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
      {/* Sidebar */}
      <div style={{
        width: '280px', flexShrink: 0,
        background: 'var(--bg-white)',
        borderRight: '1px solid var(--border-light)',
        display: 'flex', flexDirection: 'column',
        overflowY: 'auto',
      }}>
        {/* Curso info */}
        <div style={{ padding: '24px 20px', borderBottom: '1px solid var(--border-light)' }}>
          <button
            onClick={onVolver}
            style={{
              background: 'rgba(46,125,50,0.08)', border: '1.5px solid rgba(46,125,50,0.2)',
              borderRadius: '100px', cursor: 'pointer', color: 'var(--green-deep)',
              fontSize: '13px', display: 'flex', alignItems: 'center', gap: '6px',
              marginBottom: '28px', padding: '7px 16px', fontFamily: 'Syne', fontWeight: 700, transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(46,125,50,0.16)'; e.currentTarget.style.borderColor = 'var(--green-mid)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(46,125,50,0.08)'; e.currentTarget.style.borderColor = 'rgba(46,125,50,0.2)' }}
          >
            ← Mis Cursos
          </button>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>🌐</div>
          <h2 style={{ fontSize: '15px', fontWeight: 800, fontFamily: 'Syne', color: 'var(--green-deep)', marginBottom: '10px', lineHeight: 1.3 }}>
            {curso.Titulo}
          </h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Progreso</span>
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--green-mid)' }}>{progreso}%</span>
          </div>
          <div className="prog-bg" style={{ height: '6px' }}>
            <div className="prog-fill" style={{ width: `${progreso}%` }} />
          </div>
        </div>

        {/* Lista de lecciones */}
        <div style={{ padding: '12px', flex: 1 }}>
          {lecciones.map((lec, i) => {
            const activa = i === leccionActiva
            const done = completadas.has(i)
            return (
              <div
                key={lec.LeccionID}
                onClick={() => setLeccionActiva(i)}
                style={{
                  padding: '12px 14px', borderRadius: '12px', marginBottom: '4px',
                  cursor: 'pointer', transition: 'all 0.2s',
                  background: activa ? 'rgba(46,125,50,0.1)' : 'transparent',
                  border: activa ? '1px solid rgba(46,125,50,0.2)' : '1px solid transparent',
                  display: 'flex', alignItems: 'center', gap: '10px',
                }}
                onMouseEnter={e => { if (!activa) e.currentTarget.style.background = 'var(--bg-light)' }}
                onMouseLeave={e => { if (!activa) e.currentTarget.style.background = 'transparent' }}
              >
                <div style={{
                  width: '26px', height: '26px', borderRadius: '50%', flexShrink: 0,
                  background: done ? 'var(--green-mid)' : activa ? 'var(--green-deep)' : 'var(--bg-light)',
                  border: done ? 'none' : activa ? 'none' : '2px solid var(--border-light)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '11px', color: (done || activa) ? '#fff' : 'var(--text-muted)',
                  fontWeight: 700, fontFamily: 'Syne',
                }}>
                  {done ? '✓' : lec.Tipo === 'quiz' ? '?' : i + 1}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '13px', fontWeight: activa ? 700 : 500, color: activa ? 'var(--green-deep)' : 'var(--text-primary)', margin: 0, lineHeight: 1.3, fontFamily: activa ? 'Syne' : 'DM Sans' }}>
                    {lec.Titulo}
                  </p>
                  <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: '2px 0 0', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {lec.Tipo === 'quiz' ? '🧠 Quiz' : '📖 Lección'} · +{lec.XPLeccion} XP
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Contenido principal — componente aislado con key para forzar re-mount limpio */}
      <LeccionContenido
        key={leccion.LeccionID}
        leccion={leccion}
        leccionActiva={leccionActiva}
        totalLecciones={lecciones.length}
        completadas={completadas}
        onMarcarCompletada={marcarCompletadaYAvanzar}
        onAnterior={irAnterior}
        onSiguiente={() => setLeccionActiva(i => Math.min(lecciones.length - 1, i + 1))}
        onVolver={onVolver}
      />
    </div>
  )
}
