export function normalizeDisplayName(usuario) {
  if (!usuario) return ''

  const source = usuario.Nombre || usuario.NombreUsuario || ''
  const firstPart = source.split('.')[0].split('@')[0].split(' ')[0]
  return firstPart ? firstPart.charAt(0).toUpperCase() + firstPart.slice(1).toLowerCase() : source
}

export function validateLoginForm(form) {
  if (!form.NombreUsuario || !form.Contrasena) return 'Completa todos los campos'
  return null
}

export function validateRegisterForm(form) {
  if (form.contrasena !== form.confirmarContrasena) return 'Las contraseñas no coinciden'
  if (!form.aceptaTerminos) return 'Debes aceptar los términos y condiciones'
  return null
}

export function buildRegisterPayload(form) {
  return {
    Nombre: form.nombre,
    Apellido: form.apellido,
    CorreoElectronico: form.correo,
    NombreUsuario: form.usuario,
    Contrasena: form.contrasena
  }
}

export function parseMarkdownLine(texto = '') {
  const parts = texto.split(/(\*\*[^*]+\*\*|`[^`]+`)/)

  return parts
    .filter(Boolean)
    .map((part) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return { type: 'strong', value: part.slice(2, -2) }
      }

      if (part.startsWith('`') && part.endsWith('`')) {
        return { type: 'code', value: part.slice(1, -1) }
      }

      return { type: 'text', value: part }
    })
}

export function calculateQuizScore(preguntas = [], respuestas = {}, xp = 0) {
  const total = preguntas.length
  const correctas = preguntas.filter((p) => respuestas[p.pregunta] === p.respuestaCorrecta).length
  const puntaje = total === 0 ? 0 : Math.round((correctas / total) * xp)

  return { correctas, puntaje, total }
}

export function getCourseCompletionPercent(total = 0, completadas = 0) {
  if (!total) return 0
  return Math.round((completadas / total) * 100)
}

export function getLessonActionLabel(index, isCompleted, totalLessons) {
  const esUltima = index === totalLessons - 1

  if (isCompleted && esUltima) return 'Completado ✓'
  if (esUltima) return 'Ir al Quiz Final →'
  return 'Siguiente lección →'
}

export function getProgressSummary(completed, total) {
  return {
    completed,
    total,
    percent: getCourseCompletionPercent(total, completed)
  }
}
