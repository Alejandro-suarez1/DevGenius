import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import axios from 'axios'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import Login from '../pages/Login'
import Register from '../pages/Register'
import Cursos from '../pages/Cursos'
import Dashboard from '../pages/Dashboard'
import Home from '../pages/Home'

vi.mock('axios', () => ({
  default: {
    post: vi.fn()
  }
}))

describe('frontend component flows', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    global.fetch = vi.fn(() => Promise.resolve({
      json: async () => []
    }))
  })

  it('Home renders the public landing CTA with custom values', () => {
    const onLoginClick = vi.fn()
    render(<Home onLoginClick={onLoginClick} />)

    expect(screen.getByText('Acceder')).toBeInTheDocument()
    fireEvent.click(screen.getByText('Acceder'))
    expect(onLoginClick).toHaveBeenCalledTimes(1)
  })

  it('Login shows validation error when fields are empty', async () => {
    const onLogin = vi.fn()
    render(<Login onLogin={onLogin} onClose={vi.fn()} onRegister={vi.fn()} />)

    fireEvent.click(screen.getByRole('button', { name: /ingresar/i }))

    await waitFor(() => {
      expect(screen.getByText('⚠️ Completa todos los campos')).toBeInTheDocument()
    })

    expect(onLogin).not.toHaveBeenCalled()
  })

  it('Login calls onLogin when credentials are valid', async () => {
    const onLogin = vi.fn()
    global.fetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        token: 'abc123',
        usuario: { Nombre: 'Ana', NombreUsuario: 'ana' }
      })
    })

    render(<Login onLogin={onLogin} onClose={vi.fn()} onRegister={vi.fn()} />)

    fireEvent.change(screen.getByPlaceholderText('tucorreo@email.com'), { target: { value: 'ana' } })
    fireEvent.change(screen.getByPlaceholderText('••••••••'), { target: { value: 'secret123' } })
    fireEvent.click(screen.getByRole('button', { name: /ingresar/i }))

    await waitFor(() => {
      expect(onLogin).toHaveBeenCalledWith('abc123', { Nombre: 'Ana', NombreUsuario: 'ana' })
    })
  })

  it('Register shows validation error when passwords do not match', async () => {
    const onRegisterSuccess = vi.fn()
    render(<Register onRegisterSuccess={onRegisterSuccess} onClose={vi.fn()} onLogin={vi.fn()} />)

    fireEvent.change(screen.getByPlaceholderText('Juan'), { target: { value: 'Ana' } })
    fireEvent.change(screen.getByPlaceholderText('Pérez'), { target: { value: 'Pérez' } })
    fireEvent.change(screen.getByPlaceholderText('tucorreo@email.com'), { target: { value: 'ana@example.com' } })
    fireEvent.change(screen.getByPlaceholderText('juanperez123'), { target: { value: 'ana123' } })
    fireEvent.change(screen.getByPlaceholderText('Mínimo 8 caracteres'), { target: { value: 'abc12345' } })
    fireEvent.change(screen.getByPlaceholderText('Repite tu contraseña'), { target: { value: 'xyz98765' } })
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.click(screen.getByRole('button', { name: /crear cuenta/i }))

    await waitFor(() => {
      expect(screen.getByText('Las contraseñas no coinciden')).toBeInTheDocument()
    })

    expect(onRegisterSuccess).not.toHaveBeenCalled()
  })

  it('Register submits valid data and calls the success callback', async () => {
    const onRegisterSuccess = vi.fn()
    axios.post.mockResolvedValue({ status: 201 })

    render(<Register onRegisterSuccess={onRegisterSuccess} onClose={vi.fn()} onLogin={vi.fn()} />)

    fireEvent.change(screen.getByPlaceholderText('Juan'), { target: { value: 'Ana' } })
    fireEvent.change(screen.getByPlaceholderText('Pérez'), { target: { value: 'Pérez' } })
    fireEvent.change(screen.getByPlaceholderText('tucorreo@email.com'), { target: { value: 'ana@example.com' } })
    fireEvent.change(screen.getByPlaceholderText('juanperez123'), { target: { value: 'ana123' } })
    fireEvent.change(screen.getByPlaceholderText('Mínimo 8 caracteres'), { target: { value: 'abc12345' } })
    fireEvent.change(screen.getByPlaceholderText('Repite tu contraseña'), { target: { value: 'abc12345' } })
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.click(screen.getByRole('button', { name: /crear cuenta/i }))

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith('http://localhost:4000/api/usuarios', {
        Nombre: 'Ana',
        Apellido: 'Pérez',
        CorreoElectronico: 'ana@example.com',
        NombreUsuario: 'ana123',
        Contrasena: 'abc12345'
      })
      expect(onRegisterSuccess).toHaveBeenCalledTimes(1)
    })
  })

  it('Cursos shows the available and unavailable states with different data', async () => {
    const onVerCurso = vi.fn()
    global.fetch.mockResolvedValue({
      json: async () => [
        { CursoID: 1, Titulo: 'HTML', Descripcion: 'Curso inicial', NivelDificultad: 'principiante', XPRecompensa: 100, Activo: true },
        { CursoID: 2, Titulo: 'CSS', Descripcion: 'Curso avanzado', NivelDificultad: 'avanzado', XPRecompensa: 200, Activo: false }
      ]
    })

    render(<Cursos token="token-123" onVerCurso={onVerCurso} />)

    await waitFor(() => {
      expect(screen.getByText('HTML')).toBeInTheDocument()
      expect(screen.getByText('CSS')).toBeInTheDocument()
    })

    fireEvent.click(screen.getByRole('button', { name: /ir al curso/i }))
    expect(onVerCurso).toHaveBeenCalledWith(expect.objectContaining({ Titulo: 'HTML' }))

    expect(screen.getAllByText(/próximamente/i).length).toBeGreaterThan(0)
  })

  it('Dashboard displays a normalized user name from different input values', async () => {
    global.fetch.mockResolvedValue({
      json: async () => []
    })

    render(
      <Dashboard
        token="token-123"
        usuario={{ Nombre: 'ana.perez@correo.com', NombreUsuario: 'anaperez', Rol: 'usuario' }}
        onLogout={vi.fn()}
      />
    )

    await waitFor(() => {
      expect(screen.getByText(/bienvenido, ana/i)).toBeInTheDocument()
      expect(screen.getByText('anaperez')).toBeInTheDocument()
    })
  })

  it('Dashboard shows the admin button when user role is admin', async () => {
    global.fetch.mockResolvedValue({ json: async () => [] })

    render(
      <Dashboard
        token="token-123"
        usuario={{ Nombre: 'admin@correo.com', NombreUsuario: 'admin', Rol: 'admin' }}
        onLogout={vi.fn()}
      />
    )

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /panel admin/i })).toBeInTheDocument()
    })
  })
})
