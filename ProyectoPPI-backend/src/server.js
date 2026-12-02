import express from 'express'
import cors from 'cors'
import { getConnection } from './config/db.js'
import dotenv from 'dotenv'
import usuariosRoutes from './routes/usuarios.routes.js'
import cursosRoutes from './routes/cursos.routes.js'
import leccionesRoutes from './routes/lecciones.routes.js'
import authRoutes from './routes/auth.routes.js'
import { seedAdminUser } from './controllers/usuarios.controller.js'

dotenv.config()
const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/auth', authRoutes)
app.use('/api/usuarios', usuariosRoutes)
app.use('/api/cursos', cursosRoutes)
app.use('/api/lecciones', leccionesRoutes)

app.listen(PORT, async () => {
    await getConnection()
    await seedAdminUser()
    console.log(`Conectado al puerto ${PORT}`)
})
