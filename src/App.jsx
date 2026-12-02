import "./App.css"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import { useState } from "react"

function App() {
  const [page, setPage] = useState("home")
  const [token, setToken] = useState(null)
  const [usuario, setUsuario] = useState(null)

  const handleLogin = (tok, usr) => {
    setToken(tok)
    setUsuario(usr)
    setPage("dashboard")
  }

  if (page === "login")
    return (
      <Login
        onLogin={handleLogin}
        onClose={() => setPage("home")}
        onRegister={() => setPage("register")}
      />
    )

  if (page === "register")
    return (
      <Register
        onRegisterSuccess={handleLogin}
        onClose={() => setPage("home")}
        onLogin={() => setPage("login")}
      />
    )

  if (page === "dashboard")
    return (
      <Dashboard
        token={token}
        usuario={usuario}
        onLogout={() => { setToken(null); setUsuario(null); setPage("home") }}
      />
    )

  return <Home onLoginClick={() => setPage("login")} />
}

export default App
