import { Router } from 'express'
import {
    getUsuarios,
    getUsuarioById,
    createUsuario,
    updateUsuario,
    deleteUsuario
} from '../controllers/usuarios.controller.js'
import { authenticateToken, authorizeAdmin } from '../middlewares/auth.middleware.js'

const router = Router()

router.get('/', authenticateToken, authorizeAdmin, getUsuarios)
router.get('/:id', authenticateToken, authorizeAdmin, getUsuarioById)
router.post('/', createUsuario)
router.put('/:id', authenticateToken, authorizeAdmin, updateUsuario)
router.delete('/:id', authenticateToken, authorizeAdmin, deleteUsuario)

export default router
