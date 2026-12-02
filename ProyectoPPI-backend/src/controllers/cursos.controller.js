import sql from 'mssql'
import { getConnection } from '../config/db.js'

// GET /api/cursos
// Devuelve cursos visibles para estudiantes: EstaPublicado = 1
// El campo Activo indica si el botón de ingreso está habilitado
export async function getCursos(req, res) {
    try {
        const pool = await getConnection()
        if (!pool) return res.status(503).json({ error: 'Base de datos no disponible' })
        const result = await pool.request().query(`
            SELECT CursoID, Titulo, Descripcion, NivelDificultad, ImagenPortada, Idioma,
                   EstaPublicado, Activo, FechaCreacion, FechaPublicacion, XPRecompensa, InstructorID
            FROM Cursos
            WHERE EstaPublicado = 1
            ORDER BY FechaCreacion DESC
        `)
        res.json(result.recordset)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// GET /api/admin/cursos — todos los cursos sin filtrar (solo admin)
export async function getAllCursos(req, res) {
    try {
        const pool = await getConnection()
        if (!pool) return res.status(503).json({ error: 'Base de datos no disponible' })
        const result = await pool.request().query(`
            SELECT CursoID, Titulo, Descripcion, NivelDificultad, ImagenPortada, Idioma,
                   EstaPublicado, Activo, FechaCreacion, FechaPublicacion, XPRecompensa, InstructorID
            FROM Cursos
            ORDER BY FechaCreacion DESC
        `)
        res.json(result.recordset)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export async function getCursoById(req, res) {
    try {
        const pool = await getConnection()
        if (!pool) return res.status(503).json({ error: 'Base de datos no disponible' })
        const result = await pool.request()
            .input('id', sql.Int, req.params.id)
            .query(`
                SELECT CursoID, Titulo, Descripcion, NivelDificultad, ImagenPortada, Idioma,
                       EstaPublicado, Activo, FechaCreacion, FechaPublicacion, XPRecompensa, InstructorID
                FROM Cursos
                WHERE CursoID = @id
            `)
        if (result.recordset.length === 0)
            return res.status(404).json({ error: 'Curso no encontrado' })
        res.json(result.recordset[0])
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export async function getLeccionesByCurso(req, res) {
    try {
        const pool = await getConnection()
        if (!pool) return res.status(503).json({ error: 'Base de datos no disponible' })
        const cursoId = req.params.id

        const cursoResult = await pool.request()
            .input('id', sql.Int, cursoId)
            .query(`
                SELECT CursoID, Titulo, Descripcion, NivelDificultad, ImagenPortada, Idioma,
                       EstaPublicado, Activo, FechaCreacion, FechaPublicacion, XPRecompensa, InstructorID
                FROM Cursos
                WHERE CursoID = @id
            `)
        if (cursoResult.recordset.length === 0)
            return res.status(404).json({ error: 'Curso no encontrado' })

        const curso = cursoResult.recordset[0]

        // Solo se puede acceder al contenido si el curso está activo
        if (!curso.Activo) {
            return res.status(403).json({ error: 'Este curso no está disponible actualmente' })
        }

        const leccionesResult = await pool.request()
            .input('cursoId', sql.Int, cursoId)
            .query(`
                SELECT LeccionID, CursoID, Orden, Titulo, Tipo, Contenido, CodigoEjemplo, XPLeccion, FechaCreacion, Preguntas
                FROM Lecciones
                WHERE CursoID = @cursoId
                ORDER BY Orden
            `)

        const lecciones = leccionesResult.recordset.map(lec => ({
            ...lec,
            Preguntas: lec.Preguntas ? JSON.parse(lec.Preguntas) : null
        }))

        res.json({
            curso,
            lecciones
        })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export async function createCurso(req, res) {
    const { Titulo, Descripcion, InstructorID, NivelDificultad,
            ImagenPortada, Idioma, EstaPublicado, Activo, XPRecompensa } = req.body

    if (!Titulo || !InstructorID) {
        return res.status(400).json({ error: 'Titulo e InstructorID son requeridos' })
    }

    try {
        const pool = await getConnection()
        if (!pool) return res.status(503).json({ error: 'Base de datos no disponible' })
        const fechaCreacion = new Date()
        const fechaPublicacion = EstaPublicado ? new Date() : null

        const result = await pool.request()
            .input('Titulo', sql.NVarChar(255), Titulo)
            .input('Descripcion', sql.NVarChar(sql.MAX), Descripcion || null)
            .input('NivelDificultad', sql.NVarChar(50), NivelDificultad || 'principiante')
            .input('ImagenPortada', sql.NVarChar(500), ImagenPortada || null)
            .input('Idioma', sql.NVarChar(100), Idioma || 'Español')
            .input('EstaPublicado', sql.Bit, EstaPublicado !== undefined ? EstaPublicado : false)
            .input('Activo', sql.Bit, Activo !== undefined ? Activo : false)
            .input('FechaCreacion', sql.DateTime, fechaCreacion)
            .input('FechaPublicacion', sql.DateTime, fechaPublicacion)
            .input('XPRecompensa', sql.Int, XPRecompensa || 100)
            .input('InstructorID', sql.Int, InstructorID)
            .query(`
                INSERT INTO Cursos (Titulo, Descripcion, NivelDificultad, ImagenPortada, Idioma, EstaPublicado, Activo, FechaCreacion, FechaPublicacion, XPRecompensa, InstructorID)
                OUTPUT INSERTED.CursoID
                VALUES (@Titulo, @Descripcion, @NivelDificultad, @ImagenPortada, @Idioma, @EstaPublicado, @Activo, @FechaCreacion, @FechaPublicacion, @XPRecompensa, @InstructorID)
            `)

        res.status(201).json({ message: 'Curso creado', CursoID: result.recordset[0].CursoID })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export async function updateCurso(req, res) {
    const cursoId = parseInt(req.params.id, 10)
    const { Titulo, Descripcion, InstructorID, NivelDificultad,
            ImagenPortada, Idioma, EstaPublicado, Activo, XPRecompensa } = req.body

    try {
        const pool = await getConnection()
        if (!pool) return res.status(503).json({ error: 'Base de datos no disponible' })

        // FechaPublicacion: se registra la primera vez que se publica
        // Si se despublica (EstaPublicado=false), se mantiene la fecha anterior
        let fechaPublicacion = null
        if (EstaPublicado) {
            const cursoActual = await pool.request()
                .input('id', sql.Int, cursoId)
                .query('SELECT FechaPublicacion FROM Cursos WHERE CursoID = @id')
            fechaPublicacion = cursoActual.recordset[0]?.FechaPublicacion || new Date()
        }

        const result = await pool.request()
            .input('id', sql.Int, cursoId)
            .input('Titulo', sql.NVarChar(255), Titulo)
            .input('Descripcion', sql.NVarChar(sql.MAX), Descripcion)
            .input('NivelDificultad', sql.NVarChar(50), NivelDificultad)
            .input('ImagenPortada', sql.NVarChar(500), ImagenPortada)
            .input('Idioma', sql.NVarChar(100), Idioma)
            .input('EstaPublicado', sql.Bit, EstaPublicado !== undefined ? EstaPublicado : false)
            .input('Activo', sql.Bit, Activo !== undefined ? Activo : false)
            .input('FechaPublicacion', sql.DateTime, fechaPublicacion)
            .input('XPRecompensa', sql.Int, XPRecompensa)
            .input('InstructorID', sql.Int, InstructorID)
            .query(`
                UPDATE Cursos
                SET Titulo = COALESCE(@Titulo, Titulo),
                    Descripcion = COALESCE(@Descripcion, Descripcion),
                    NivelDificultad = COALESCE(@NivelDificultad, NivelDificultad),
                    ImagenPortada = COALESCE(@ImagenPortada, ImagenPortada),
                    Idioma = COALESCE(@Idioma, Idioma),
                    EstaPublicado = @EstaPublicado,
                    Activo = @Activo,
                    FechaPublicacion = CASE WHEN @EstaPublicado = 1 THEN @FechaPublicacion ELSE FechaPublicacion END,
                    XPRecompensa = COALESCE(@XPRecompensa, XPRecompensa),
                    InstructorID = COALESCE(@InstructorID, InstructorID)
                WHERE CursoID = @id
            `)

        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ error: 'Curso no encontrado' })
        }

        res.json({ message: 'Curso actualizado' })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// PATCH /api/cursos/:id/toggle-activo — activa/desactiva el botón de ingreso
export async function toggleActivo(req, res) {
    const cursoId = parseInt(req.params.id, 10)
    try {
        const pool = await getConnection()
        if (!pool) return res.status(503).json({ error: 'Base de datos no disponible' })

        const result = await pool.request()
            .input('id', sql.Int, cursoId)
            .query(`
                UPDATE Cursos
                SET Activo = CASE WHEN Activo = 1 THEN 0 ELSE 1 END
                OUTPUT INSERTED.Activo
                WHERE CursoID = @id
            `)

        if (result.rowsAffected[0] === 0)
            return res.status(404).json({ error: 'Curso no encontrado' })

        res.json({ message: 'Estado actualizado', Activo: result.recordset[0].Activo })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

// PATCH /api/cursos/:id/toggle-publicado — publica/despublica el curso
export async function togglePublicado(req, res) {
    const cursoId = parseInt(req.params.id, 10)
    try {
        const pool = await getConnection()
        if (!pool) return res.status(503).json({ error: 'Base de datos no disponible' })

        // Si se va a publicar, registrar la fecha
        const cursoActual = await pool.request()
            .input('id', sql.Int, cursoId)
            .query('SELECT EstaPublicado, FechaPublicacion FROM Cursos WHERE CursoID = @id')

        if (cursoActual.recordset.length === 0)
            return res.status(404).json({ error: 'Curso no encontrado' })

        const estaPublicado = cursoActual.recordset[0].EstaPublicado
        const fechaPublicacion = !estaPublicado
            ? (cursoActual.recordset[0].FechaPublicacion || new Date())
            : cursoActual.recordset[0].FechaPublicacion

        const result = await pool.request()
            .input('id', sql.Int, cursoId)
            .input('FechaPublicacion', sql.DateTime, fechaPublicacion)
            .query(`
                UPDATE Cursos
                SET EstaPublicado = CASE WHEN EstaPublicado = 1 THEN 0 ELSE 1 END,
                    FechaPublicacion = CASE WHEN EstaPublicado = 0 THEN @FechaPublicacion ELSE FechaPublicacion END
                OUTPUT INSERTED.EstaPublicado
                WHERE CursoID = @id
            `)

        res.json({ message: 'Visibilidad actualizada', EstaPublicado: result.recordset[0].EstaPublicado })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export async function deleteCurso(req, res) {
    const cursoId = parseInt(req.params.id, 10)
    try {
        const pool = await getConnection()
        if (!pool) return res.status(503).json({ error: 'Base de datos no disponible' })
        const result = await pool.request()
            .input('id', sql.Int, cursoId)
            .query('DELETE FROM Cursos WHERE CursoID = @id')

        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ error: 'Curso no encontrado' })
        }

        res.json({ message: 'Curso eliminado' })
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}
