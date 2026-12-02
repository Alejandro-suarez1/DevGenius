import { Router } from 'express'
import {
    getCursos,
    getAllCursos,
    getCursoById,
    getLeccionesByCurso,
    createCurso,
    updateCurso,
    deleteCurso,
    toggleActivo,
    togglePublicado
} from '../controllers/cursos.controller.js'
import { authenticateToken, authorizeAdmin } from '../middlewares/auth.middleware.js'

const router = Router()

router.get('/', getCursos)                                                      
router.get('/all', authenticateToken, authorizeAdmin, getAllCursos)         
router.get('/:id', getCursoById)
router.get('/:id/lecciones', authenticateToken, getLeccionesByCurso)                
router.post('/', authenticateToken, authorizeAdmin, createCurso)
router.put('/:id', authenticateToken, authorizeAdmin, updateCurso)
router.patch('/:id/toggle-activo', authenticateToken, authorizeAdmin, toggleActivo)    
router.patch('/:id/toggle-publicado', authenticateToken, authorizeAdmin, togglePublicado)  
router.delete('/:id', authenticateToken, authorizeAdmin, deleteCurso)

export default router
