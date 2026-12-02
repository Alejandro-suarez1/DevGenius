import { useEffect, useMemo, useState } from 'react'

const API = 'http://localhost:4000/api'

const initialUserForm = {
  Nombre: '',
  Apellido: '',
  NombreUsuario: '',
  CorreoElectronico: '',
  Contrasena: '',
  Activo: true,
  EmailVerificado: false
}

const initialCourseForm = {
  Titulo: '',
  Descripcion: '',
  InstructorID: '',
  NivelDificultad: 'principiante',
  ImagenPortada: '',
  Idioma: 'Español',
  EstaPublicado: false,
  Activo: false,
  XPRecompensa: 100
}

const initialLessonForm = {
  CursoID: '',
  Orden: '',
  Titulo: '',
  Tipo: 'video',
  Contenido: '',
  CodigoEjemplo: '',
  XPLeccion: 50,
  Preguntas: []
}

function fieldLabel(label) {
  return label.toUpperCase()
}

// Badge de estado visual
function StatusBadge({ value, trueLabel, falseLabel, trueColor, falseColor }) {
  const bg = value ? trueColor.bg : falseColor.bg
  const border = value ? trueColor.border : falseColor.border
  const text = value ? trueColor.text : falseColor.text
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '5px',
      padding: '4px 10px',
      borderRadius: '999px',
      fontSize: '12px',
      fontWeight: 600,
      background: bg,
      border: `1px solid ${border}`,
      color: text,
      whiteSpace: 'nowrap'
    }}>
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: text, display: 'inline-block', opacity: 0.8 }} />
      {value ? trueLabel : falseLabel}
    </span>
  )
}

const PUBLISHED_COLORS = {
  true:  { bg: 'rgba(25,118,210,0.10)', border: 'rgba(25,118,210,0.30)', text: '#1565c0' },
  false: { bg: 'rgba(120,120,120,0.10)', border: 'rgba(120,120,120,0.25)', text: '#555' }
}

const ACTIVE_COLORS = {
  true:  { bg: 'rgba(46,125,50,0.10)', border: 'rgba(46,125,50,0.30)', text: '#2e7d32' },
  false: { bg: 'rgba(198,40,40,0.08)', border: 'rgba(198,40,40,0.20)', text: '#c62828' }
}

function DeleteButton({ onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        padding: '8px 14px', borderRadius: '100px', cursor: 'pointer',
        fontFamily: 'inherit', fontWeight: 600, fontSize: '13px',
        border: '1.5px solid #e53935',
        background: hovered ? '#e53935' : 'rgba(229,57,53,0.08)',
        color: hovered ? '#fff' : '#e53935',
        transition: 'all 0.2s ease',
        transform: hovered ? 'translateY(-1px)' : 'none',
        boxShadow: hovered ? '0 4px 14px rgba(229,57,53,0.35)' : 'none'
      }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6l-1 14H6L5 6" />
        <path d="M10 11v6M14 11v6" />
        <path d="M9 6V4h6v2" />
      </svg>
      Eliminar
    </button>
  )
}


function EditButton({ onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        padding: '8px 14px', borderRadius: '100px', cursor: 'pointer',
        fontFamily: 'inherit', fontWeight: 600, fontSize: '13px',
        border: '1.5px solid var(--green-mid)',
        background: hovered ? 'rgba(46,125,50,0.12)' : 'rgba(46,125,50,0.06)',
        color: 'var(--green-mid)',
        transition: 'all 0.2s ease',
        transform: hovered ? 'translateY(-1px)' : 'none',
      }}
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
      Editar
    </button>
  )
}

