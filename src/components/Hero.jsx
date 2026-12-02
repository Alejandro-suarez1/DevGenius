import { useEffect, useState } from "react"
import CourseProgress from "./CourseProgress"

const API = 'http://localhost:4000/api'

export default function Hero() {
  const [totalCursos, setTotalCursos] = useState(0)

  useEffect(() => {
    fetch(`${API}/cursos`)
      .then(r => r.json())
      .then(data => {
        if (Array.isArray(data)) setTotalCursos(data.length)
      })
      .catch(() => {
        setTotalCursos(0)
      })
  }, [])

  return (
    <section style={{
      minHeight: '100vh',
      background: 'var(--bg-base)',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '68px',
    }}>
      {/* Decorative background circles — estilo TdeA */}
      <div style={{
        position: 'absolute', top: '-120px', right: '-120px',
        width: '520px', height: '520px', borderRadius: '50%',
        border: '80px solid rgba(46,125,50,0.06)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-80px', left: '-80px',
        width: '380px', height: '380px', borderRadius: '50%',
        border: '60px solid rgba(118,196,66,0.08)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: '30%', left: '45%',
        width: '200px', height: '200px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,195,74,0.08), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        padding: '60px 48px',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '80px', alignItems: 'center', width: '100%',
      }}>
        {/* LEFT */}
        <div>
          <div className="anim-fade-up" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(46,125,50,0.08)',
            border: '1px solid rgba(46,125,50,0.2)',
            borderRadius: '100px', padding: '5px 16px', marginBottom: '28px',
          }}>
            <span className="anim-blink" style={{
              width: '7px', height: '7px', borderRadius: '50%',
              background: 'var(--green-bright)', display: 'inline-block', flexShrink: 0,
            }} />
            <span style={{ fontSize: '12px', color: 'var(--green-deep)', fontFamily: 'Syne', fontWeight: 700, letterSpacing: '0.08em' }}>
              PLATAFORMA EDUCATIVA DEVGENIUS
            </span>
          </div>

          <h1 className="anim-fade-up-1" style={{
            fontSize: 'clamp(40px, 5vw, 68px)',
            fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.03em',
            color: 'var(--green-deep)', marginBottom: '24px',
          }}>
            Aprende a{' '}
            <span className="shimmer-text">programar</span>
            <br />desde cero
          </h1>

          <p className="anim-fade-up-2" style={{
            fontSize: '17px', color: 'var(--text-muted)', lineHeight: 1.75,
            maxWidth: '420px', marginBottom: '40px',
          }}>
            Domina los lenguajes más demandados con cursos prácticos
            y seguimiento de tu progreso en tiempo real.
          </p>

          <div className="anim-fade-up-3" style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" style={{ padding: '14px 32px', fontSize: '15px' }}>
              Comenzar Ahora →
            </button>
            <button className="btn-outline" style={{ padding: '13px 30px', fontSize: '15px' }}>
              Ver Cursos
            </button>
          </div>

          {/* Social proof */}
          <div className="anim-fade-up-4" style={{
            display: 'flex', alignItems: 'center', gap: '20px',
            marginTop: '48px', paddingTop: '32px',
            borderTop: '1px solid var(--border)',
          }}>
            <div style={{ display: 'flex' }}>
              {['🧑‍💻','👩‍💻','🧑‍🎓','👨‍💻'].map((e, i) => (
                <div key={i} style={{
                  width: '34px', height: '34px', borderRadius: '50%',
                  background: `hsl(${120 + i * 20}, 45%, ${85 - i * 5}%)`,
                  border: '2px solid var(--bg-base)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '15px', marginLeft: i > 0 ? '-8px' : 0, zIndex: 4 - i,
                }}>
                  {e}
                </div>
              ))}
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>
              <strong style={{ color: 'var(--green-deep)' }}>+1,200</strong> estudiantes ya aprendiendo
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <CourseProgress count={totalCursos} />
        </div>
      </div>
    </section>
  )
}
