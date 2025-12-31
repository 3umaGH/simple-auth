import express from 'express'
import { AuthController } from '../../controller/auth.controller'

const authRoutes = express.Router()

// Login
authRoutes.post('/login', AuthController.login)
authRoutes.post('/logout', AuthController.logout)
authRoutes.post('/register', AuthController.register)

export default authRoutes
