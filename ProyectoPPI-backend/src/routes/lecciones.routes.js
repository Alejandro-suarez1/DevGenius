import { Router } from 'express'
import {
    getLecciones,
    getLeccionById,
    createLeccion,
    updateLeccion,
    deleteLeccion
} from '../controllers/lecciones.controller.js'
import { authenticateToken, authorizeAdmin } from '../middlewares/auth.middleware.js'

const router = Router()

router.get('/', authenticateToken, authorizeAdmin, getLecciones)
router.get('/:id', authenticateToken, getLeccionById)
router.post('/', authenticateToken, authorizeAdmin, createLeccion)
router.put('/:id', authenticateToken, authorizeAdmin, updateLeccion)
router.delete('/:id', authenticateToken, authorizeAdmin, deleteLeccion)

export default router
