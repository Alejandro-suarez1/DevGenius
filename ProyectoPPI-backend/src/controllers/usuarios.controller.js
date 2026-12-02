import bcrypt from 'bcrypt'
import sql from 'mssql'
import { getConnection } from '../config/db.js'

async function hasColumn(pool, tableName, columnName) {
    if (!pool) return false
    const result = await pool.request()
        .input('tableName', sql.NVarChar(128), tableName)
        .input('columnName', sql.NVarChar(128), columnName)
        .query(`
            SELECT COUNT(*) AS CountColumn
            FROM INFORMATION_SCHEMA.COLUMNS
            WHERE TABLE_NAME = @tableName AND COLUMN_NAME = @columnName
        `)
    return result.recordset[0]?.CountColumn > 0
}

async function getUsuarioSelectColumns(pool) {
    const includeRole = await hasColumn(pool, 'Usuarios', 'Rol')
    return includeRole
        ? 'UsuarioID, Nombre, Apellido, NombreUsuario, CorreoElectronico, Activo, EmailVerificado, Rol'
        : 'UsuarioID, Nombre, Apellido, NombreUsuario, CorreoElectronico, Activo, EmailVerificado'
}

function getAdminDefaults() {
    return {
        NombreUsuario: process.env.ADMIN_USERNAME || 'admin',
        CorreoElectronico: process.env.ADMIN_EMAIL || 'admin@admin.com',
        Contrasena: process.env.ADMIN_PASSWORD || 'Admin123!2026',
        Nombre: process.env.ADMIN_NOMBRE || 'Administrador',
        Apellido: process.env.ADMIN_APELLIDO || 'Sistema'
    }
}