function UserRow({ user, index, onEdit, onDelete }) {
  const [hovered, setHovered] = useState(false)
  return (
    <tr
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderBottom: '1px solid var(--border-light)',
        background: hovered ? 'rgba(46,125,50,0.04)' : index % 2 === 0 ? 'transparent' : 'rgba(0,0,0,0.015)',
        transition: 'background 0.15s ease'
      }}
    >
      <td style={{ padding: '13px 14px', fontSize: '13px', color: 'var(--text-muted)', fontWeight: 600 }}>#{user.UsuarioID}</td>
      <td style={{ padding: '13px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
            background: 'linear-gradient(135deg, var(--green-mid), var(--green-deep))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 700, fontSize: '14px'
          }}>
            {(user.NombreUsuario || '?')[0].toUpperCase()}
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '14px' }}>{user.NombreUsuario}</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{user.Nombre} {user.Apellido}</div>
          </div>
        </div>
      </td>
      <td style={{ padding: '13px 14px', fontSize: '13px', color: 'var(--text-muted)' }}>{user.CorreoElectronico}</td>
      <td style={{ padding: '13px 14px' }}>
        <StatusBadge
          value={!!user.Activo}
          trueLabel="Activo" falseLabel="Inactivo"
          trueColor={ACTIVE_COLORS.true} falseColor={ACTIVE_COLORS.false}
        />
      </td>
      <td style={{ padding: '13px 14px' }}>
        <StatusBadge
          value={!!user.EmailVerificado}
          trueLabel="Verificado" falseLabel="Sin verificar"
          trueColor={PUBLISHED_COLORS.true} falseColor={PUBLISHED_COLORS.false}
        />
      </td>
      <td style={{ padding: '13px 14px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <EditButton onClick={onEdit} />
          <DeleteButton onClick={onDelete} />
        </div>
      </td>
    </tr>
  )
}

