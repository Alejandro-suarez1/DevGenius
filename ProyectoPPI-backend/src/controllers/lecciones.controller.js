import sql from 'mssql'
import { getConnection } from '../config/db.js'

export async function getLecciones(req, res) {
    try {
        const pool = await getConnection()
        if (!pool) {
            return res.status(503).json({ error: 'Base de datos no disponible' })
        }

        const result = await pool.request().query(`
            SELECT LeccionID, CursoID, Orden, Titulo, Tipo, Contenido, CodigoEjemplo, XPLeccion, FechaCreacion, Preguntas
            FROM Lecciones
            ORDER BY CursoID, ISNULL(Orden, LeccionID)
        `)

        const lecciones = result.recordset.map(lec => ({
            ...lec,
            Preguntas: lec.Preguntas ? JSON.parse(lec.Preguntas) : null
        }))

        res.json(lecciones)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export async function getLeccionById(req, res) {
    try {
        const pool = await getConnection()
        if (!pool) {
            return res.status(503).json({ error: 'Base de datos no disponible' })
        }

        const result = await pool.request()
            .input('id', sql.Int, req.params.id)
            .query(`
                SELECT LeccionID, CursoID, Orden, Titulo, Tipo, Contenido, CodigoEjemplo, XPLeccion, FechaCreacion, Preguntas
                FROM Lecciones
                WHERE LeccionID = @id
            `)

        if (result.recordset.length === 0) {
            return res.status(404).json({ error: 'Lección no encontrada' })
        }

        const leccion = result.recordset[0]
        leccion.Preguntas = leccion.Preguntas ? JSON.parse(leccion.Preguntas) : null

        res.json(leccion)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export async function createLeccion(req, res) {
    const { CursoID, Orden, Titulo, Tipo, Contenido, CodigoEjemplo, XPLeccion, Preguntas } = req.body

    if (!CursoID || !Titulo || !Tipo) {
        return res.status(400).json({ error: 'CursoID, Titulo y Tipo son requeridos' })
    }

    try {
        const pool = await getConnection()
        if (!pool) {
            return res.status(503).json({ error: 'Base de datos no disponible' })
        }

        // Verificar que el curso existe
        const cursoCheck = await pool.request()
            .input('cursoId', sql.Int, CursoID)
            .query('SELECT CursoID FROM Cursos WHERE CursoID = @cursoId')

        if (cursoCheck.recordset.length === 0) {
            return res.status(404).json({ error: 'El curso especificado no existe' })
        }

        const fechaCreacion = new Date()
        const preguntasJson = Preguntas ? JSON.stringify(Preguntas) : null

        const result = await pool.request()
            .input('CursoID', sql.Int, CursoID)
            .input('Orden', sql.Int, Orden || 1)
            .input('Titulo', sql.NVarChar(255), Titulo)
            .input('Tipo', sql.NVarChar(100), Tipo)
            .input('Contenido', sql.NVarChar(sql.MAX), Contenido || null)
            .input('CodigoEjemplo', sql.NVarChar(sql.MAX), CodigoEjemplo || null)
            .input('XPLeccion', sql.Int, XPLeccion || 50)
            .input('FechaCreacion', sql.DateTime, fechaCreacion)
            .input('Preguntas', sql.NVarChar(sql.MAX), preguntasJson)
            .query(`
                INSERT INTO Lecciones (CursoID, Orden, Titulo, Tipo, Contenido, CodigoEjemplo, XPLeccion, FechaCreacion, Preguntas)
                OUTPUT INSERTED.LeccionID
                VALUES (@CursoID, @Orden, @Titulo, @Tipo, @Contenido, @CodigoEjemplo, @XPLeccion, @FechaCreacion, @Preguntas)
            `)

        res.status(201).json({ 
            message: 'Lección creada', 
            LeccionID: result.recordset[0].LeccionID 
        })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export async function updateLeccion(req, res) {
    const leccionId = parseInt(req.params.id, 10)
    const { CursoID, Orden, Titulo, Tipo, Contenido, CodigoEjemplo, XPLeccion, Preguntas } = req.body

    if (!Titulo || !Tipo) {
        return res.status(400).json({ error: 'Titulo y Tipo son requeridos' })
    }

    try {
        const pool = await getConnection()
        if (!pool) {
            return res.status(503).json({ error: 'Base de datos no disponible' })
        }

        // Verificar que la lección existe
        const leccionCheck = await pool.request()
            .input('id', sql.Int, leccionId)
            .query('SELECT LeccionID FROM Lecciones WHERE LeccionID = @id')

        if (leccionCheck.recordset.length === 0) {
            return res.status(404).json({ error: 'Lección no encontrada' })
        }

        // Si se actualiza el CursoID, verificar que el curso existe
        if (CursoID) {
            const cursoCheck = await pool.request()
                .input('cursoId', sql.Int, CursoID)
                .query('SELECT CursoID FROM Cursos WHERE CursoID = @cursoId')

            if (cursoCheck.recordset.length === 0) {
                return res.status(404).json({ error: 'El curso especificado no existe' })
            }
        }

        const preguntasJson = Preguntas ? JSON.stringify(Preguntas) : null

        const request = pool.request()
            .input('id', sql.Int, leccionId)
            .input('Titulo', sql.NVarChar(255), Titulo)
            .input('Tipo', sql.NVarChar(100), Tipo)
            .input('Contenido', sql.NVarChar(sql.MAX), Contenido || null)
            .input('CodigoEjemplo', sql.NVarChar(sql.MAX), CodigoEjemplo || null)
            .input('XPLeccion', sql.Int, XPLeccion || 50)
            .input('Preguntas', sql.NVarChar(sql.MAX), preguntasJson)

        let query = `
            UPDATE Lecciones
            SET Titulo = @Titulo,
                Tipo = @Tipo,
                Contenido = @Contenido,
                CodigoEjemplo = @CodigoEjemplo,
                XPLeccion = @XPLeccion,
                Preguntas = @Preguntas
        `

        if (CursoID) {
            request.input('CursoID', sql.Int, CursoID)
            query += `, CursoID = @CursoID`
        }

        if (Orden !== undefined) {
            request.input('Orden', sql.Int, Orden)
            query += `, Orden = @Orden`
        }

        query += ` WHERE LeccionID = @id`

        await request.query(query)
        res.json({ message: 'Lección actualizada' })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export async function deleteLeccion(req, res) {
    const leccionId = parseInt(req.params.id, 10)

    try {
        const pool = await getConnection()
        if (!pool) {
            return res.status(503).json({ error: 'Base de datos no disponible' })
        }

        const result = await pool.request()
            .input('id', sql.Int, leccionId)
            .query('DELETE FROM Lecciones WHERE LeccionID = @id')

        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ error: 'Lección no encontrada' })
        }

        res.json({ message: 'Lección eliminada' })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}