export async function getUsuarios(req, res) {
    try {
        const pool = await getConnection()
        if (!pool) return res.status(503).json({ error: 'Base de datos no disponible' })
        const selectColumns = await getUsuarioSelectColumns(pool)
        const result = await pool.request().query(`
            SELECT ${selectColumns}
            FROM Usuarios
        `)
        res.json(result.recordset)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export async function getUsuarioById(req, res) {
    try {
        const pool = await getConnection()
        if (!pool) return res.status(503).json({ error: 'Base de datos no disponible' })
        const selectColumns = await getUsuarioSelectColumns(pool)
        const result = await pool.request()
            .input('id', sql.Int, req.params.id)
            .query(`
                SELECT ${selectColumns}
                FROM Usuarios
                WHERE UsuarioID = @id
            `)
        if (result.recordset.length === 0)
            return res.status(404).json({ error: 'Usuario no encontrado' })
        res.json(result.recordset[0])
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export async function createUsuario(req, res) {
    const { NombreUsuario, CorreoElectronico, Contrasena, Nombre, Apellido } = req.body

    if (!NombreUsuario || !CorreoElectronico || !Contrasena) {
        return res.status(400).json({ error: 'NombreUsuario, CorreoElectronico y Contrasena son requeridos' })
    }

    try {
        const passwordSalt = await bcrypt.genSalt(10)
        const passwordHash = await bcrypt.hash(Contrasena, passwordSalt)

        const pool = await getConnection()
        if (!pool) return res.status(503).json({ error: 'Base de datos no disponible' })
        const hasRoleColumn = await hasColumn(pool, 'Usuarios', 'Rol')

        const request = pool.request()
            .input('Nombre', sql.NVarChar(100), Nombre || '')
            .input('Apellido', sql.NVarChar(100), Apellido || '')
            .input('CorreoElectronico', sql.NVarChar(255), CorreoElectronico)
            .input('NombreUsuario', sql.NVarChar(100), NombreUsuario)
            .input('PasswordHash', sql.NVarChar(512), passwordHash)
            .input('PasswordSalt', sql.NVarChar(256), passwordSalt)
            .input('AceptaTerminos', sql.Bit, false)
            .input('Activo', sql.Bit, true)
            .input('EmailVerificado', sql.Bit, false)

        let query = `
                INSERT INTO Usuarios (Nombre, Apellido, CorreoElectronico, NombreUsuario, PasswordHash, PasswordSalt, AceptaTerminos, Activo, EmailVerificado)
                OUTPUT INSERTED.UsuarioID
                VALUES (@Nombre, @Apellido, @CorreoElectronico, @NombreUsuario, @PasswordHash, @PasswordSalt, @AceptaTerminos, @Activo, @EmailVerificado)
            `

        if (hasRoleColumn) {
            request.input('Rol', sql.NVarChar(50), 'user')
            query = `
                INSERT INTO Usuarios (Nombre, Apellido, CorreoElectronico, NombreUsuario, PasswordHash, PasswordSalt, AceptaTerminos, Activo, EmailVerificado, Rol)
                OUTPUT INSERTED.UsuarioID
                VALUES (@Nombre, @Apellido, @CorreoElectronico, @NombreUsuario, @PasswordHash, @PasswordSalt, @AceptaTerminos, @Activo, @EmailVerificado, @Rol)
            `
        }

        const result = await request.query(query)
        res.status(201).json({ message: 'Usuario creado', UsuarioID: result.recordset[0].UsuarioID })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export async function updateUsuario(req, res) {
    const { Nombre, Apellido, NombreUsuario, CorreoElectronico, Activo, EmailVerificado, Rol } = req.body
    try {
        const pool = await getConnection()
        if (!pool) return res.status(503).json({ error: 'Base de datos no disponible' })
        const hasRoleColumn = await hasColumn(pool, 'Usuarios', 'Rol')

        const request = pool.request()
            .input('id', sql.Int, req.params.id)
            .input('Nombre', sql.NVarChar(100), Nombre || '')
            .input('Apellido', sql.NVarChar(100), Apellido || '')
            .input('NombreUsuario', sql.NVarChar(100), NombreUsuario)
            .input('CorreoElectronico', sql.NVarChar(255), CorreoElectronico)
            .input('Activo', sql.Bit, Activo !== undefined ? Activo : true)
            .input('EmailVerificado', sql.Bit, EmailVerificado !== undefined ? EmailVerificado : false)

        let query = `
                UPDATE Usuarios
                SET Nombre = @Nombre,
                    Apellido = @Apellido,
                    NombreUsuario = @NombreUsuario,
                    CorreoElectronico = @CorreoElectronico,
                    Activo = @Activo,
                    EmailVerificado = @EmailVerificado
                WHERE UsuarioID = @id
            `

        if (hasRoleColumn && Rol !== undefined) {
            request.input('Rol', sql.NVarChar(50), Rol)
            query = `
                UPDATE Usuarios
                SET Nombre = @Nombre,
                    Apellido = @Apellido,
                    NombreUsuario = @NombreUsuario,
                    CorreoElectronico = @CorreoElectronico,
                    Activo = @Activo,
                    EmailVerificado = @EmailVerificado,
                    Rol = @Rol
                WHERE UsuarioID = @id
            `
        }

        await request.query(query)
        res.json({ message: 'Usuario actualizado' })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export async function deleteUsuario(req, res) {
    try {
        const pool = await getConnection()
        if (!pool) return res.status(503).json({ error: 'Base de datos no disponible' })
        await pool.request()
            .input('id', sql.Int, req.params.id)
            .query('DELETE FROM Usuarios WHERE UsuarioID = @id')
        res.json({ message: 'Usuario eliminado' })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export async function seedAdminUser() {
    try {
        const pool = await getConnection()
        if (!pool || typeof pool.request !== 'function') {
            console.error('No se pudo inicializar la conexión a la base de datos. No se creó el usuario administrador.')
            return
        }

        const admin = getAdminDefaults()

        const existing = await pool.request()
            .input('NombreUsuario', sql.NVarChar(100), admin.NombreUsuario)
            .input('CorreoElectronico', sql.NVarChar(255), admin.CorreoElectronico)
            .query(`
                SELECT UsuarioID
                FROM Usuarios
                WHERE NombreUsuario = @NombreUsuario OR CorreoElectronico = @CorreoElectronico
            `)

        if (existing.recordset.length > 0) {
            return
        }

        const passwordSalt = await bcrypt.genSalt(10)
        const passwordHash = await bcrypt.hash(admin.Contrasena, passwordSalt)

        const includeRole = await hasColumn(pool, 'Usuarios', 'Rol')
        const query = includeRole
            ? `INSERT INTO Usuarios (Nombre, Apellido, CorreoElectronico, NombreUsuario, PasswordHash, PasswordSalt, AceptaTerminos, Activo, EmailVerificado, Rol)
               VALUES (@Nombre, @Apellido, @CorreoElectronico, @NombreUsuario, @PasswordHash, @PasswordSalt, @AceptaTerminos, @Activo, @EmailVerificado, @Rol)`
            : `INSERT INTO Usuarios (Nombre, Apellido, CorreoElectronico, NombreUsuario, PasswordHash, PasswordSalt, AceptaTerminos, Activo, EmailVerificado)
               VALUES (@Nombre, @Apellido, @CorreoElectronico, @NombreUsuario, @PasswordHash, @PasswordSalt, @AceptaTerminos, @Activo, @EmailVerificado)`

        const request = pool.request()
            .input('Nombre', sql.NVarChar(100), admin.Nombre)
            .input('Apellido', sql.NVarChar(100), admin.Apellido)
            .input('CorreoElectronico', sql.NVarChar(255), admin.CorreoElectronico)
            .input('NombreUsuario', sql.NVarChar(100), admin.NombreUsuario)
            .input('PasswordHash', sql.NVarChar(512), passwordHash)
            .input('PasswordSalt', sql.NVarChar(256), passwordSalt)
            .input('AceptaTerminos', sql.Bit, false)
            .input('Activo', sql.Bit, true)
            .input('EmailVerificado', sql.Bit, true)

        if (includeRole) {
            request.input('Rol', sql.NVarChar(50), 'admin')
        }

        await request.query(query)
        console.log(`Usuario administrador creado: ${admin.NombreUsuario}`)
    } catch (error) {
        console.error('Error al crear usuario administrador:', error.message)
    }
}