export default function AdminPanel({ token }) {
  const [activeTab, setActiveTab] = useState('usuarios')
  const [users, setUsers] = useState([])
  const [courses, setCourses] = useState([])
  const [lessons, setLessons] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [userForm, setUserForm] = useState(initialUserForm)
  const [courseForm, setCourseForm] = useState(initialCourseForm)
  const [lessonForm, setLessonForm] = useState(initialLessonForm)
  const [editingUserId, setEditingUserId] = useState(null)
  const [editingCourseId, setEditingCourseId] = useState(null)
  const [editingLessonId, setEditingLessonId] = useState(null)
  const [success, setSuccess] = useState('')

  const headers = useMemo(() => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  }), [token])

  useEffect(() => {
    if (!token) return
    refreshData()
  }, [token])

  const refreshData = async () => {
    setLoading(true)
    setError('')
    try {
      const [usersRes, cursosRes, leccionesRes] = await Promise.all([
        fetch(`${API}/usuarios`, { headers }),
        fetch(`${API}/cursos/all`, { headers }),
        fetch(`${API}/lecciones`, { headers })
      ])

      if (!usersRes.ok) throw new Error('Error cargando usuarios')
      if (!cursosRes.ok) throw new Error('Error cargando cursos')
      if (!leccionesRes.ok) throw new Error('Error cargando lecciones')

      const usersData = await usersRes.json()
      const cursosData = await cursosRes.json()
      const leccionesData = await leccionesRes.json()

      setUsers(usersData)
      setCourses(cursosData)
      setLessons(leccionesData)
    } catch (err) {
      setError(err.message || 'No se pudo cargar la información')
    } finally {
      setLoading(false)
    }
  }

  const handleUserSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!userForm.NombreUsuario || !userForm.CorreoElectronico || (!editingUserId && !userForm.Contrasena)) {
      setError('Usuario, correo y contraseña son requeridos para crear usuario')
      return
    }

    try {
      const url = editingUserId ? `${API}/usuarios/${editingUserId}` : `${API}/usuarios`
      const method = editingUserId ? 'PUT' : 'POST'
      const body = editingUserId ? {
        Nombre: userForm.Nombre,
        Apellido: userForm.Apellido,
        NombreUsuario: userForm.NombreUsuario,
        CorreoElectronico: userForm.CorreoElectronico,
        Activo: userForm.Activo,
        EmailVerificado: userForm.EmailVerificado
      } : {
        Nombre: userForm.Nombre,
        Apellido: userForm.Apellido,
        NombreUsuario: userForm.NombreUsuario,
        CorreoElectronico: userForm.CorreoElectronico,
        Contrasena: userForm.Contrasena
      }

      const response = await fetch(url, { method, headers, body: JSON.stringify(body) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Error guardando usuario')

      setSuccess(editingUserId ? 'Usuario actualizado' : 'Usuario creado')
      setUserForm(initialUserForm)
      setEditingUserId(null)
      refreshData()
    } catch (err) {
      setError(err.message || 'Error guardando usuario')
    }
  }

  const handleCourseSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!courseForm.Titulo || !courseForm.InstructorID) {
      setError('Título e InstructorID son requeridos')
      return
    }

    try {
      const url = editingCourseId ? `${API}/cursos/${editingCourseId}` : `${API}/cursos`
      const method = editingCourseId ? 'PUT' : 'POST'
      const body = {
        Titulo: courseForm.Titulo,
        Descripcion: courseForm.Descripcion,
        InstructorID: Number(courseForm.InstructorID),
        NivelDificultad: courseForm.NivelDificultad,
        ImagenPortada: courseForm.ImagenPortada,
        Idioma: courseForm.Idioma,
        EstaPublicado: courseForm.EstaPublicado,
        Activo: courseForm.Activo,
        XPRecompensa: Number(courseForm.XPRecompensa)
      }

      const response = await fetch(url, { method, headers, body: JSON.stringify(body) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Error guardando curso')

      setSuccess(editingCourseId ? 'Curso actualizado' : 'Curso creado')
      setCourseForm(initialCourseForm)
      setEditingCourseId(null)
      refreshData()
    } catch (err) {
      setError(err.message || 'Error guardando curso')
    }
  }

  const startEditUser = (user) => {
    setEditingUserId(user.UsuarioID)
    setUserForm({
      Nombre: user.Nombre || '',
      Apellido: user.Apellido || '',
      NombreUsuario: user.NombreUsuario || '',
      CorreoElectronico: user.CorreoElectronico || '',
      Contrasena: '',
      Activo: !!user.Activo,
      EmailVerificado: !!user.EmailVerificado
    })
    setSuccess('')
    setError('')
  }

  const startEditCourse = (curso) => {
    setEditingCourseId(curso.CursoID)
    setCourseForm({
      Titulo: curso.Titulo || '',
      Descripcion: curso.Descripcion || '',
      InstructorID: curso.InstructorID ?? '',
      NivelDificultad: curso.NivelDificultad || 'principiante',
      ImagenPortada: curso.ImagenPortada || '',
      Idioma: curso.Idioma || 'Español',
      EstaPublicado: !!curso.EstaPublicado,
      Activo: !!curso.Activo,
      XPRecompensa: curso.XPRecompensa ?? 100
    })
    setSuccess('')
    setError('')
  }

  const deleteUser = async (id) => {
    if (!window.confirm('¿Eliminar usuario?')) return
    setError('')
    setSuccess('')
    try {
      const response = await fetch(`${API}/usuarios/${id}`, { method: 'DELETE', headers })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Error eliminando usuario')
      setSuccess('Usuario eliminado')
      refreshData()
    } catch (err) {
      setError(err.message || 'Error eliminando usuario')
    }
  }

  const deleteCourse = async (id) => {
    if (!window.confirm('¿Eliminar curso?')) return
    setError('')
    setSuccess('')
    try {
      const response = await fetch(`${API}/cursos/${id}`, { method: 'DELETE', headers })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Error eliminando curso')
      setSuccess('Curso eliminado')
      refreshData()
    } catch (err) {
      setError(err.message || 'Error eliminando curso')
    }
  }

  // Activa/desactiva el botón de ingreso al curso (campo Activo)
  const toggleCursoActivo = async (cursoId) => {
    setError('')
    setSuccess('')
    try {
      const response = await fetch(`${API}/cursos/${cursoId}/toggle-activo`, { method: 'PATCH', headers })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Error actualizando estado')
      setSuccess(`Curso ${data.Activo ? 'activado' : 'desactivado'} correctamente`)
      refreshData()
    } catch (err) {
      setError(err.message || 'Error actualizando estado')
    }
  }

  // Publica/despublica el curso (campo EstaPublicado)
  const toggleCursoPublicado = async (cursoId) => {
    setError('')
    setSuccess('')
    try {
      const response = await fetch(`${API}/cursos/${cursoId}/toggle-publicado`, { method: 'PATCH', headers })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Error actualizando visibilidad')
      setSuccess(`Curso ${data.EstaPublicado ? 'publicado' : 'despublicado'} correctamente`)
      refreshData()
    } catch (err) {
      setError(err.message || 'Error actualizando visibilidad')
    }
  }

  const resetUserForm = () => {
    setUserForm(initialUserForm)
    setEditingUserId(null)
    setError('')
    setSuccess('')
  }

  const resetCourseForm = () => {
    setCourseForm(initialCourseForm)
    setEditingCourseId(null)
    setError('')
    setSuccess('')
  }

  const handleLessonSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!lessonForm.CursoID || !lessonForm.Titulo || !lessonForm.Tipo) {
      setError('CursoID, Título y Tipo son requeridos')
      return
    }

    try {
      const url = editingLessonId ? `${API}/lecciones/${editingLessonId}` : `${API}/lecciones`
      const method = editingLessonId ? 'PUT' : 'POST'
      const body = {
        CursoID: Number(lessonForm.CursoID),
        Orden: lessonForm.Orden ? Number(lessonForm.Orden) : 1,
        Titulo: lessonForm.Titulo,
        Tipo: lessonForm.Tipo,
        Contenido: lessonForm.Contenido || null,
        CodigoEjemplo: lessonForm.CodigoEjemplo || null,
        XPLeccion: Number(lessonForm.XPLeccion) || 50,
        Preguntas: lessonForm.Preguntas.length > 0 ? lessonForm.Preguntas : null
      }

      const response = await fetch(url, { method, headers, body: JSON.stringify(body) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Error guardando lección')

      setSuccess(editingLessonId ? 'Lección actualizada' : 'Lección creada')
      setLessonForm(initialLessonForm)
      setEditingLessonId(null)
      refreshData()
    } catch (err) {
      setError(err.message || 'Error guardando lección')
    }
  }

  const startEditLesson = (lesson) => {
    setEditingLessonId(lesson.LeccionID)
    setLessonForm({
      CursoID: lesson.CursoID ?? '',
      Orden: lesson.Orden ?? '',
      Titulo: lesson.Titulo || '',
      Tipo: lesson.Tipo || 'video',
      Contenido: lesson.Contenido || '',
      CodigoEjemplo: lesson.CodigoEjemplo || '',
      XPLeccion: lesson.XPLeccion ?? 50,
      Preguntas: lesson.Preguntas || []
    })
    setSuccess('')
    setError('')
  }

  const deleteLesson = async (id) => {
    if (!window.confirm('¿Eliminar lección?')) return
    setError('')
    setSuccess('')
    try {
      const response = await fetch(`${API}/lecciones/${id}`, { method: 'DELETE', headers })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Error eliminando lección')
      setSuccess('Lección eliminada')
      refreshData()
    } catch (err) {
      setError(err.message || 'Error eliminando lección')
    }
  }

  const resetLessonForm = () => {
    setLessonForm(initialLessonForm)
    setEditingLessonId(null)
    setError('')
    setSuccess('')
  }

  const renderUsersTab = () => (
    <section>
      <div style={{ display: 'grid', gap: '26px' }}>
        <div className="card" style={{ padding: '26px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '22px' }}>Gestión de usuarios</h2>
              <p style={{ margin: '6px 0 0', color: 'var(--text-muted)' }}>Crea, edita o elimina usuarios desde aquí.</p>
            </div>
            <button onClick={resetUserForm} className="btn-ghost" style={{ padding: '10px 18px' }}>Nuevo usuario</button>
          </div>

          <div style={{ display: 'grid', gap: '14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div>
                <label>{fieldLabel('Nombre')}</label>
                <input className="form-input" value={userForm.Nombre} onChange={e => setUserForm(prev => ({ ...prev, Nombre: e.target.value }))} />
              </div>
              <div>
                <label>{fieldLabel('Apellido')}</label>
                <input className="form-input" value={userForm.Apellido} onChange={e => setUserForm(prev => ({ ...prev, Apellido: e.target.value }))} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div>
                <label>{fieldLabel('Usuario')}</label>
                <input className="form-input" value={userForm.NombreUsuario} onChange={e => setUserForm(prev => ({ ...prev, NombreUsuario: e.target.value }))} />
              </div>
              <div>
                <label>{fieldLabel('Correo electrónico')}</label>
                <input className="form-input" type="email" value={userForm.CorreoElectronico} onChange={e => setUserForm(prev => ({ ...prev, CorreoElectronico: e.target.value }))} />
              </div>
            </div>

            {!editingUserId && (
              <div>
                <label>{fieldLabel('Contraseña')}</label>
                <input className="form-input" type="password" value={userForm.Contrasena} onChange={e => setUserForm(prev => ({ ...prev, Contrasena: e.target.value }))} />
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', alignItems: 'center' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input type="checkbox" checked={userForm.Activo} onChange={e => setUserForm(prev => ({ ...prev, Activo: e.target.checked }))} />
                Activo
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input type="checkbox" checked={userForm.EmailVerificado} onChange={e => setUserForm(prev => ({ ...prev, EmailVerificado: e.target.checked }))} />
                Email verificado
              </label>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button onClick={handleUserSubmit} className="btn-primary" style={{ padding: '12px 20px' }}>
                {editingUserId ? 'Actualizar usuario' : 'Crear usuario'}
              </button>
              {editingUserId && (
                <button type="button" onClick={resetUserForm} className="btn-ghost" style={{ padding: '12px 20px' }}>
                  Cancelar edición
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '26px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
            <h3 style={{ margin: 0, fontSize: '20px' }}>Usuarios registrados</h3>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)', background: 'rgba(0,0,0,0.04)', padding: '4px 12px', borderRadius: '999px' }}>
              {users.length} usuario{users.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'rgba(0,0,0,0.03)' }}>
                  <th style={{ padding: '12px 14px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-muted)', textTransform: 'uppercase', textAlign: 'left' }}>ID</th>
                  <th style={{ padding: '12px 14px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-muted)', textTransform: 'uppercase', textAlign: 'left' }}>Usuario</th>
                  <th style={{ padding: '12px 14px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-muted)', textTransform: 'uppercase', textAlign: 'left' }}>Correo</th>
                  <th style={{ padding: '12px 14px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-muted)', textTransform: 'uppercase', textAlign: 'left' }}>Activo</th>
                  <th style={{ padding: '12px 14px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-muted)', textTransform: 'uppercase', textAlign: 'left' }}>Email verificado</th>
                  <th style={{ padding: '12px 14px', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: 'var(--text-muted)', textTransform: 'uppercase', textAlign: 'left' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, i) => (
                  <UserRow key={user.UsuarioID} user={user} index={i}
                    onEdit={() => startEditUser(user)}
                    onDelete={() => deleteUser(user.UsuarioID)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )

  const renderCoursesTab = () => (
    <section>
      <div style={{ display: 'grid', gap: '26px' }}>
        <div className="card" style={{ padding: '26px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '22px' }}>Gestión de cursos</h2>
              <p style={{ margin: '6px 0 0', color: 'var(--text-muted)' }}>Crea o actualiza cursos básicos sin lecciones.</p>
            </div>
            <button onClick={resetCourseForm} className="btn-ghost" style={{ padding: '10px 18px' }}>Nuevo curso</button>
          </div>

          {/* Leyenda de estados */}
          <div style={{
            display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center',
            marginBottom: '18px', padding: '12px 16px',
            background: 'rgba(0,0,0,0.03)', borderRadius: '10px',
            fontSize: '13px', color: 'var(--text-muted)'
          }}>
            <span style={{ fontWeight: 600 }}>Estados (clic para cambiar):</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <StatusBadge value={true} trueLabel="✓ Publicado" falseLabel="" trueColor={PUBLISHED_COLORS.true} falseColor={PUBLISHED_COLORS.false} />
              <span>Visible para estudiantes</span>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <StatusBadge value={true} trueLabel="✓ Activo" falseLabel="" trueColor={ACTIVE_COLORS.true} falseColor={ACTIVE_COLORS.false} />
              <span>Botón de ingreso habilitado</span>
            </span>
          </div>

          <div style={{ display: 'grid', gap: '14px' }}>
            <div>
              <label>{fieldLabel('Título')}</label>
              <input className="form-input" value={courseForm.Titulo} onChange={e => setCourseForm(prev => ({ ...prev, Titulo: e.target.value }))} />
            </div>

            <div>
              <label>{fieldLabel('Descripción')}</label>
              <textarea className="form-input" rows="4" value={courseForm.Descripcion} onChange={e => setCourseForm(prev => ({ ...prev, Descripcion: e.target.value }))} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div>
                <label>{fieldLabel('Instructor ID')}</label>
                <input className="form-input" type="number" value={courseForm.InstructorID} onChange={e => setCourseForm(prev => ({ ...prev, InstructorID: e.target.value }))} />
              </div>
              <div>
                <label>{fieldLabel('XP recompensa')}</label>
                <input className="form-input" type="number" value={courseForm.XPRecompensa} onChange={e => setCourseForm(prev => ({ ...prev, XPRecompensa: e.target.value }))} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div>
                <label>{fieldLabel('Nivel')}</label>
                <select className="form-input" value={courseForm.NivelDificultad} onChange={e => setCourseForm(prev => ({ ...prev, NivelDificultad: e.target.value }))}>
                  <option value="principiante">Principiante</option>
                  <option value="intermedio">Intermedio</option>
                  <option value="avanzado">Avanzado</option>
                </select>
              </div>
              <div>
                <label>{fieldLabel('Idioma')}</label>
                <input className="form-input" value={courseForm.Idioma} onChange={e => setCourseForm(prev => ({ ...prev, Idioma: e.target.value }))} />
              </div>
            </div>

            <div>
              <label>{fieldLabel('Imagen de portada')}</label>
              <input className="form-input" value={courseForm.ImagenPortada} onChange={e => setCourseForm(prev => ({ ...prev, ImagenPortada: e.target.value }))} placeholder="URL de imagen" />
            </div>

            {/* Checkboxes de estado con descripciones claras */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px',
              padding: '16px', background: 'rgba(0,0,0,0.02)', borderRadius: '10px',
              border: '1px solid var(--border-light)'
            }}>
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={courseForm.EstaPublicado}
                  onChange={e => setCourseForm(prev => ({ ...prev, EstaPublicado: e.target.checked }))}
                  style={{ marginTop: '2px' }}
                />
                <span>
                  <span style={{ display: 'block', fontWeight: 600 }}>Publicado</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Visible en el catálogo para estudiantes</span>
                </span>
              </label>
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={courseForm.Activo}
                  onChange={e => setCourseForm(prev => ({ ...prev, Activo: e.target.checked }))}
                  style={{ marginTop: '2px' }}
                />
                <span>
                  <span style={{ display: 'block', fontWeight: 600 }}>Activo</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Tiene lecciones y contenido disponible</span>
                </span>
              </label>
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button onClick={handleCourseSubmit} className="btn-primary" style={{ padding: '12px 20px' }}>
                {editingCourseId ? 'Actualizar curso' : 'Crear curso'}
              </button>
              {editingCourseId && (
                <button type="button" onClick={resetCourseForm} className="btn-ghost" style={{ padding: '12px 20px' }}>
                  Cancelar edición
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '26px' }}>
          <h3 style={{ marginTop: 0, fontSize: '20px' }}>Cursos</h3>
          <div style={{ overflowX: 'auto', marginTop: '18px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-light)' }}>
                  <th style={{ padding: '12px 10px' }}>ID</th>
                  <th style={{ padding: '12px 10px' }}>Título</th>
                  <th style={{ padding: '12px 10px' }}>Nivel</th>
                  <th style={{ padding: '12px 10px' }}>Publicado</th>
                  <th style={{ padding: '12px 10px' }}>Activo</th>
                  <th style={{ padding: '12px 10px' }}>Instructor</th>
                  <th style={{ padding: '12px 10px' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {courses.map(curso => (
                  <tr key={curso.CursoID} style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '12px 10px' }}>{curso.CursoID}</td>
                    <td style={{ padding: '12px 10px' }}>{curso.Titulo}</td>
                    <td style={{ padding: '12px 10px' }}>{curso.NivelDificultad}</td>
                    {/* Publicado: visible para estudiantes — click para alternar */}
                    <td style={{ padding: '12px 10px' }}>
                      <button
                        title={curso.EstaPublicado ? 'Clic para despublicar (ocultarlo de estudiantes)' : 'Clic para publicar (hacerlo visible)'}
                        onClick={() => toggleCursoPublicado(curso.CursoID)}
                        style={{
                          cursor: 'pointer', border: 'none', background: 'none', padding: 0,
                          outline: 'none',
                        }}
                      >
                        <StatusBadge
                          value={!!curso.EstaPublicado}
                          trueLabel="✓ Publicado"
                          falseLabel="✗ No publicado"
                          trueColor={PUBLISHED_COLORS.true}
                          falseColor={PUBLISHED_COLORS.false}
                        />
                      </button>
                    </td>
                    {/* Activo: habilita el botón de ingreso al curso — click para alternar */}
                    <td style={{ padding: '12px 10px' }}>
                      <button
                        title={curso.Activo ? 'Clic para desactivar (deshabilitar ingreso)' : 'Clic para activar (habilitar botón de ingreso)'}
                        onClick={() => toggleCursoActivo(curso.CursoID)}
                        style={{
                          cursor: 'pointer', border: 'none', background: 'none', padding: 0,
                          outline: 'none',
                        }}
                      >
                        <StatusBadge
                          value={!!curso.Activo}
                          trueLabel="✓ Activo"
                          falseLabel="✗ Inactivo"
                          trueColor={ACTIVE_COLORS.true}
                          falseColor={ACTIVE_COLORS.false}
                        />
                      </button>
                    </td>
                    <td style={{ padding: '12px 10px' }}>{curso.InstructorID}</td>
                    <td style={{ padding: '12px 10px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <EditButton onClick={() => startEditCourse(curso)} />
                      <DeleteButton onClick={() => deleteCourse(curso.CursoID)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )

  const renderLessonsTab = () => (
    <section>
      <div style={{ display: 'grid', gap: '26px' }}>
        <div className="card" style={{ padding: '26px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '22px' }}>Gestión de lecciones</h2>
              <p style={{ margin: '6px 0 0', color: 'var(--text-muted)' }}>Crea, edita o elimina lecciones de los cursos.</p>
            </div>
            <button onClick={resetLessonForm} className="btn-ghost" style={{ padding: '10px 18px' }}>Nueva lección</button>
          </div>

          <div style={{ display: 'grid', gap: '14px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div>
                <label>{fieldLabel('Curso ID')}</label>
                <input className="form-input" type="number" value={lessonForm.CursoID} onChange={e => setLessonForm(prev => ({ ...prev, CursoID: e.target.value }))} />
              </div>
              <div>
                <label>{fieldLabel('Orden')}</label>
                <input className="form-input" type="number" value={lessonForm.Orden} onChange={e => setLessonForm(prev => ({ ...prev, Orden: e.target.value }))} placeholder="Ej: 1, 2, 3..." />
              </div>
            </div>

            <div>
              <label>{fieldLabel('Título')}</label>
              <input className="form-input" value={lessonForm.Titulo} onChange={e => setLessonForm(prev => ({ ...prev, Titulo: e.target.value }))} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div>
                <label>{fieldLabel('Tipo')}</label>
                <select className="form-input" value={lessonForm.Tipo} onChange={e => setLessonForm(prev => ({ ...prev, Tipo: e.target.value }))}>
                  <option value="video">Video</option>
                  <option value="texto">Texto</option>
                  <option value="quiz">Quiz</option>
                  <option value="ejercicio">Ejercicio</option>
                </select>
              </div>
              <div>
                <label>{fieldLabel('XP Lección')}</label>
                <input className="form-input" type="number" value={lessonForm.XPLeccion} onChange={e => setLessonForm(prev => ({ ...prev, XPLeccion: e.target.value }))} />
              </div>
            </div>

            <div>
              <label>{fieldLabel('Contenido')}</label>
              <textarea className="form-input" rows="4" value={lessonForm.Contenido} onChange={e => setLessonForm(prev => ({ ...prev, Contenido: e.target.value }))} placeholder="Contenido principal de la lección..." />
            </div>

            <div>
              <label>{fieldLabel('Código Ejemplo')}</label>
              <textarea className="form-input" rows="4" value={lessonForm.CodigoEjemplo} onChange={e => setLessonForm(prev => ({ ...prev, CodigoEjemplo: e.target.value }))} placeholder="Código de ejemplo (opcional)..." />
            </div>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button onClick={handleLessonSubmit} className="btn-primary" style={{ padding: '12px 20px' }}>
                {editingLessonId ? 'Actualizar lección' : 'Crear lección'}
              </button>
              {editingLessonId && (
                <button type="button" onClick={resetLessonForm} className="btn-ghost" style={{ padding: '12px 20px' }}>
                  Cancelar edición
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="card" style={{ padding: '26px' }}>
          <h3 style={{ marginTop: 0, fontSize: '20px' }}>Lecciones</h3>
          <div style={{ overflowX: 'auto', marginTop: '18px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-light)' }}>
                  <th style={{ padding: '12px 10px' }}>ID</th>
                  <th style={{ padding: '12px 10px' }}>Título</th>
                  <th style={{ padding: '12px 10px' }}>Curso</th>
                  <th style={{ padding: '12px 10px' }}>Tipo</th>
                  <th style={{ padding: '12px 10px' }}>Orden</th>
                  <th style={{ padding: '12px 10px' }}>XP</th>
                  <th style={{ padding: '12px 10px' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {lessons.map(lesson => (
                  <tr key={lesson.LeccionID} style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '12px 10px' }}>{lesson.LeccionID}</td>
                    <td style={{ padding: '12px 10px' }}>{lesson.Titulo}</td>
                    <td style={{ padding: '12px 10px' }}>{lesson.CursoID}</td>
                    <td style={{ padding: '12px 10px' }}>
                      <span style={{
                        display: 'inline-block',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: 600,
                        background: 'rgba(0,0,0,0.05)',
                        color: 'var(--text-muted)'
                      }}>
                        {lesson.Tipo}
                      </span>
                    </td>
                    <td style={{ padding: '12px 10px' }}>{lesson.Orden}</td>
                    <td style={{ padding: '12px 10px' }}>{lesson.XPLeccion}</td>
                    <td style={{ padding: '12px 10px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <EditButton onClick={() => startEditLesson(lesson)} />
                      <DeleteButton onClick={() => deleteLesson(lesson.LeccionID)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {lessons.length === 0 && (
              <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-muted)' }}>
                <p>No hay lecciones registradas aún.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )

  return (
    <div style={{ flex: 1, minHeight: '100vh', background: 'var(--bg-surface)' }}>
      <div style={{ padding: '32px 48px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '32px' }}>Panel de administrador</h1>
            <p style={{ margin: '10px 0 0', color: 'var(--text-muted)' }}>Gestiona usuarios, cursos y lecciones desde un solo lugar.</p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button onClick={() => setActiveTab('usuarios')} className={activeTab === 'usuarios' ? 'btn-primary' : 'btn-ghost'} style={{ padding: '12px 20px' }}>Usuarios</button>
            <button onClick={() => setActiveTab('cursos')} className={activeTab === 'cursos' ? 'btn-primary' : 'btn-ghost'} style={{ padding: '12px 20px' }}>Cursos</button>
            <button onClick={() => setActiveTab('lecciones')} className={activeTab === 'lecciones' ? 'btn-primary' : 'btn-ghost'} style={{ padding: '12px 20px' }}>Lecciones</button>
          </div>
        </div>

        {(error || success) && (
          <div style={{ marginTop: '16px' }}>
            {error && <div style={{ background: 'rgba(198,40,40,0.08)', border: '1px solid rgba(198,40,40,0.2)', borderRadius: '12px', padding: '12px 16px', color: '#c62828' }}>⚠️ {error}</div>}
            {success && <div style={{ background: 'rgba(46,125,50,0.08)', border: '1px solid rgba(46,125,50,0.2)', borderRadius: '12px', padding: '12px 16px', color: 'var(--green-deep)' }}>✅ {success}</div>}
          </div>
        )}

        {loading ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
            <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: '40px' }}>⏳</div>
              <p>Cargando datos administrativos...</p>
            </div>
          </div>
        ) : (
          <div style={{ marginTop: '24px' }}>
            {activeTab === 'usuarios' && renderUsersTab()}
            {activeTab === 'cursos' && renderCoursesTab()}
            {activeTab === 'lecciones' && renderLessonsTab()}
          </div>
        )}
      </div>
    </div>
  )
}