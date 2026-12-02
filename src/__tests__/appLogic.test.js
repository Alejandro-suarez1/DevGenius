import { describe, expect, it } from 'vitest'
import {
  normalizeDisplayName,
  validateLoginForm,
  validateRegisterForm,
  buildRegisterPayload,
  parseMarkdownLine,
  calculateQuizScore,
  getCourseCompletionPercent,
  getLessonActionLabel,
  getProgressSummary
} from '../utils/appLogic'

describe('appLogic', () => {
  it('normalizeDisplayName devuelve una cadena vacía cuando el usuario es nulo.', () => {
    expect(normalizeDisplayName(null)).toBe('')
  })

  it('normalizeDisplayName normaliza nombres con formato de correo electrónico y notación de puntos.', () => {
    const usuario = { Nombre: 'ana.perez@correo.com' }
    expect(normalizeDisplayName(usuario)).toBe('Ana')
  })

  it('validateLoginForm falla cuando el nombre de usuario o la contraseña están vacíos.', () => {
    expect(validateLoginForm({ NombreUsuario: '', Contrasena: '123456' })).toBe('Completa todos los campos')
    expect(validateLoginForm({ NombreUsuario: 'usuario', Contrasena: '' })).toBe('Completa todos los campos')
  })

  it('validateLoginForm acepta credenciales válidas.', () => {
    expect(validateLoginForm({ NombreUsuario: 'usuario', Contrasena: '123456' })).toBeNull()
  })

  it('validateRegisterForm falla cuando las contraseñas no coinciden.', () => {
    const form = {
      contrasena: 'abc12345',
      confirmarContrasena: 'xyz98765',
      aceptaTerminos: true
    }
    expect(validateRegisterForm(form)).toBe('Las contraseñas no coinciden')
  })

  it('validateRegisterForm falla cuando no se aceptan los términos y condiciones.', () => {
    const form = {
      contrasena: 'abc12345',
      confirmarContrasena: 'abc12345',
      aceptaTerminos: false
    }
    expect(validateRegisterForm(form)).toBe('Debes aceptar los términos y condiciones')
  })

  it('buildRegisterPayload mapea el formulario al esquema de la API', () => {
    const payload = buildRegisterPayload({
      nombre: 'Ana',
      apellido: 'Pérez',
      correo: 'ana@example.com',
      usuario: 'ana123',
      contrasena: 'secret123'
    })

    expect(payload).toEqual({
      Nombre: 'Ana',
      Apellido: 'Pérez',
      CorreoElectronico: 'ana@example.com',
      NombreUsuario: 'ana123',
      Contrasena: 'secret123'
    })
  })

  it('parseMarkdownLine convierte los tokens de negrita y código en un formato estructurado.', () => {
    const result = parseMarkdownLine('**HTML** y `div`')
    expect(result).toEqual([
      { type: 'strong', value: 'HTML' },
      { type: 'text', value: ' y ' },
      { type: 'code', value: 'div' }
    ])
  })

  it('La función calculateQuizScore calcula el número de respuestas correctas y la recompensa de XP.', () => {
    const preguntas = [
      { pregunta: 'p1', respuestaCorrecta: 1 },
      { pregunta: 'p2', respuestaCorrecta: 0 },
      { pregunta: 'p3', respuestaCorrecta: 2 }
    ]
    const respuestas = { p1: 1, p2: 1, p3: 2 }

    expect(calculateQuizScore(preguntas, respuestas, 120)).toEqual({
      correctas: 2,
      puntaje: 80,
      total: 3
    })
  })

  it('getCourseCompletionPercent calcula el porcentaje de finalización del curso.', () => {
    expect(getCourseCompletionPercent(3, 2)).toBe(67)
    expect(getCourseCompletionPercent(0, 0)).toBe(0)
  })

  it('getLessonActionLabel devuelve la etiqueta correcta según el estado de la lección.', () => {
    expect(getLessonActionLabel(0, true, 2)).toBe('Siguiente lección →')
    expect(getLessonActionLabel(1, false, 2)).toBe('Ir al Quiz Final →')
    expect(getLessonActionLabel(1, true, 2)).toBe('Completado ✓')
  })

  it('getProgressSummary devuelve un resumen compacto para el rastreador de curso', () => {
    expect(getProgressSummary(2, 5)).toEqual({ completed: 2, total: 5, percent: 40 })
  })
})
