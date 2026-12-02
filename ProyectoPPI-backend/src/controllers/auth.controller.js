import bcrypt from 'bcrypt'
import crypto from 'crypto'
import sql from 'mssql'
import { getConnection } from '../config/db.js'
import { generateToken } from '../middlewares/auth.middleware.js'

function isBcryptHash(hash) {
  return typeof hash === 'string' && hash.startsWith('$2')
}

async function hasColumn(pool, tableName, columnName) {
  if (!pool) return false
  
  const result = await pool.request()
    .input('tableName', sql.NVarChar(128), tableName)
    .input('columnName', sql.NVarChar(128), columnName)
    .query(
      `SELECT COUNT(*) AS CountColumn
       FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_NAME = @tableName AND COLUMN_NAME = @columnName`
    )
  return result.recordset[0]?.CountColumn > 0
}

function isAdminUser(user) {
  const adminUsername = process.env.ADMIN_USERNAME || 'admin'
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@admin.com'
  return user?.NombreUsuario === adminUsername || user?.CorreoElectronico === adminEmail
}

export async function login(req, res) {
  const { NombreUsuario, Contrasena } = req.body

  if (!NombreUsuario || !Contrasena) {
    return res.status(400).json({ error: 'NombreUsuario y Contrasena son requeridos' })
  }

  try {
    const pool = await getConnection()
    if (!pool) {
      return res.status(503).json({ error: 'Base de datos no disponible. Intente más tarde.' })
    }
    const includeRole = await hasColumn(pool, 'Usuarios', 'Rol')

    const selectColumns = includeRole
      ? `UsuarioID, NombreUsuario, CorreoElectronico, PasswordHash, PasswordSalt, Activo, EmailVerificado, Rol`
      : `UsuarioID, NombreUsuario, CorreoElectronico, PasswordHash, PasswordSalt, Activo, EmailVerificado`

    const result = await pool.request()
      .input('NombreUsuario', sql.NVarChar(100), NombreUsuario)
      .query(`
        SELECT ${selectColumns}
        FROM Usuarios
        WHERE NombreUsuario = @NombreUsuario OR CorreoElectronico = @NombreUsuario
      `)

    if (result.recordset.length === 0) {
      return res.status(401).json({ error: 'Usuario o contraseña inválidos' })
    }

    const user = result.recordset[0]

    if (!user.Activo) {
      return res.status(403).json({ error: 'Usuario inactivo' })
    }

    let passwordMatch = false
    const { PasswordHash, PasswordSalt } = user

    if (isBcryptHash(PasswordHash)) {
      passwordMatch = await bcrypt.compare(Contrasena, PasswordHash)
    } else {
      const hashFromSalt = crypto.createHash('sha512').update(`${PasswordSalt || ''}${Contrasena}`).digest('hex')
      const hashFromSaltAlt = crypto.createHash('sha512').update(`${Contrasena}${PasswordSalt || ''}`).digest('hex')
      passwordMatch = hashFromSalt === PasswordHash || hashFromSaltAlt === PasswordHash
    }

    if (!passwordMatch) {
      return res.status(401).json({ error: 'Usuario o contraseña inválidos' })
    }

    const Rol = user.Rol || (isAdminUser(user) ? 'admin' : 'user')

    // Generar token JWT
    const token = generateToken({
      UsuarioID: user.UsuarioID,
      NombreUsuario: user.NombreUsuario,
      CorreoElectronico: user.CorreoElectronico,
      Rol
    })

    res.json({
      message: 'Login correcto',
      token: token,
      usuario: {
        UsuarioID: user.UsuarioID,
        NombreUsuario: user.NombreUsuario,
        CorreoElectronico: user.CorreoElectronico,
        Activo: user.Activo,
        EmailVerificado: user.EmailVerificado,
        Rol
      },
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
